/**
 * Fabrique le livre d'un enfant à partir d'une histoire maîtresse : texte fixe
 * (relu et validé), marqueurs remplacés (prénom, doudou, parent). Les passages
 * [[…]] gardent TOUJOURS leur texte validé : l'IA n'écrit plus aucune phrase
 * du livre (ses phrases ajoutées sonnaient faux). Un petit appel à l'IA ne sert
 * qu'à lire le doudou (espèce, apparence) et, au besoin, le genre du prénom.
 */

import "server-only";
import { env } from "./env";
import { noterDepense, PRIX_ESTIMES } from "./budget";
import type { Story } from "./storySchema";
import type { StoryRequest } from "./storyPrompt";
import { adapterNoms, possessif, remplir, styleDesPlanches, type HistoireMaitresse, type Personnalisation } from "./histoiresMaitresses";
import { falFetch } from "./jetonsFal";
import { lireDoudou, visuelDoudou } from "./doudous";

interface Lecture {
  fille?: boolean;
  doudou?: { nom?: string; son?: string; visuel?: string };
  passages?: Record<string, string>;
}

/** Un seul appel : lire le doudou et deviner le genre si besoin (aucune phrase du livre n'est écrite par l'IA). */
async function lirePersonnalisation(h: HistoireMaitresse, req: StoryRequest, doudouSaisi: string): Promise<Lecture> {
  if (!env.falApiKey()) return {};
  const prompt = [
    `Enfant : ${req.childFirstName}, ${req.childAge} ans.${req.genre ? ` C'est ${req.genre === "fille" ? "une fille" : "un garçon"}.` : ""}`,
    `Doudou (saisi par le parent) : ${doudouSaisi || "(rien)"}`,
    "",
    "Tâches :",
    req.genre ? "" : "1. \"fille\" : true si le prénom est le plus souvent féminin, false sinon.",
    "2. \"doudou\" : \"nom\" (son nom propre SEULEMENT s'il est donné par le parent, sinon \"\"), \"son\" (« son lapin », « sa girafe », « son ours », « son doudou »…), \"visuel\" (description EN ANGLAIS pour l'illustrateur : espèce, couleur, matière, signes distinctifs, en 25 mots max ; « a soft plush … »).",
    "",
    'Réponds UNIQUEMENT en JSON : {"fille": true, "doudou": {"nom": "", "son": "", "visuel": ""}}',
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const r = await falFetch("https://fal.run/openrouter/router", {
      method: "POST",
      headers: { Authorization: `Key ${env.falApiKey()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.STORY_CRITIC_MODEL || "anthropic/claude-sonnet-5.5",
        system_prompt: "Tu lis les informations données par un parent pour un livre jeunesse et tu réponds en JSON.",
        prompt,
        // Une simple lecture : pas de réflexion, réponse courte (coût et délai minimes).
        max_tokens: 600,
      }),
    }, 70_000);
    const j = (await r.json().catch(() => ({}))) as { output?: string; usage?: { cost?: number } };
    if (r.ok) await noterDepense(j.usage?.cost ?? PRIX_ESTIMES.relecture);
    const json = /\{[\s\S]*\}/.exec(j.output ?? "")?.[0];
    return json ? (JSON.parse(json) as Lecture) : {};
  } catch (e) {
    console.error("[maîtresse] personnalisation indisponible :", String(e).slice(0, 160));
    return {};
  }
}

const propre = (t: unknown, max: number) => (typeof t === "string" ? t.replace(/[«»"{}[\]]/g, "").trim().slice(0, max) : "");

/** Le livre de l'enfant, prêt à illustrer. */
export async function histoireDepuisMaitresse(h: HistoireMaitresse, req: StoryRequest): Promise<Story> {
  const doudouExtra = req.extras?.find((e) => e.role === "doudou");
  const doudouSaisi = [doudouExtra ? `${doudouExtra.name}${doudouExtra.appearance ? ` (${doudouExtra.appearance})` : ""}` : "", req.fiche?.objet ?? ""]
    .filter(Boolean)
    .join(" ; ");
  // Doudou choisi dans la liste (espèce + couleur) : rien à deviner. L'IA ne sert plus
  // qu'au doudou décrit librement, ou au genre quand le parent ne l'a pas indiqué.
  const choisi = lireDoudou(doudouExtra?.appearance);
  const lu = choisi && req.genre ? {} : await lirePersonnalisation(h, req, choisi ? "" : doudouSaisi);

  // Doudou : son nom s'il en a un, sinon « son lapin » ; « son doudou » si le parent n'en a pas parlé.
  const nomDoudou = propre(doudouExtra?.name, 30) || propre(lu.doudou?.nom, 30);
  const son = choisi ? choisi.espece.son : doudouSaisi ? possessif(propre(lu.doudou?.son, 30) || "son doudou") : "son doudou";
  const visuel = choisi
    ? visuelDoudou(choisi)
    : propre(lu.doudou?.visuel, 220) || (doudouSaisi ? `a soft plush toy: ${doudouSaisi}` : "a soft light-brown plush teddy bear with round ears, a cream muzzle and small black eyes");
  // Un seul lecteur dans l'histoire (le texte est au singulier) : Papa, sinon Maman, Mamie, Papi.
  const roles = (req.extras ?? []).map((e) => e.role);
  const parent: Personnalisation["parent"] = roles.includes("papa")
    ? "Papa"
    : roles.includes("maman")
      ? "Maman"
      : roles.includes("mamie")
        ? "Mamie"
        : roles.includes("papi")
          ? "Papi"
          : "Papa";

  // Les passages [[…]] gardent leur texte validé (aucune phrase écrite par l'IA).
  const passages: Record<string, string> = {};

  const p: Personnalisation = {
    prenom: req.childFirstName,
    fille: req.genre ? req.genre === "fille" : Boolean(lu.fille),
    doudou: nomDoudou,
    sonDoudou: son,
    doudouVisuel: visuel,
    parent,
    passages,
  };
  return construireLivre(h, p, { style: req.style, age: req.childAge });
}

/** Variante de planche selon le parent lu dans l'histoire (homme : Papa, Papi ; femme : Maman, Mamie). */
export function varianteParent(parent: Personnalisation["parent"]): "homme" | "femme" {
  return parent === "Maman" || parent === "Mamie" ? "femme" : "homme";
}

/** La ligne du parent dans la fiche des personnages (jamais de visage détaillé). */
export function ligneParent(parent: Personnalisation["parent"]): string {
  return `${parent}: an ADULT ${parent === "Maman" || parent === "Mamie" ? "woman" : "man"}${parent === "Mamie" || parent === "Papi" ? " with grey hair" : ""}, twice the hero's height, in a dark green knitted sweater and beige trousers (never pyjamas, never dressed like the hero); only a hand or seen from behind (back of the head and shoulders), never the face, not even in profile.`;
}

/**
 * Le livre d'une histoire toute prête pour une personnalisation donnée, sans
 * aucun appel à l'IA. Sert aussi à dessiner les planches (enfant « neutre »).
 */
export function construireLivre(h: HistoireMaitresse, p: Personnalisation, opts: { style?: Story["style"]; age: number }): Story {
  h = adapterNoms(h, p.prenom);
  const visuel = p.doudouVisuel;

  const nomFiche = p.doudou || "Doudou";
  const fiche = `${nomFiche} (the child's cuddly toy, never alive): ${visuel}`;
  const personnages = [
    `${p.prenom} (hero): ${h.tenueHeros} — same outfit on every page.`,
    fiche,
    ...h.cast.map((c) => `${c.nom}: ${c.visuel}`),
    ligneParent(p.parent),
    // Règles propres à cette histoire (Poucet, le géant, le crayon blanc…) : jointes à chaque illustration.
    h.reglesImage ? `STORY RULES: ${remplir(h.reglesImage, { ...p, doudou: nomFiche }, h)}` : "",
  ]
    .filter(Boolean)
    .join(" ");
  // Dans les consignes d'image (en anglais), le doudou garde un nom (« Doudou » s'il n'en a pas).
  const pImage = { ...p, doudou: nomFiche };
  const scene = (t: string) => remplir(t, pImage, h);

  return {
    titre: remplir(h.titre, p, h),
    pages: h.pages.map((pg) => ({
      texte: remplir(pg.texte, p, h),
      scene_illustration: scene(pg.scene),
      // Le doudou est fourni au dessinateur sur toutes les pages où il apparaît (sinon : un chien à sa place).
      presents: (() => {
        const scene = remplir(pg.scene, pImage, h);
        const liste = (pg.presents ?? []).map((x) => remplir(x, pImage, h));
        if (pg.presents && scene.includes(nomFiche) && !liste.includes(nomFiche)) liste.push(nomFiche);
        return pg.presents ? liste : undefined;
      })(),
    })),
    personnages,
    cast: [{ nom: nomFiche, visuel: `PLUSH TOY, never alive: ${visuel}`.slice(0, 400) }, ...h.cast],
    resume: remplir(h.resume, p, h),
    faits: remplir(h.faits, p, h),
    plan: { ritournelle: h.ritournelle, objet_cle: `${p.sonDoudou}${p.doudou ? ` ${p.doudou}` : ""}` },
    style: opts.style,
    meta: { age: opts.age, format: "album", themeId: h.themeId, mode: "theme", trame: h.id, modeles: [h.id] },
    // Les images partent des planches validées de cette histoire, qui existent dans un seul style (la 3D, ou
    // celui de son univers). Dans un autre style, pas de planches : les images sont dessinées pour ce livre.
    ...((!opts.style && !h.univers) || opts.style === styleDesPlanches(h) ? { planches: { histoire: h.id, variante: varianteParent(p.parent) } } : {}),
    couvertureScene: remplir(h.couverture, pImage, h),
  };
}
