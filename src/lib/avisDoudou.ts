/**
 * Avis des parents sur l'idée « le doudou héros » (page /doudou, non référencée).
 * Une réponse : achèterait-il (oui / peut-être / non), pour quel moment, un email facultatif, un mot facultatif.
 */

import "server-only";
import { prisma } from "./prisma";

export const REPONSES = ["oui", "peut-etre", "non"] as const;
export type Reponse = (typeof REPONSES)[number];

let pret: Promise<void> | null = null;
function table(): Promise<void> {
  pret ??= prisma
    .$executeRawUnsafe(
      `CREATE TABLE IF NOT EXISTS "AvisDoudou" (id SERIAL PRIMARY KEY, reponse TEXT NOT NULL, moment TEXT, email TEXT, commentaire TEXT, "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
    )
    .then(() => undefined)
    .catch((e) => {
      pret = null;
      throw e;
    });
  return pret;
}

export async function enregistrerAvis(a: { reponse: Reponse; moment: string | null; email: string | null; commentaire: string | null }): Promise<void> {
  await table();
  await prisma.$executeRaw`INSERT INTO "AvisDoudou" (reponse, moment, email, commentaire) VALUES (${a.reponse}, ${a.moment}, ${a.email}, ${a.commentaire})`;
}

export interface ResumeAvis {
  total: number;
  parReponse: Record<Reponse, number>;
  derniers: { reponse: string; moment: string | null; email: string | null; commentaire: string | null; createdAt: Date }[];
}

export async function resumeAvis(): Promise<ResumeAvis> {
  await table();
  const lignes = await prisma.$queryRaw<{ reponse: string; n: bigint }[]>`SELECT reponse, COUNT(*)::bigint AS n FROM "AvisDoudou" GROUP BY reponse`;
  const parReponse: Record<Reponse, number> = { oui: 0, "peut-etre": 0, non: 0 };
  for (const l of lignes) if ((REPONSES as readonly string[]).includes(l.reponse)) parReponse[l.reponse as Reponse] = Number(l.n);
  const derniers = await prisma.$queryRaw<ResumeAvis["derniers"]>`SELECT reponse, moment, email, commentaire, "createdAt" FROM "AvisDoudou" ORDER BY "createdAt" DESC LIMIT 30`;
  return { total: parReponse.oui + parReponse["peut-etre"] + parReponse.non, parReponse, derniers };
}
