/** Purge quotidienne des données arrivées au terme de leur durée de conservation (RGPD). */

import { NextResponse } from "next/server";
import { cronAutorise } from "@/lib/cronAuth";
import { purger } from "@/lib/conservation";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function GET(req: Request): Promise<Response> {
  if (!(await cronAutorise(req))) return new NextResponse("Non autorisé.", { status: 401 });
  // Passage quotidien : les livres en attente d'illustrations retentent leur chance.
  const { relancerEnAttente } = await import("@/lib/attenteIllustrations");
  const relances = await relancerEnAttente().catch(() => 0);
  // Livres imprimés en attente de l'accord du parent : rappels, puis impression à 7 jours.
  const { relancerValidations } = await import("@/lib/validationImpression");
  const validations = await relancerValidations().catch(() => null);
  // Commandes de livre imprimé payées mais jamais parties chez l'imprimeur : relance et alerte.
  const { verifierImpressionsPerdues } = await import("@/lib/validationImpression");
  const perdues = await verifierImpressionsPerdues().catch(() => null);
  return NextResponse.json({ ...(await purger()), relances, validations, perdues });
}
