/** Étape 2 de l'essai de livre (vérification), dans sa propre exécution. Appel interne signé uniquement. */
import { NextResponse } from "next/server";
import { waitUntil } from "@vercel/functions";
import { signatureValide } from "@/lib/bookPipeline";
import { controlerEssai, dessinerEssai, relireEssai } from "@/lib/essaiLivre";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST(req: Request): Promise<Response> {
  const corps = await req.text();
  if (!signatureValide(corps, req.headers.get("x-signature"))) return new NextResponse("Non autorisé.", { status: 401 });
  const { etape } = JSON.parse(corps || "{}") as { etape?: string };
  waitUntil(etape === "relire" ? relireEssai() : etape === "dessiner" ? dessinerEssai(true) : controlerEssai());
  return new NextResponse(null, { status: 202 });
}
