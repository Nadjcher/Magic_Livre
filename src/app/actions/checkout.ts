"use server";

/**
 * Server Action : démarrage d'un paiement Stripe.
 * - sku "book" : achat du livre (édition standard ou premium) → débloque le
 *   kit inclus.
 * - sku d'un produit deluxe (ex. "pack_fete") : achat à l'unité.
 * Crée une commande « pending » puis une session Checkout, et renvoie l'URL.
 */

import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { createCheckoutSession } from "@/lib/stripe";
import { env } from "@/lib/env";
import { getDeluxeProduct, PACK_TOUT, PAYS_LIVRAISON, VENTE_EXTRAS, prixImprimeApresDeduction, prixLivreCents, skusDonnantAcces } from "@/lib/products";
import { getAbonnement } from "@/lib/subscription";
import { MESSAGE_FERME, ventesOuvertes } from "@/lib/lancement";
import { estAdmin } from "@/lib/rateLimit";
import { impressionConfiguree } from "@/lib/print";
import { VERSION_CGV } from "@/lib/legal";

export interface CheckoutResult {
  ok: boolean;
  message: string;
  url?: string;
}

export async function startCheckout(
  bookId: string,
  sku = "book",
  /** Case cochée : CGV acceptées (+ renonciation à la rétractation pour le numérique). */
  consentement = false,
): Promise<CheckoutResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: "Vous devez être connecté." };
  if (!ventesOuvertes() && !estAdmin(user)) {
    return { ok: false, message: MESSAGE_FERME };
  }
  if (!consentement) {
    return { ok: false, message: "Merci d'accepter les conditions générales de vente avant de payer." };
  }

  const book = await prisma.book.findFirst({
    where: { id: bookId, userId: user.id, deletedAt: null },
  });
  if (!book) return { ok: false, message: "Livre introuvable." };
  if (book.status !== "ready") {
    return { ok: false, message: "Le livre n'est pas encore prêt." };
  }

  // Détermine le produit : le livre, ou un produit deluxe du catalogue.
  let amountCents: number;
  let productName: string;
  let productDescription: string;

  if (sku === "book") {
    const premium = book.tier === "premium";
    // Histoire toute prête : prix de base ; livre sur mesure : 9,90 € (une édition premium déjà créée garde son prix).
    amountCents = premium ? Math.max(env.bookPricePremiumCents(), prixLivreCents(book.pages, env.bookPriceCents())) : prixLivreCents(book.pages, env.bookPriceCents());
    productName = `${premium ? "Édition premium" : "Livre"} : ${book.title}`;
    productDescription = premium
      ? "PDF imprimable, illustrations haut de gamme + kit inclus (coloriage, affiche, invitation, autocollants, marque-pages)."
      : "Livre PDF imprimable + kit inclus (coloriage, affiche, invitation, autocollants, marque-pages).";
  } else if ((sku === PACK_TOUT.sku || sku === "video") && !VENTE_EXTRAS) {
    return { ok: false, message: "Ce produit n'est pas encore en vente." };
  } else if (sku === PACK_TOUT.sku) {
    amountCents = PACK_TOUT.priceCents;
    productName = `${PACK_TOUT.label} — ${book.title}`;
    productDescription = PACK_TOUT.description;
  } else {
    const product = getDeluxeProduct(sku);
    if (!product) return { ok: false, message: "Produit inconnu." };
    if (product.physique && !impressionConfiguree()) {
      return { ok: false, message: "Le livre imprimé n'est pas encore disponible." };
    }
    amountCents = product.priceCents;
    // Le livre numérique déjà payé pour CE livre est déduit du livre relié.
    if (product.sku === "imprime") {
      const numerique = await prisma.order.findFirst({
        where: { bookId: book.id, userId: user.id, sku: "book", status: "paid", amount: { gt: 0 } },
        orderBy: { amount: "desc" },
        select: { amount: true },
      });
      if (numerique) amountCents = prixImprimeApresDeduction(product.priceCents, numerique.amount);
    }
    productName = `${product.label} — ${book.title}`;
    productDescription = product.description;
  }

  // Déjà acheté ? (une commande payée pour ce produit et ce livre.)
  const existingPaid = await prisma.order.findFirst({
    where: { bookId: book.id, userId: user.id, sku: { in: skusDonnantAcces(sku) }, status: "paid" },
  });
  if (existingPaid && !getDeluxeProduct(sku)?.physique) {
    return {
      ok: false,
      message:
        sku === "book"
          ? "Ce livre est déjà payé. Vous pouvez le télécharger."
          : "Ce produit est déjà acheté. Vous pouvez le télécharger.",
    };
  }

  try {
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        bookId: book.id,
        sku,
        status: "pending",
        amount: amountCents,
        currency: env.bookCurrency(),
      },
    });

    const checkout = await createCheckoutSession({
      userId: user.id,
      bookId: book.id,
      orderId: order.id,
      productName,
      productDescription,
      amountCents,
      email: user.email,
      livraison: getDeluxeProduct(sku)?.physique ? PAYS_LIVRAISON : undefined,
      // Preuve du consentement (CGV, renonciation à la rétractation).
      consentement: `${getDeluxeProduct(sku)?.physique ? "cgv+bien-personnalise" : "cgv+renonciation-retractation"} v${VERSION_CGV} ${new Date().toISOString()}`,
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: checkout.sessionId },
    });

    return { ok: true, message: "", url: checkout.url };
  } catch {
    return {
      ok: false,
      message: "Le paiement est momentanément indisponible. Réessayez plus tard.",
    };
  }
}
