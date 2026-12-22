/**
 * Pré-lancement : tant que les ventes ne sont pas ouvertes, la lecture reste
 * gratuite mais les achats sont fermés (sauf pour les administrateurs, qui
 * peuvent tout tester) et les visiteurs s'inscrivent sur une liste d'attente.
 *
 * Par défaut, les ventes sont ouvertes UNIQUEMENT avec une clé Stripe réelle
 * (sk_live) : en mode test, un visiteur pourrait sinon « payer » avec une carte
 * de test. Forçage possible : VENTES_OUVERTES=true / false.
 */

import "server-only";
import { prisma } from "./prisma";
import { identiteComplete } from "./legal";

/** Date d'ouverture annoncée (variable DATE_OUVERTURE, ex. « 6 janvier ») ; sans date : « très bientôt ». */
export const DATE_OUVERTURE = (process.env.DATE_OUVERTURE ?? "").trim();
/** « le 6 janvier » ou « très bientôt », à placer après « ouvrent ». */
export const QUAND_OUVERTURE = DATE_OUVERTURE ? `le ${DATE_OUVERTURE}` : "très bientôt";

export function ventesOuvertes(): boolean {
  const force = (process.env.VENTES_OUVERTES ?? "").toLowerCase();
  if (force === "true") return true;
  if (force === "false") return false;
  // Pas de vente tant que l'identité légale (nom, SIREN, adresse, médiateur) n'est pas complète.
  return /^(sk|rk)_live/.test(process.env.STRIPE_SECRET_KEY ?? "") && identiteComplete();
}

export const MESSAGE_FERME = `Les achats ouvrent ${QUAND_OUVERTURE}. Votre livre reste lisible gratuitement d'ici là, et nous vous prévenons par email à l'ouverture.`;

let pret: Promise<void> | null = null;
function table(): Promise<void> {
  pret ??= prisma
    .$executeRawUnsafe(
      `CREATE TABLE IF NOT EXISTS "Waitlist" (email TEXT PRIMARY KEY, source TEXT, "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(), "notifiedAt" TIMESTAMPTZ)`,
    )
    .then(() => undefined)
    .catch((e) => {
      pret = null;
      throw e;
    });
  return pret;
}

/** Inscrit l'adresse ; renvoie true si elle est nouvelle (pour l'email de bienvenue). */
export async function inscrireAttente(email: string, source: string): Promise<boolean> {
  await table();
  const n = await prisma.$executeRaw`INSERT INTO "Waitlist" (email, source) VALUES (${email}, ${source}) ON CONFLICT (email) DO NOTHING`;
  return n > 0;
}

export async function compterAttente(): Promise<{ liste: number; comptes: number }> {
  await table();
  const r = await prisma.$queryRaw<{ n: bigint }[]>`SELECT count(*) AS n FROM "Waitlist"`;
  const comptes = await prisma.user.count();
  return { liste: Number(r[0]?.n ?? 0), comptes };
}

/** Destinataires de l'email d'ouverture pas encore prévenus (liste + comptes). */
export async function destinatairesOuverture(): Promise<string[]> {
  await table();
  const r = await prisma.$queryRaw<{ email: string }[]>`
    SELECT email FROM "Waitlist" WHERE "notifiedAt" IS NULL
    UNION
    SELECT u.email FROM "User" u WHERE NOT EXISTS (SELECT 1 FROM "Waitlist" w WHERE w.email = u.email AND w."notifiedAt" IS NOT NULL)`;
  return r.map((x) => x.email);
}

export async function marquerPrevenu(email: string): Promise<void> {
  await table();
  await prisma.$executeRaw`
    INSERT INTO "Waitlist" (email, source, "notifiedAt") VALUES (${email}, 'compte', NOW())
    ON CONFLICT (email) DO UPDATE SET "notifiedAt" = NOW()`;
}
