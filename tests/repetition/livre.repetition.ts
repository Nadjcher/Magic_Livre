/**
 * RÉPÉTITION GRATUITE d'un livre : le vrai code du site (portrait, fiches, couverture, pages, consignes de
 * dessin), mais chaque dessin est fait gratuitement sur Hugging Face, avec les mêmes familles de modèles
 * que le site (FLUX.2 pour les pages, FLUX.1 Kontext pour le portrait). Aucun appel payant à fal.
 *
 *   HF_TOKEN=… REPETITION_SORTIE=/chemin npm run repetition
 *
 * Ce qui n'est PAS répété (payant) : l'écriture de l'histoire par l'IA (une histoire d'essai fixe est
 * utilisée) et la vérification des images (c'est l'œil humain qui juge la planche-contact produite).
 * Photo : celle d'exemple du site, jamais une photo d'enfant réel.
 */

import { describe, expect, it, vi } from "vitest";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SORTIE = process.env.REPETITION_SORTIE || path.resolve("repetition-sortie");
const ESSAIS = path.join(SORTIE, "tmp");
let n = 0;

/** Un dessin sur Hugging Face : écrit les images d'entrée, appelle l'aide Python, renvoie une data URL. */
function dessinerHF(modele: "flux2" | "kontext", prompt: string, images: string[], seed: number): string {
  mkdirSync(ESSAIS, { recursive: true });
  const chemins = images.slice(0, 4).map((d, i) => {
    const m = /^data:([^;]+);base64,(.+)$/.exec(d);
    const f = path.join(ESSAIS, `entree-${n}-${i}.${m?.[1]?.includes("png") ? "png" : "jpg"}`);
    writeFileSync(f, Buffer.from(m?.[2] ?? "", "base64"));
    return f;
  });
  n++;
  const sortie = execFileSync("python3", ["-I", path.resolve("tests/repetition/hf_image.py")], {
    input: JSON.stringify({ modele, prompt: prompt.slice(0, 3800), images: chemins, seed }),
    encoding: "utf8",
    timeout: 15 * 60_000,
    env: process.env,
  }).trim().split("\n").pop()!;
  const ext = path.extname(sortie).slice(1).toLowerCase();
  return `data:image/${ext === "jpg" ? "jpeg" : ext || "png"};base64,${readFileSync(sortie).toString("base64")}`;
}

const TRAITS = { cheveux: "bouclés châtain clair", yeux: "marron", teint: "clair", visage: "ovale" };

vi.mock("@/lib/jetonsFal", () => ({
  avecJetonFal: <T,>(f: () => Promise<T>) => f(),
  falFetch: async (url: string, init: { body?: string }) => {
    const corps = JSON.parse(init.body ?? "{}") as Record<string, unknown>;
    const json = (j: unknown) => new Response(JSON.stringify(j), { status: 200, headers: { "Content-Type": "application/json" } });
    const prompt = String(corps.prompt ?? "");
    if (url.includes("openrouter")) {
      // Lecture de la photo (traits) et comparaison fiche/photo : réponses fixes (payant sur le site).
      if (/Décris/.test(prompt)) return json({ output: JSON.stringify({ ...TRAITS, en: "a young boy with an oval face, curly light-brown hair, brown eyes, light skin with a few freckles, mustard yellow t-shirt", lumiere: "ok" }) });
      const t = { hair: "light brown", texture: "curly", length: "short", skin: "light", glasses: false };
      return json({ output: JSON.stringify({ photo: t, drawing: t }) });
    }
    if (url.includes("flux-pro/kontext")) {
      return json({ images: [{ url: dessinerHF("kontext", prompt, [String(corps.image_url)], Number(corps.seed ?? 1) % 100000) }] });
    }
    // Les pages et les fiches (FLUX.2 [pro] edit sur le site) : FLUX.2 [dev], gratuit.
    return json({ images: [{ url: dessinerHF("flux2", prompt, (corps.image_urls as string[] | undefined) ?? [], Number(corps.seed ?? 7) % 100000) }] });
  },
}));
vi.mock("@/lib/budget", async (orig) => ({ ...(await orig<object>()), noterDepense: async () => undefined, budgetDepasse: async () => false }));
vi.mock("@/lib/notifications", () => ({ alerterAdmin: async () => undefined, notifierRelecture: async () => undefined, notifierLivrePret: async () => undefined }));
vi.mock("@/lib/blobStore", async (orig) => ({ ...(await orig<object>()), blobEnabled: () => false, putBlob: async () => "" }));
vi.mock("@/lib/prisma", () => ({ prisma: { $executeRaw: async () => 0, $executeRawUnsafe: async () => 0, $queryRaw: async () => [] } }));

