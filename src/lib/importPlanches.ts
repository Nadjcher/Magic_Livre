/**
 * Import de planches dessinées ailleurs (Dreamina) : l'image est copiée dans
 * notre stockage, puis rangée comme une planche dessinée ici.
 *
 * - planche absente : elle est enregistrée, à valider dans l'atelier ;
 * - planche déjà là mais pas validée : elle est remplacée ;
 * - planche validée : la nouvelle image devient une candidate, l'atelier choisit ;
 * - fiche (modèle d'un personnage) : enregistrée et validée d'office, comme ici.
 *
 * Une planche remplacée est gardée de côté (« <clé>:ancienne »).
 * Une même image (même adresse d'origine, ou même fichier) n'est jamais importée deux fois.
 * Seules les adresses du service de dessin sont acceptées (pas d'adresse interne).
 */

import "server-only";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { prisma } from "./prisma";
import { putBlob, compressImage } from "./blobStore";
import { clesPlanches, cleFiche, cleFicheEnfant, enregistrer, lirePlanches, validerPlanche } from "./planches";
import type { HistoireMaitresse } from "./histoiresMaitresses";

/** Hôtes acceptés : les serveurs d'images de Dreamina. */
const HOTES = [/\.ibyteimg\.com$/i, /\.capcut\.com$/i, /\.byteimg\.com$/i, /\.dreamina\.com$/i];
const TAILLE_MAX = 25 * 1024 * 1024;

export function adresseAcceptee(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    // Images Dreamina déposées sur le site lui-même (dossier public/import-dreamina), pour un import en un clic.
    if (/^(www\.)?encoreunehistoire\.fr$/i.test(u.hostname)) return u.pathname.startsWith("/import-dreamina/") && !u.pathname.includes("..");
    return HOTES.some((h) => h.test(u.hostname));
  } catch {
    return false;
  }
}

/** Les clés qu'on peut importer pour une histoire : ses planches et ses fiches. */
export function clesImportables(h: HistoireMaitresse): { pages: Set<string>; fiches: Set<string> } {
  return {
    pages: new Set(clesPlanches(h).map((k) => k.cle)),
    fiches: new Set([cleFicheEnfant(h), ...h.cast.map((c) => cleFiche(h, c.nom)), cleFiche(h, "Doudou")]),
  };
}

let pret: Promise<unknown> | null = null;
function colonne(): Promise<unknown> {
  pret ??= lirePlanches("", "") // crée la table si besoin
    .then(() => prisma.$executeRawUnsafe(`ALTER TABLE "Planche" ADD COLUMN IF NOT EXISTS source TEXT`))
    .catch((e) => {
      pret = null;
      throw e;
    });
  return pret;
}

async function telecharger(url: string): Promise<Buffer> {
  const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`téléchargement refusé (${res.status})`);
  const taille = Number(res.headers.get("content-length") ?? 0);
  if (taille > TAILLE_MAX) throw new Error("image trop lourde");
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length > TAILLE_MAX) throw new Error("image trop lourde");
  return verifierImage(bytes);
}

async function verifierImage(bytes: Buffer): Promise<Buffer> {
  const meta = await sharp(bytes).metadata().catch(() => null);
  if (!meta?.width || !meta.height) throw new Error("ce n'est pas une image");
  if (meta.width < 768 || meta.height < 768) throw new Error(`image trop petite (${meta.width}×${meta.height})`);
  return bytes;
}

export type ResultatImport = { cle: string; etat: "importee" | "remplacee" | "candidate" | "deja" | "erreur"; detail?: string };

export async function importerPlanche(h: HistoireMaitresse, style: string, cle: string, source: string): Promise<ResultatImport> {
  if (!adresseAcceptee(source)) return { cle, etat: "erreur", detail: "adresse refusée (seules les images Dreamina sont acceptées)" };
  return ranger(h, style, cle, source, () => telecharger(source));
}

/** Import d'un fichier déposé dans l'atelier (image téléchargée de Dreamina). */
export async function importerFichier(h: HistoireMaitresse, style: string, cle: string, bytes: Buffer): Promise<ResultatImport> {
  if (bytes.length > TAILLE_MAX) return { cle, etat: "erreur", detail: "image trop lourde" };
  const source = `fichier:${createHash("sha256").update(bytes).digest("hex").slice(0, 32)}`;
  return ranger(h, style, cle, source, () => verifierImage(bytes));
}

async function ranger(h: HistoireMaitresse, style: string, cle: string, source: string, lire: () => Promise<Buffer>): Promise<ResultatImport> {
  const { pages, fiches } = clesImportables(h);
  if (!pages.has(cle) && !fiches.has(cle)) return { cle, etat: "erreur", detail: "clé inconnue pour cette histoire" };
  try {
    await colonne();
    const deja = await prisma.$queryRaw<{ cle: string }[]>`
      SELECT cle FROM "Planche" WHERE histoire = ${h.id} AND style = ${style} AND (cle = ${cle} OR cle LIKE ${`${cle}:candidat%`}) AND source = ${source}`;
    if (deja.length) return { cle, etat: "deja" };

    const brut = await lire();
    const { bytes, mime } = await compressImage(brut, "image/png", { maxPx: 2048, quality: 90 });
    const url = await putBlob(`planches/${h.id}/${style}/${cle.replace(/[^a-z0-9]+/gi, "-")}.jpg`, bytes, mime);

    const existante = (await lirePlanches(h.id, style)).get(cle);
    let etat: ResultatImport["etat"];
    let cleRangee = cle;
    if (fiches.has(cle)) {
      await enregistrer(h.id, style, cle, url);
      await validerPlanche(h.id, style, cle, true);
      etat = existante ? "remplacee" : "importee";
    } else if (existante?.valide) {
      cleRangee = `${cle}:candidat`;
      await enregistrer(h.id, style, cleRangee, url);
      etat = "candidate";
    } else {
      // L'ancienne image est gardée de côté (« <clé>:ancienne »), pour pouvoir y revenir.
      if (existante) await enregistrer(h.id, style, `${cle}:ancienne`, existante.url);
      await enregistrer(h.id, style, cle, url);
      etat = existante ? "remplacee" : "importee";
    }
    await prisma.$executeRaw`UPDATE "Planche" SET source = ${source} WHERE histoire = ${h.id} AND style = ${style} AND cle = ${cleRangee}`;
    return { cle, etat };
  } catch (e) {
    return { cle, etat: "erreur", detail: String(e instanceof Error ? e.message : e).slice(0, 160) };
  }
}

/** Lit un bloc collé : une ligne par image, « clé adresse » (espaces ou tabulation). */
export function lireBloc(texte: string): { cle: string; source: string }[] {
  return texte
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const [cle = "", source = ""] = l.split(/\s+/);
      return { cle, source };
    })
    .filter((x) => x.cle && x.source);
}

/** Les images d'une histoire préparées et pas encore importées (même adresse d'origine). */
export async function aImporter(h: HistoireMaitresse, style: string, liste: Record<string, string>): Promise<number> {
  const entrees = Object.entries(liste);
  if (!entrees.length) return 0;
  try {
    await colonne();
    const sources = new Set(
      (await prisma.$queryRaw<{ source: string | null }[]>`SELECT source FROM "Planche" WHERE histoire = ${h.id} AND style = ${style}`).map((r) => r.source),
    );
    return entrees.filter(([, s]) => !sources.has(s)).length;
  } catch {
    return entrees.length;
  }
}
