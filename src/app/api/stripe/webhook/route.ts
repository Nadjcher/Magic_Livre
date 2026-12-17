/**
 * Webhook Stripe signé. Marque la commande comme payée uniquement après
 * vérification de la signature. C'est la seule voie autorisant le
 * téléchargement du PDF final.
 */

import { NextResponse } from "next/server";
import { constructWebhookEvent } from "@/lib/stripe";
import { apresPaiement } from "@/lib/notifications";
import { estPayee, marquerEchouee, marquerPayee, signalerRemboursement } from "@/lib/orders";
import { synchroniser } from "@/lib/subscription";
import { waitUntil } from "@vercel/functions";
import type Stripe from "stripe";

// Le webhook a besoin du corps brut pour vérifier la signature.
export const runtime = "nodejs";
export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function POST(req: Request): Promise<Response> {
  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Signature manquante." }, { status: 400 });
  }

  const payload = await req.text();

  let event: Stripe.Event;
  try {
    event = constructWebhookEvent(payload, signature);
  } catch {
    // Signature invalide : on refuse sans détailler l'erreur.
    return NextResponse.json({ error: "Signature invalide." }, { status: 400 });
  }

  // Abonnements Club : on recopie l'état de l'abonnement à chaque événement.
  try {
    if (event.type === "checkout.session.completed") {
      const sess = event.data.object as Stripe.Checkout.Session;
      if (sess.mode === "subscription" && sess.subscription) {
        await synchroniser(typeof sess.subscription === "string" ? sess.subscription : sess.subscription.id);
      }
    } else if (event.type.startsWith("customer.subscription.")) {
      await synchroniser((event.data.object as Stripe.Subscription).id);
    } else if (event.type === "invoice.paid") {
      const inv = event.data.object as unknown as { subscription?: string | { id: string }; parent?: { subscription_details?: { subscription?: string } } };
      const sub = inv.subscription ?? inv.parent?.subscription_details?.subscription;
      if (sub) await synchroniser(typeof sub === "string" ? sub : sub.id);
    }
  } catch (e) {
    console.error("[club] webhook :", String(e).slice(0, 200));
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    // async_payment_succeeded : moyen de paiement différé (ex. prélèvement), payé plus tard.
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;

    if (orderId && session.payment_status === "paid") {
      // On retrouve la commande via orderId (robuste même si l'enregistrement
      // du stripeSessionId avait échoué). On rattache la session au passage.
      const nouveau = await marquerPayee(orderId, { sessionId: session.id });
      // Base injoignable : la commande n'est pas enregistrée comme payée. On répond 500 pour que
      // Stripe renvoie l'événement plus tard, au lieu de perdre le paiement.
      if (!nouveau && !(await estPayee(orderId))) {
        return NextResponse.json({ error: "Commande non enregistrée, réessayez." }, { status: 500 });
      }
      // Email de confirmation (une seule fois : au passage à « payé »).
      // Fabrication du livre imprimé (long) en arrière-plan : on répond vite à Stripe.
      if (nouveau) waitUntil(apresPaiement(orderId).catch(() => undefined));
    }
  } else if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;
    if (orderId) {
      await marquerEchouee(orderId);
    }
  } else if (event.type === "charge.refunded" || event.type === "charge.dispute.created") {
    // Remboursement ou litige : l'impression en attente est annulée et l'administrateur est prévenu.
    try {
      const objet = event.data.object as Stripe.Charge | Stripe.Dispute;
      const pi = typeof objet.payment_intent === "string" ? objet.payment_intent : objet.payment_intent?.id;
      await signalerRemboursement(pi ?? null, event.type === "charge.refunded" ? "remboursement" : "litige", event.id);
    } catch (e) {
      console.error("[stripe] remboursement/litige :", String(e).slice(0, 200));
      return NextResponse.json({ error: "Traitement impossible, réessayez." }, { status: 500 });
    }
  }

  // Stripe attend une réponse 200 pour cesser de renvoyer l'événement.
  return NextResponse.json({ received: true });
}