/** Une histoire d'essai fixe (les Trois Petits Cochons), au format de celles écrites par l'IA. */
function histoireEssai() {
  const p = (texte: string, scene: string, presents: string[]) => ({ texte, scene_illustration: scene, presents });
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
      p("Le deuxième avait choisi le bois. Mais le loup souffla encore plus fort, et les planches tombèrent.", "Planks of a wooden house tumble down in the wind as the wolf blows again; Léo shields the piglets. Medium shot.", ["Les cochons", "Le loup"]),
      p("Alors Léo eut une idée : « Tous ensemble, chez celui qui a construit en briques ! »", "Inside a cosy red brick house, Léo and the three piglets close the wooden door together, smiling. Medium shot.", ["Les cochons"]),
      p("Le loup souffla, souffla… et s'assit, tout essoufflé. Léo lui offrit une tasse de soupe, et le loup sourit enfin.", "In front of the solid brick house at sunset, Léo hands a cup of soup to the tired wolf sitting on the grass; the three piglets peek from the door. Medium shot.", ["Les cochons", "Le loup"]),
    ],
    resume: "Léo aide les trois petits cochons face au loup.",
    style: "anim3d",
    meta: { age: 6, mode: "theme", themeId: "trois-petits-cochons" },
  };
}

describe("Répétition gratuite d'un livre", () => {
  it("portrait, fiches, couverture et pages, dessinés par le vrai code du site, sans rien payer", async () => {
    expect(process.env.HF_TOKEN, "HF_TOKEN manquant").toBeTruthy();
    process.env.FAL_API_KEY = "repetition";
    process.env.IMAGE_PROVIDER = "fal";
    process.env.FACE_PROVIDER = "fal";
    process.env.QA_ILLUSTRATIONS = "off";
    mkdirSync(SORTIE, { recursive: true });

    const photoBuf = await sharp(path.resolve("public/exemple/photo.webp")).jpeg({ quality: 92 }).toBuffer();
    const photo = { base64: photoBuf.toString("base64"), mime: "image/jpeg" };

    // 1. Le portrait, comme sur le site (la photo transformée), un seul pour économiser le quota gratuit.
    const { dessinerPortrait } = await import("@/lib/heros");
    const pr = await dessinerPortrait(photo, "cheveux bouclés châtain clair, yeux marron", "anim3d", 1, "a young boy, curly light-brown hair");
    if ("erreur" in pr) throw new Error(pr.erreur);
    const portrait = pr.portraits[0]!.ref;

    // 2. Le livre : fiches, couverture, pages (consignes du site, histoire d'essai fixe cadrée comme sur le site).
    const { consoliderFiche, cadrerScenes } = await import("@/lib/ficheHistoire");
    const { illustrateStory } = await import("@/lib/storyGenerator");
    // Le quota gratuit du jour (environ dix dessins) : 4 pages par défaut (REPETITION_PAGES pour plus).
    const essai = histoireEssai();
    const story = cadrerScenes(consoliderFiche({ ...essai, pages: essai.pages.slice(0, Number(process.env.REPETITION_PAGES || 4)) } as never));
    const req = { childFirstName: "Léo", childAge: 6, mode: "theme" as const, themeId: "trois-petits-cochons", longueur: "moyenne" as const, style: "anim3d" as const, photo };
    const { story: livre } = await illustrateStory(story, req, portrait, { controle: false });

    // 3. La planche-contact : la photo, le portrait, puis couverture et pages.
    const vignettes: { titre: string; data: string | null | undefined }[] = [
      { titre: "Photo", data: `data:image/jpeg;base64,${photo.base64}` },
      { titre: "Portrait", data: `data:${portrait.mime};base64,${portrait.base64}` },
      { titre: "Couverture", data: livre.couvertureUrl },
      ...livre.pages.map((p, i) => ({ titre: `Page ${i + 1}`, data: p.imageUrl })),
    ];
    const T = 512;
    const cases = await Promise.all(
      vignettes.map(async (v) => {
        const m = v.data ? /^data:[^;]+;base64,(.+)$/.exec(v.data) : null;
        const img = m ? await sharp(Buffer.from(m[1]!, "base64")).resize(T, T, { fit: "cover" }).toBuffer() : await sharp({ create: { width: T, height: T, channels: 3, background: "#999" } }).png().toBuffer();
        const legende = Buffer.from(`<svg width="${T}" height="40"><rect width="100%" height="100%" fill="white"/><text x="10" y="28" font-size="24" font-family="sans-serif">${v.titre}</text></svg>`);
        return sharp({ create: { width: T, height: T + 40, channels: 3, background: "white" } }).composite([{ input: legende, top: 0, left: 0 }, { input: img, top: 40, left: 0 }]).png().toBuffer();
      }),
    );
    const col = 3;
    const lignes = Math.ceil(cases.length / col);
    await sharp({ create: { width: col * T, height: lignes * (T + 40), channels: 3, background: "white" } })
      .composite(cases.map((c: Buffer, i: number) => ({ input: c, left: (i % col) * T, top: Math.floor(i / col) * (T + 40) })))
      .jpeg({ quality: 85 })
      .toFile(path.join(SORTIE, "planche-contact.jpg"));
    writeFileSync(path.join(SORTIE, "consignes.txt"), livre.pages.map((p, i) => `Page ${i + 1} : ${p.scene_illustration}`).join("\n\n"));
    expect(livre.pages.every((p) => p.imageUrl)).toBe(true);
  });
});
