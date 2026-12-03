/**
 * RÉPÉTITION GRATUITE des planches d'une histoire : le vrai code du site (dessinerPlanches : fiches neutres,
 * consignes de scène, style de l'univers), mais chaque dessin est fait gratuitement sur Hugging Face (FLUX.2 [dev]).
 * Aucun appel payant à fal. Sert à voir AVANT de payer si un personnage ou une scène dérape.
 *
 *   HF_TOKEN=… REPETITION_HISTOIRE=univers-aventure-phare REPETITION_CLES=p4,p7:homme,p11 REPETITION_SORTIE=/chemin \
 *     npx vitest run -c vitest.repetition.config.ts tests/repetition/planches.repetition.ts
 *
 * Le quota gratuit est d'environ dix dessins par jour : les fiches des personnages, puis les seules planches demandées.
 * Pas d'agent de vérification (payant) : c'est l'œil humain qui juge la planche-contact.
 */

import { describe, expect, it, vi } from "vitest";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SORTIE = process.env.REPETITION_SORTIE || path.resolve("repetition-sortie");
const ESSAIS = path.join(SORTIE, "tmp");
let n = 0;

function dessinerHF(prompt: string, images: string[], seed: number): string {
  mkdirSync(ESSAIS, { recursive: true });
  const chemins = images.slice(0, 4).map((d, i) => {
    const m = /^data:([^;]+);base64,(.+)$/.exec(d);
    const f = path.join(ESSAIS, `entree-${n}-${i}.${m?.[1]?.includes("png") ? "png" : "jpg"}`);
    writeFileSync(f, Buffer.from(m?.[2] ?? "", "base64"));
    return f;
  });
  n++;
  writeFileSync(path.join(SORTIE, `consigne-${n}.txt`), prompt);
  const sortie = execFileSync("python3", ["-I", path.resolve("tests/repetition/hf_image.py")], {
    input: JSON.stringify({ modele: "flux2", prompt, images: chemins, seed }),
    encoding: "utf8",
    timeout: 15 * 60_000,
    env: process.env,
  }).trim().split("\n").pop()!;
  const ext = path.extname(sortie).slice(1).toLowerCase();
  return `data:image/${ext === "jpg" ? "jpeg" : ext || "png"};base64,${readFileSync(sortie).toString("base64")}`;
}

vi.mock("@/lib/jetonsFal", () => ({
  avecJetonFal: <T,>(f: () => Promise<T>) => f(),
  falFetch: async (url: string, init: { body?: string }) => {
    if (!url.includes("fal.run")) throw new Error(`Appel non prévu dans la répétition : ${url}`);
    const corps = JSON.parse(init.body ?? "{}") as Record<string, unknown>;
    const image = dessinerHF(String(corps.prompt ?? ""), (corps.image_urls as string[] | undefined) ?? [], Number(corps.seed ?? 7) % 100000);
    return new Response(JSON.stringify({ images: [{ url: image }] }), { status: 200, headers: { "Content-Type": "application/json" } });
  },
}));
vi.mock("@/lib/controleIllustrations", async (orig) => ({ ...(await orig<object>()), verifier: async () => ({ nonVerifiee: true, ok: true, fix: "" }) }));
vi.mock("@/lib/budget", async (orig) => ({ ...(await orig<object>()), noterDepense: async () => undefined, budgetDepasse: async () => false }));
vi.mock("@/lib/notifications", () => ({ alerterAdmin: async () => undefined, notifierRelecture: async () => undefined, notifierLivrePret: async () => undefined }));
vi.mock("@/lib/blobStore", async (orig) => ({ ...(await orig<object>()), blobEnabled: () => false, putBlob: async () => "" }));

/** La table des planches, en mémoire (aucune base touchée). */
const lignes = new Map<string, { cle: string; url: string; valide: boolean; deDos: boolean | null; verdict: string | null }>();
vi.mock("@/lib/prisma", () => ({
  prisma: {
    $executeRawUnsafe: async () => 0,
    $queryRaw: async () => [...lignes.values()],
    $executeRaw: async (s: TemplateStringsArray, ...v: unknown[]) => {
      const sql = s.join("?");
      if (sql.includes("INSERT INTO")) lignes.set(String(v[2]), { cle: String(v[2]), url: String(v[3]), valide: false, deDos: null, verdict: null });
      else if (sql.includes("SET valide")) {
        const l = lignes.get(String(v[3]));
        if (l) l.valide = Boolean(v[0]);
      }
      return 1;
    },
  },
}));

describe("Répétition gratuite des planches", () => {
  it("fiches et planches choisies, dessinées par le vrai code du site, sans rien payer", async () => {
    expect(process.env.HF_TOKEN, "HF_TOKEN manquant").toBeTruthy();
    process.env.FAL_API_KEY = "repetition";
    process.env.IMAGE_PROVIDER = "fal";
    mkdirSync(SORTIE, { recursive: true });

    const { histoireParId, clesPlanches, dessinerPlanches } = await import("@/lib/planches");
    const { styleDesPlanches } = await import("@/lib/histoiresMaitresses");
    const h = histoireParId(process.env.REPETITION_HISTOIRE || "univers-aventure-phare");
    if (!h) throw new Error("histoire inconnue");
    const voulues = (process.env.REPETITION_CLES || "p4,p7:homme,p11,p19,p20").split(",");
    // Les planches non demandées sont marquées « déjà là » : dessinerPlanches ne dessine que les autres.
    for (const k of clesPlanches(h)) if (!voulues.includes(k.cle)) lignes.set(k.cle, { cle: k.cle, url: "ignoree", valide: true, deDos: null, verdict: null });

    const style = styleDesPlanches(h);
    const r = await dessinerPlanches(h, style, Date.now() + 3 * 3600_000);
    console.log("dessinées :", r.dessinees, "erreurs :", r.erreurs);

    // Planche-contact : fiches puis planches, dans l'ordre du livre.
    const ordre = [...lignes.values()].filter((l) => l.url.startsWith("data:"));
    const T = 512;
    const cases = await Promise.all(
      ordre.map(async (l) => {
        const img = await sharp(Buffer.from(l.url.split(",")[1]!, "base64")).resize(T, T, { fit: "cover" }).toBuffer();
        writeFileSync(path.join(SORTIE, `${l.cle.replace(/[:/]/g, "-")}.jpg`), await sharp(Buffer.from(l.url.split(",")[1]!, "base64")).jpeg({ quality: 90 }).toBuffer());
        const legende = Buffer.from(`<svg width="${T}" height="40"><rect width="100%" height="100%" fill="white"/><text x="10" y="28" font-size="24" font-family="sans-serif">${l.cle}</text></svg>`);
        return sharp({ create: { width: T, height: T + 40, channels: 3, background: "white" } }).composite([{ input: legende, top: 0, left: 0 }, { input: img, top: 40, left: 0 }]).png().toBuffer();
      }),
    );
    const col = 3;
    await sharp({ create: { width: col * T, height: Math.max(1, Math.ceil(cases.length / col)) * (T + 40), channels: 3, background: "white" } })
      .composite(cases.map((c: Buffer, i: number) => ({ input: c, left: (i % col) * T, top: Math.floor(i / col) * (T + 40) })))
      .jpeg({ quality: 85 })
      .toFile(path.join(SORTIE, "planche-contact.jpg"));
    expect(ordre.length).toBeGreaterThan(0);
  });
});
