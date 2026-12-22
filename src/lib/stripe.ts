/**
 * Intégration Stripe (paiement unique via Checkout).
 *
 * La clé secrète reste côté serveur. Le téléchargement du PDF final n'est
 * autorisé qu'après validation du paiement par le webhook signé.
 */

import "server-only";
import Stripe from "stripe";
import { env } from "./env";
import { prisma } from "./prisma";
import { getAppUrl } from "./appUrl";
import { identiteLegale } from "./legal";
import { apresPaiement } from "./notifications";
import { marquerPayee } from "./orders";
import { waitUntil } from "@vercel/functions";

let cached: Stripe | null = null;

/** Retourne le client Stripe (créé paresseusement). */
export function getStripe(): Stripe {
  if (!cached) {
    cached = new Stripe(env.stripeSecretKey(), {
      apiVersion: "2024-11-20.acacia",
    });
  }
  return cached;
}

/**
 * Crée une session Stripe Checkout pour l'achat d'un livre donné.
 * Renvoie l'URL de redirection vers la page de paiement hébergée par Stripe.
 */
export async function createCheckoutSession(params: {
  userId: string;
  bookId: string;
  orderId: string;
  /** Nom du produit affiché sur la page de paiement Stripe. */
  productName: string;
  /** Description du produit affichée sur Stripe. */
  productDescription: string;
  /** Montant à facturer en centimes. */
  amountCents: number;
  /** Produit expédié : demande l'adresse de livraison et le téléphone. */
  livraison?: readonly string[];
  /** Trace du consentement du client (CGV, renonciation). */
  consentement?: string;
  /** Email du compte : prérempli sur la page de paiement (reçu envoyé au bon endroit). */
  email?: string | null;
}): Promise<{ sessionId: string; url: string }> {
  const stripe = getStripe();
  const baseUrl = getAppUrl();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    locale: "fr",
    ...(params.email ? { customer_email: params.email } : {}),
    // Facture envoyée par Stripe après le paiement (avec la mention obligatoire de la franchise de TVA).
    invoice_creation: {
      enabled: true,
      invoice_data: { footer: identiteLegale().tva },
    },
    line_items: [
      {
        price_data: {
          currency: env.bookCurrency(),
          unit_amount: params.amountCents,
          product_data: {
            name: params.productName,
            description: params.productDescription,
          },
        },
        quantity: 1,
      },
    ],
    // On rattache les identifiants pour les retrouver dans le webhook.
    // orderId permet de valider la commande même si l'enregistrement du
    // stripeSessionId a échoué côté application.
    ...(params.livraison
      ? {
          shipping_address_collection: {
            allowed_countries: params.livraison as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
          },
          phone_number_collection: { enabled: true },
        }
      : {}),
    metadata: {
      userId: params.userId,
      bookId: params.bookId,
      orderId: params.orderId,
      ...(params.consentement ? { consentement: params.consentement } : {}),
    },
    success_url: `${baseUrl}/api/stripe/retour?book=${params.bookId}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/bibliotheque/${params.bookId}/boutique?paiement=annule`,
  });

  if (!session.url) {
    throw new Error("Stripe n'a pas renvoyé d'URL de paiement.");
  }

  return { sessionId: session.id, url: session.url };
}

/**
 * Vérifie la signature d'un événement de webhook Stripe et le renvoie.
 * Lève une erreur si la signature est invalide.
 */
export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
): Stripe.Event {
  const stripe = getStripe();
  return stripe.webhooks.constructEvent(
    payload,
    signature,
    env.stripeWebhookSecret(),
  );
}

/**
 * Filet de sécurité au RETOUR de paiement : vérifie directement auprès de
 * Stripe que la session est payée, et marque la commande correspondante comme
 * payée. Ainsi le téléchargement se débloque même si le webhook est en retard,
 * mal configuré, ou perdu. Idempotent et sans danger (ne valide qu'une commande
 * appartenant à cet utilisateur et à ce livre). Ne jette jamais.
 *
 * Renvoie true si une commande a été (ou était déjà) confirmée payée.
 */
export async function confirmPaidSession(
  sessionId: string,
  userId: string,
  bookId: string,
): Promise<boolean> {
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return false;
    const orderId = session.metadata?.orderId;
    if (!orderId) return false;
    const nouveau = await marquerPayee(orderId, { sessionId: session.id, userId, bookId });
    if (nouveau) waitUntil(apresPaiement(orderId).catch(() => undefined));
    return true;
  } catch {
    return false;
  }
}

/**
 * Rattrapage : passe en revue les commandes « en attente » de l'utilisateur
 * pour ce livre et, pour chacune, demande à Stripe si la session est payée ;
 * si oui, marque la commande payée. Débloque les téléchargements même si le
 * client est revenu sans session_id (onglet fermé, navigation…) ou si le
 * webhook n'a rien envoyé. Idempotent, best-effort (ne jette jamais).
 */
export async function reconcilePendingOrders(
  userId: string,
  bookId: string,
): Promise<void> {
  try {
    const pending = await prisma.order.findMany({
      where: {
        userId,
        bookId,
        status: "pending",
        stripeSessionId: { not: null },
        // Seulement les commandes récentes (les sessions Stripe expirent en 24 h) :
        // le retour de paiement reste rapide.
        createdAt: { gt: new Date(Date.now() - 2 * 24 * 3600 * 1000) },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, stripeSessionId: true },
    });
    for (const order of pending) {
      try {
        const session = await getStripe().checkout.sessions.retrieve(
          order.stripeSessionId as string,
        );
        if (session.payment_status === "paid") {
          const nouveau = await marquerPayee(order.id);
          if (nouveau) waitUntil(apresPaiement(order.id).catch(() => undefined));
        }
      } catch {
        /* on continue avec les autres commandes */
      }
    }
  } catch {
    /* non bloquant */
  }
}
