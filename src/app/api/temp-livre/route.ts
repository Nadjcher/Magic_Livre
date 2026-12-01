/**
 * TEMPORAIRE — essai payant plafonné (~0,50 $) : portrait + couverture + 4 pages des Trois Petits Cochons
 * par le vrai chemin du site (portrait pro, dessinateur pro, vérificateur), avec la photo d'exemple du site.
 * Protégé par secret. À supprimer après l'essai.
 */
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { dessinerPortrait, traitsDepuisPhoto } from "@/lib/heros";
import { illustrateStory } from "@/lib/storyGenerator";
import { controlerIllustrations } from "@/lib/controleIllustrations";
import { cadrerScenes, consoliderFiche } from "@/lib/ficheHistoire";
import { fetchAsDataUrl } from "@/lib/imageFetch";
import { depensesRecentes } from "@/lib/budget";
import type { Story } from "@/lib/storySchema";

export const runtime = "nodejs";
export const maxDuration = 300;

const p = (texte: string, scene: string, presents: string[]) => ({ texte, scene_illustration: scene, presents });
function histoire() {
  return {
    titre: "Léo et les Trois Petits Cochons",
    personnages:
      "Léo (hero): a mustard yellow t-shirt, blue shorts, white sneakers. Les cochons: THREE PIGLETS: three small pink piglets standing on two legs, one with a straw hat, one with a blue scarf, one with red overalls; never more than three. Le loup: WOLF: a lanky grey wolf with a long snout, big clumsy paws, a patched brown waistcoat; silly rather than scary.",
    cast: [
      { nom: "Les cochons", visuel: "THREE PIGLETS: three small pink piglets standing on two legs, one with a straw hat, one with a blue scarf, one with red overalls; never more than three." },
      { nom: "Le loup", visuel: "WOLF: a lanky grey wolf with a long snout, big clumsy paws, a patched brown waistcoat; silly rather than scary." },
    ],
    pages: [
      p("Ce matin-là, Léo rencontra trois petits cochons qui voulaient chacun construire leur maison.", "In a sunny meadow, Léo meets the three little piglets, each carrying building materials: a bundle of straw, planks of wood, a pile of red bricks. Wide shot.", ["Les cochons"]),
      p("Le premier bâtit une maison de paille, toute légère. « Fini ! » dit-il en riant.", "Léo helps the piglet with the straw hat finish a small straw house; the other two piglets watch. Medium shot.", ["Les cochons"]),
      p("Le loup arriva : « Je vais souffler, et ta maison s'envolera ! » Pfff ! La paille s'envola.", "The silly grey wolf in his patched waistcoat puffs his cheeks and blows; straw flies everywhere; Léo and the piglets run away laughing. Wide shot.", ["Les cochons", "Le loup"]),
      p("Alors Léo eut une idée : « Tous ensemble, chez celui qui a construit en briques ! »", "Inside a cosy red brick house, Léo and the three piglets close the wooden door together, smiling. Medium shot.", ["Les cochons"]),
    ],
    resume: "Léo aide les trois petits cochons face au loup.",
    style: "anim3d",
    meta: { age: 6, mode: "theme", themeId: "trois-petits-cochons" },
  } as unknown as Story;
}

async function vignette(url: string | null | undefined): Promise<string | null> {
  const d = await fetchAsDataUrl(url ?? null);
  const m = d ? /^data:[^;]+;base64,(.+)$/.exec(d) : null;
  if (!m) return null;
  const b = await sharp(Buffer.from(m[1]!, "base64")).resize(640, 640, { fit: "inside" }).jpeg({ quality: 82 }).toBuffer();
  return `data:image/jpeg;base64,${b.toString("base64")}`;
}

export async function POST(req: Request): Promise<Response> {
  const u = new URL(req.url);
  if (createHash("sha256").update(u.searchParams.get("s") ?? "").digest("hex") !== "5cbc44087d82ea1f62c9c11a087f0547c52ab63c029b66bf4e772b9403748432")
    return new NextResponse("Non.", { status: 404 });
  const avant = (await depensesRecentes())[0];
  const d = await fetchAsDataUrl(`${u.origin}/exemple/photo.webp`, { maxPx: 1024, quality: 90 });
  const m = d ? /^data:([^;]+);base64,(.+)$/.exec(d) : null;
  if (!m) return NextResponse.json({ erreur: "photo d'exemple introuvable" });
  const photo = { mime: m[1]!, base64: m[2]! };
  const requete = { childFirstName: "Léo", childAge: 6, mode: "theme" as const, themeId: "trois-petits-cochons", longueur: "courte" as const, style: "anim3d" as const, photo, genre: "garcon" as const };

  if (u.searchParams.get("etape") === "controler") {
    const { story } = (await req.json()) as { story: Story };
    const r = await controlerIllustrations(story, requete, Date.now() + 270_000);
    return NextResponse.json({
      bilan: r.bilan,
      story: r.story,
      images: { couverture: await vignette(r.story.couvertureUrl), pages: await Promise.all(r.story.pages.map((x) => vignette(x.imageUrl))) },
      avant,
      apres: (await depensesRecentes())[0],
    });
  }

  // Étape 1 : portrait (comme sur le site, un seul pour l'essai), puis fiches, couverture et pages, sans contrôle.
  const lu = await traitsDepuisPhoto(photo);
  const pr = await dessinerPortrait(photo, lu.traits, "anim3d", 1, lu.traitsEn);
  if ("erreur" in pr) return NextResponse.json({ erreur: pr.erreur, detail: pr.detail });
  const portrait = pr.portraits[0]!.ref;
  const story = cadrerScenes(consoliderFiche(histoire()));
  const { story: dessinee, imageReport } = await illustrateStory(story, { ...requete, appearance: lu.traits }, portrait, { controle: false });
  return NextResponse.json({
    story: dessinee,
    imageReport,
    images: {
      portrait: await vignette(pr.portraits[0]!.imageUrl),
      fiche: await vignette(dessinee.fiches?.heros),
      couverture: await vignette(dessinee.couvertureUrl),
      pages: await Promise.all(dessinee.pages.map((x) => vignette(x.imageUrl))),
    },
    avant,
    apres: (await depensesRecentes())[0],
  });
}
