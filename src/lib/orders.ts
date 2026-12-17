/**
 * Mise à jour du statut des commandes en SQL direct (une seule requête,
 * passée par HTTP) : plus fiable que les écritures transactionnelles du pilote
 * Neon, qui échouaient parfois (« Connection terminated unexpectedly »), si bien
 * que des paiements confirmés par Stripe restaient « en attente ».
 */

import "server-only";
import { prisma } from "./prisma";

/** Passe une commande à « payée » (si elle ne l'est pas déjà). Renvoie true si elle vient de l'être. */
export async function marquerPayee(
  orderId: string,
  opts: { sessionId?: string; userId?: string; bookId?: string } = {},
): Promise<boolean> {
  let erreurAvant = false;
  for (let essai = 0; essai < 3; essai++) {
    try {
      const n = await prisma.$executeRaw`
        UPDATE "Order"
        SET status = 'paid'::"OrderStatus",
            "stripeSessionId" = COALESCE(${opts.sessionId ?? null}, "stripeSessionId")
        WHERE id = ${orderId}
          AND status <> 'paid'::"OrderStatus"
          AND (${opts.userId ?? null}::text IS NULL OR "userId" = ${opts.userId ?? null})
          AND (${opts.bookId ?? null}::text IS NULL OR "bookId" = ${opts.bookId ?? null})`;
      if (n > 0) return true;
      // Après une coupure, la première écriture a pu réussir sans qu'on le sache :
      // si la commande est bien payée, on la considère comme « à traiter ». Le
      // traitement lui-même est protégé contre les doublons (idempotence.ts).
      if (erreurAvant) {
        const r = await prisma.$queryRaw<{ status: string }[]>`SELECT status::text AS status FROM "Order" WHERE id = ${orderId}`;
        return r[0]?.status === "paid";
      }
      return false;
    } catch (e) {
      erreurAvant = true;
      console.error("[commande] marquage payé, essai", essai + 1, String(e).slice(0, 160));
      await new Promise((ok) => setTimeout(ok, 500 * (essai + 1)));
    }
  }
  return false;
}

/** Passe une commande en attente à « échouée » (session expirée). */
export async function marquerEchouee(orderId: string): Promise<void> {
  await prisma.$executeRaw`
    UPDATE "Order" SET status = 'failed'::"OrderStatus"
    WHERE id = ${orderId} AND status = 'pending'::"OrderStatus"`.catch(() => 0);
}

/** La commande est-elle enregistrée comme payée ? (lève une erreur si la base est injoignable) */
export async function estPayee(orderId: string): Promise<boolean> {
  const r = await prisma.$queryRaw<{ status: string }[]>`SELECT status::text AS status FROM "Order" WHERE id = ${orderId}`;
  return r[0]?.status === "paid";
}

/**
 * Remboursement ou litige reçu de Stripe : un livre imprimé pas encore parti n'est plus jamais
 * envoyé à l'imprimeur, et l'administrateur est prévenu (litige : répondre dans le délai Stripe).
 */
export async function signalerRemboursement(paymentIntent: string | null, nature: "remboursement" | "litige", eventId: string): Promise<void> {
  const { alerterAdmin } = await import("./notifications");
  if (!paymentIntent) {
    await alerterAdmin(`${nature} Stripe sans paiement associé`, `Événement ${eventId} : à vérifier dans le tableau de bord Stripe.`);
    return;
  }
  const { getStripe } = await import("./stripe");
  const sessions = await getStripe().checkout.sessions.list({ payment_intent: paymentIntent, limit: 1 });
  const orderId = sessions.data[0]?.metadata?.orderId;
  const order = orderId
    ? await prisma.order.findUnique({ where: { id: orderId }, select: { id: true, sku: true, bookId: true, amount: true } })
    : null;
  if (!order) {
    await alerterAdmin(`${nature} Stripe : commande introuvable`, `Paiement ${paymentIntent} (événement ${eventId}) : à vérifier dans Stripe.`);
    return;
  }
  let impression = "";
  if (order.sku === "imprime") {
    const { reserver } = await import("./idempotence");
    // Le jeton d'impression pris ici empêche tout lancement ultérieur (parent, passage de nuit).
    const bloquee = await reserver(`impression:${order.id}`);
    await reserver(`rembourse:${order.id}`);
    const { storySchema } = await import("./storySchema");
    const livre = await prisma.book.findUnique({ where: { id: order.bookId }, select: { pages: true } });
    const st = storySchema.safeParse(livre?.pages);
    if (st.success && st.data.impressionsAValider?.some((x) => x.orderId === order.id)) {
      const reste = st.data.impressionsAValider.filter((x) => x.orderId !== order.id);
      await prisma.book.update({ where: { id: order.bookId }, data: { pages: { ...st.data, impressionsAValider: reste.length ? reste : undefined } } });
    }
    const gelato = st.success ? st.data.impressions?.find((x) => x.orderId === order.id)?.gelatoId : undefined;
    impression = gelato
      ? ` Le livre est DÉJÀ parti chez Gelato (commande ${gelato}) : annulez-la dans Gelato si c'est encore possible.`
      : bloquee
        ? " L'impression n'était pas lancée : elle est annulée."
        : " Une impression était peut-être en cours : vérifiez dans Gelato.";
  }
  await alerterAdmin(
    `${nature} sur une commande`,
    `Commande ${order.id} (${order.sku}, ${(order.amount / 100).toFixed(2)} €).${impression}${nature === "litige" ? " Répondez au litige dans le tableau de bord Stripe avant la date limite." : ""}`,
  );
}
