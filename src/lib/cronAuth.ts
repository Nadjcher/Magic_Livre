/**
 * Tâches de nuit (Vercel Cron) : seules les requêtes signées avec CRON_SECRET passent.
 * Vercel envoie lui-même « Authorization: Bearer <CRON_SECRET> » quand la variable existe.
 * Sans la variable, rien ne passe (l'en-tête « vercel-cron » s'imite trop facilement)
 * et l'administrateur reçoit une alerte : les relances et impressions de nuit seraient sinon à l'arrêt.
 */

import "server-only";

export async function cronAutorise(req: Request): Promise<boolean> {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    const { alerterAdmin } = await import("./notifications");
    await alerterAdmin(
      "Tâches de nuit à l'arrêt : CRON_SECRET manquant",
      "Ajoutez la variable CRON_SECRET dans Vercel (Settings > Environment Variables), puis redéployez. Sans elle, les relances d'illustrations, les impressions à valider et la purge ne tournent plus.",
    ).catch(() => undefined);
    return false;
  }
  return req.headers.get("authorization") === `Bearer ${secret}`;
}
