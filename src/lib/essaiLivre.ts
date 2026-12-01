/**
 * Essai de livre (atelier, administrateur) : portrait + couverture + 4 pages des Trois Petits Cochons, par le
 * vrai chemin du site (portrait pro, dessinateur pro, vérificateur), avec la photo d'exemple du site. Payant,
 * plafonné (~0,50 $) : le résultat (vignettes, refus du vérificateur, coût réel) s'affiche dans /admin/essai.
 */
import "server-only";
import sharp from "sharp";
import { prisma } from "./prisma";
import { getAppUrl } from "./appUrl";
import { fetchAsDataUrl } from "./imageFetch";
import { depensesRecentes } from "./budget";
import type { Story } from "./storySchema";

type Images = { portrait?: string | null; fiche?: string | null; couverture: string | null; pages: (string | null)[] };
export interface Essai {
  statut: "dessin" | "controle" | "fini" | "erreur";
  debut: number;
  avant?: number;
  apres?: number;
  avantControle?: Images;
  apresControle?: Images;
  bilan?: string;
  erreur?: string;
  story?: Story;
}

let pret: Promise<unknown> | null = null;
function table(): Promise<unknown> {
  pret ??= prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "EssaiLivre" (id TEXT PRIMARY KEY, etat JSONB NOT NULL, "creeLe" TIMESTAMPTZ NOT NULL DEFAULT NOW())`).catch((e) => {
    pret = null;
    throw e;
  });
  return pret;
}
async function ecrire(e: Essai): Promise<void> {
  await table();
  const v = JSON.stringify(e);
  await prisma.$executeRaw`INSERT INTO "EssaiLivre" (id, etat) VALUES ('dernier', ${v}::jsonb) ON CONFLICT (id) DO UPDATE SET etat = EXCLUDED.etat, "creeLe" = NOW()`;
}
export async function lireEssai(): Promise<Essai | null> {
  try {
    await table();
    const [r] = await prisma.$queryRaw<{ etat: Essai }[]>`SELECT etat FROM "EssaiLivre" WHERE id = 'dernier'`;
    return r?.etat ?? null;
  } catch {
    return null;
  }
}
const depense = async () => (await depensesRecentes())[0]?.dollars ?? 0;

const p = (texte: string, scene: string, presents: string[]) => ({ texte, scene_illustration: scene, presents });
function histoire(): Story {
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
  const b = await sharp(Buffer.from(m[1]!, "base64")).resize(560, 560, { fit: "inside" }).jpeg({ quality: 80 }).toBuffer();
  return `data:image/jpeg;base64,${b.toString("base64")}`;
}

async function requete() {
  const d = await fetchAsDataUrl(`${getAppUrl()}/exemple/photo.webp`, { maxPx: 1024, quality: 90 });
  const m = d ? /^data:([^;]+);base64,(.+)$/.exec(d) : null;
  if (!m) throw new Error("photo d'exemple introuvable");
  const photo = { mime: m[1]!, base64: m[2]! };
  return { childFirstName: "Léo", childAge: 6, mode: "theme" as const, themeId: "trois-petits-cochons", longueur: "courte" as const, style: "anim3d" as const, photo, genre: "garcon" as const };
}

/** Un essai est-il en cours (moins de 10 minutes) ? Évite de payer deux fois sur un double clic. */
export async function essaiEnCours(): Promise<boolean> {
  const e = await lireEssai();
  return Boolean(e && (e.statut === "dessin" || e.statut === "controle") && Date.now() - e.debut < 10 * 60_000);
}

/** Étape 1 : portrait (comme sur le site), fiches, couverture et 4 pages, sans contrôle. */
export async function dessinerEssai(): Promise<void> {
  const etat: Essai = { statut: "dessin", debut: Date.now(), avant: await depense() };
  await ecrire(etat);
  try {
    const { dessinerPortrait, traitsDepuisPhoto } = await import("./heros");
    const { illustrateStory } = await import("./storyGenerator");
    const { cadrerScenes, consoliderFiche } = await import("./ficheHistoire");
    const req = await requete();
    const lu = await traitsDepuisPhoto(req.photo);
    const pr = await dessinerPortrait(req.photo, lu.traits, "anim3d", 1, lu.traitsEn);
    if ("erreur" in pr) throw new Error(`portrait : ${pr.erreur} ${pr.detail ?? ""}`);
    const portrait = pr.portraits[0]!;
    const { story } = await illustrateStory(cadrerScenes(consoliderFiche(histoire())), { ...req, appearance: lu.traits }, portrait.ref, { controle: false });
    const suite: Essai = {
      ...etat,
      statut: "controle",
      story,
      apres: await depense(),
      avantControle: {
        portrait: await vignette(portrait.imageUrl),
        fiche: await vignette(story.fiches?.heros),
        couverture: await vignette(story.couvertureUrl),
        pages: await Promise.all(story.pages.map((x) => vignette(x.imageUrl))),
      },
    };
    await ecrire(suite);
    // Étape 2 dans sa propre exécution (5 minutes à elle) ; sinon sur place.
    const { signer } = await import("./bookPipeline");
    const corps = JSON.stringify({ essai: true });
    const r = await fetch(`${getAppUrl()}/api/internal/essai`, { method: "POST", headers: { "Content-Type": "application/json", "x-signature": signer(corps) }, body: corps, signal: AbortSignal.timeout(20_000) }).catch(() => null);
    if (r?.status !== 202) await controlerEssai();
  } catch (e) {
    await ecrire({ ...etat, statut: "erreur", erreur: String(e).slice(0, 400), apres: await depense() });
  }
}

/** Étape 2 : le vérificateur juge chaque image et fait refaire les fautives (comme sur le site). */
export async function controlerEssai(): Promise<void> {
  const etat = await lireEssai();
  if (!etat?.story || etat.statut !== "controle") return;
  try {
    const { controlerIllustrations } = await import("./controleIllustrations");
    const req = await requete();
    const r = await controlerIllustrations(etat.story, req, Date.now() + 270_000);
    await ecrire({
      ...etat,
      statut: "fini",
      story: undefined,
      bilan: r.bilan,
      apres: await depense(),
      apresControle: { couverture: await vignette(r.story.couvertureUrl), pages: await Promise.all(r.story.pages.map((x) => vignette(x.imageUrl))) },
    });
  } catch (e) {
    await ecrire({ ...etat, statut: "erreur", story: undefined, erreur: String(e).slice(0, 400), apres: await depense() });
  }
}
