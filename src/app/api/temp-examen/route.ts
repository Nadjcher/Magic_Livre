/** TEMPORAIRE — examen du vérificateur d'images sur des images dont on connaît les défauts. Protégé par secret. À supprimer après l'essai. */
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import * as controle from "@/lib/controleIllustrations";
import { grillePour } from "@/lib/bibleVisuelle";
import { mapLimit } from "@/lib/parallele";
import { depensesRecentes } from "@/lib/budget";

export const runtime = "nodejs";
export const maxDuration = 300;

type Img = { base64: string; mime: string };
type Cas = { nom: string; scene: string; heros: { nom: string; description: string; image: Img }; cast: { nom: string; description: string; image: Img }[]; page: Img };

export async function POST(req: Request): Promise<Response> {
  const u = new URL(req.url);
  if (createHash("sha256").update(u.searchParams.get("s") ?? "").digest("hex") !== "5cbc44087d82ea1f62c9c11a087f0547c52ab63c029b66bf4e772b9403748432")
    return new NextResponse("Non.", { status: 404 });
  const { cas } = (await req.json()) as { cas: Cas[] };
  const avant = (await depensesRecentes())[0];
  const resultats = await mapLimit(cas.slice(0, 8), 1, async (c) => {
    const v = await controle.verifier(c.heros, c.cast, c.page, c.scene, grillePour("anim3d"));
    return { nom: c.nom, ok: v.ok, fix: v.fix, nonVerifiee: v.nonVerifiee ?? false, inventaire: controle.dernierInventaire };
  });
  return NextResponse.json({ resultats, avant, apres: (await depensesRecentes())[0] });
}
