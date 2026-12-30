/**
 * Génération de l'histoire via l'API Anthropic (Claude).
 *
 * Appelée UNIQUEMENT côté serveur. La clé API et le prompt système ne sont
 * jamais renvoyés au client. En cas d'échec de format, on réessaie une fois,
 * puis on renvoie une erreur claire en français.
 */

import "server-only";
import OpenAI from "openai";
import { env } from "./env";
import {
  SYSTEM_PROMPT,
  AGE_CONSIGNE_LONGUE,
  systemPrompt,
  buildUserMessage,
  ageGuidance,
  blocMemoire,
  type StoryRequest,
} from "./storyPrompt";
import { parseStory, type Story } from "./storySchema";
import { filterStory } from "./contentFilter";
import { findProtectedNames } from "./protectedCharacters";
import { generateIllustration, illustrationsEnabled } from "./illustration";
import { faceIdentityEnabled, generateCharacterPortrait } from "./faceIdentity";
import { ILLUSTRATION_STYLES } from "./style_config";
import { findFormat } from "./bookFormats";
import { fetchAsDataUrl } from "./imageFetch";
import { controleActif, controlerIllustrations } from "./controleIllustrations";
import { avecFiches, correctionsFiche, fichePersonnages, nombreAttendu, verifierFiche } from "./ficheHistoire";
import { blocMaison, HISTOIRE_MAISON } from "./personnagesMaison";
import { findThemeById, titreDuClassique } from "./themes";
import { blocModeles, blocTrames, tramesPour, exemplesParIds, exemplesPour, type Exemple } from "./bibliotheque";
import { PRIX_ESTIMES, noterDepense } from "./budget";
import { BIBLE, GRILLE, MOTS_SURS, SEUIL_ACCEPTATION, criteresPetits, reglesAge } from "./bible";
import { CONSIGNE_COUVERTURE, estCarre } from "./bibleVisuelle";
import { mapLimit } from "./parallele";
import { falFetch } from "./jetonsFal";

export type GenerateResult =
  | {
      ok: true;
      story: Story;
      /** Diagnostic si des illustrations manquent. */
      imageReport?: string;
      /** Portrait ressemblant (fal) déjà calculé, pour l'étape d'illustration. */
      portrait?: { base64: string; mime: string } | null;
    }
  | { ok: false; message: string };

/** Vrai si le texte des pages est majoritairement en anglais (au lieu du français). */
export function texteEnAnglais(story: Story): boolean {
  const mots = [story.titre, ...story.pages.map((p) => p.texte)].join(" ").toLowerCase().match(/[a-zàâçéèêëîïôûùüÿœ']+/g) ?? [];
  const en = new Set(["the", "and", "is", "with", "his", "her", "to", "of", "you", "they", "are", "was", "he", "she", "it", "for", "away", "back"]);
  const fr = new Set(["le", "la", "les", "et", "est", "un", "une", "des", "il", "elle", "dans", "avec", "de", "du", "sur", "son", "sa"]);
  let nEn = 0;
  let nFr = 0;
  for (const m of mots) {
    if (en.has(m)) nEn++;
    if (fr.has(m)) nFr++;
  }
  return nEn > nFr;
}

/** Exécute `fn` sur chaque élément avec au plus `limit` appels simultanés. */

/** Résume les échecs d'illustration (« 3/13 images manquantes : HTTP 429 … »). */
export function imageReportOf(story: Story, errors: string[]): string | undefined {
  const visibles = story.apercu ? story.pages.slice(0, PAGES_APERCU) : story.pages;
  const total = visibles.length + 1;
  const manquantes = (story.couvertureUrl ? 0 : 1) + visibles.filter((p) => !p.imageUrl).length;
  if (manquantes === 0) return undefined;
  const raisons = Array.from(new Set(errors.filter(Boolean))).slice(0, 2).join(" | ");
  return `Illustrations manquantes : ${manquantes}/${total}. ${raisons}`.slice(0, 480);
}

/**
 * Client Groq (API compatible OpenAI) créé paresseusement pour ne lire la clé
 * qu'au moment de l'appel.
 */
function createClient(): OpenAI {
  return new OpenAI({
    apiKey: env.groqApiKey(),
    baseURL: "https://api.groq.com/openai/v1",
  });
}

/**
 * Appelle le modèle une fois et renvoie le texte brut de la réponse (JSON).
 */
async function callModel(
  client: OpenAI,
  model: string,
  system: string,
  userMessage: string,
  temperature = 0.9,
  premium = false,
  info?: { viaFal?: boolean },
  opts: { modele?: string; delaiMs?: number; jusqua?: number } = {},
): Promise<string> {
  // Écriture par un grand modèle (Claude via fal) : bien meilleur en français
  // et en cohérence. PAS de repli sur un modèle plus faible : mieux vaut
  // « réessayez dans quelques minutes » qu'une histoire mal écrite.
  // (Groq seulement si STORY_LLM=groq est choisi explicitement.)
  if (env.falApiKey() && process.env.STORY_LLM !== "groq") {
    const modele =
      opts.modele ??
      (premium
        ? process.env.STORY_MODEL_PREMIUM || "anthropic/claude-opus-5.5"
        : process.env.STORY_MODEL || "anthropic/claude-opus-5.5");
    let derniere = "";
    const base = opts.delaiMs ?? (temperature < 0.6 ? 70_000 : 240_000);
    for (let essai = 0; essai < 2; essai++) {
      if (essai > 0) await new Promise((r) => setTimeout(r, 3000));
      // Échéance de l'exécution : au-delà, Vercel coupe tout sans prévenir et le livre reste « en cours ».
      const delai = opts.jusqua ? Math.min(base, opts.jusqua - Date.now()) : base;
      // Un appel abandonné en route est quand même facturé par fal : on ne lance l'écriture
      // d'une histoire que s'il reste le temps de la finir.
      if (delai < (base >= 200_000 ? 150_000 : 45_000)) {
        derniere ||= "plus assez de temps pour écrire l'histoire";
        break;
      }
      try {
        const r = await falFetch("https://fal.run/openrouter/router", {
          method: "POST",
          headers: { Authorization: `Key ${env.falApiKey()}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: modele,
            system_prompt: system,
            prompt: `${userMessage}\n\nRéponds UNIQUEMENT avec l'objet JSON demandé, sans texte autour.`,
            // (pas de « temperature » : imposée par le mode réflexion)
            reasoning: true,
            // La réflexion prend une part du plafond (environ la moitié) : à 16 000, une histoire
            // de 20 pages était coupée avant la fin du JSON, donc rejetée puis réécrite (payée deux fois).
            max_tokens: opts.modele ? 16000 : 22000, // (la relecture garde son plafond : elle a moins de temps)
          }),
          // L'écriture d'une longue histoire (plan + 12 pages) peut dépasser 2 minutes :
          // elle a sa propre exécution, on lui laisse jusqu'à ~4 min.
        }, delai);
        const j = (await r.json().catch(() => ({}))) as { output?: string; error?: unknown; detail?: unknown; usage?: { cost?: number } };
        if (r.ok) await noterDepense(j.usage?.cost ?? (opts.modele ? PRIX_ESTIMES.relecture : PRIX_ESTIMES.texte));
        if (r.ok && j.output && j.output.includes("{")) {
          if (info) info.viaFal = true;
          console.log("[texte] écrit par", modele);
          return j.output.trim();
        }
        derniere = `${r.status} ${JSON.stringify(j.error ?? j.detail ?? j).slice(0, 200)}`;
        if (/TOP_UP|locked|balance/i.test(derniere)) break; // inutile de réessayer
      } catch (e) {
        derniere = String(e).slice(0, 200);
        // Délai dépassé : un nouvel essai ne tiendrait pas dans le temps restant
        // (et fal facture souvent l'appel abandonné).
        if (/abort|timeout/i.test(derniere)) break;
      }
    }
    console.error("[texte] écriture impossible :", derniere);
    if (/TOP_UP|locked|balance/i.test(derniere)) {
      const { alerterAdmin } = await import("./notifications");
      await alerterAdmin("crédit fal épuisé — plus aucune histoire ne peut être écrite", `Rechargez le compte sur fal.ai (Billing). ${derniere}`);
    }
    throw new Error(`écriture indisponible : ${derniere}`);
  }

  const response = await client.chat.completions.create(
    {
      model,
      max_tokens: 6000,
      temperature,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: userMessage },
      ],
    },
    { timeout: 90_000 },
  );

  return response.choices[0]?.message?.content?.trim() ?? "";
}

/** Réécritures après la relecture (une seule : la fiche est déjà contrôlée par le code). */
const REECRITURES_MAX = 1;

/** Prompt de la relectrice (éditrice jeunesse) : document « Bible féerique et grille de relecture ». */
const RELECTRICE_SYSTEM = `Tu es éditeur jeunesse exigeant pour Encore une histoire.
Tu n'as pas écrit ce texte et tu ne cherches pas à le défendre.

${BIBLE}

${GRILLE}

${MOTS_SURS}

HORS SUJET (motif éliminatoire) : on te donne LA DEMANDE DU PARENT (un thème, un conte précis ou son idée). Si l'histoire raconte autre chose (un autre conte, d'autres personnages principaux, une autre aventure que celle demandée), écris-le dans "eliminatoire" : « hors sujet : … ». Un conte demandé doit être reconnaissable à ses éléments (Jack : le haricot, la tige jusqu'aux nuages, le géant).

ÉTAPES
1. Vérifie d'abord les motifs éliminatoires.
2. Note chaque critère de 1 à 5 et justifie en une phrase qui cite le passage concerné.
3. Donne au plus 5 corrections, par page : le PROBLÈME, précis, et une DIRECTION (« une image plus familière pour un enfant de 5 ans », « couper en deux phrases »). Ne propose JAMAIS de phrase réécrite : tu signales, l'autrice réécrit.
Les longueurs (mots par page, mots en tout) sont comptées par le code et te sont données : utilise ces chiffres, ne recompte pas.

Réponds uniquement en JSON :
{"eliminatoire": null, "notes": {"voix_haute": 0, "ritournelle": 0, "structure": 0, "enfant_agit": 0, "personnalisation": 0, "feerique": 0, "age": 0, "fin": 0, "fond": 0}, "justifications": {"voix_haute": "phrase qui cite le passage", "ritournelle": "…", "structure": "…", "enfant_agit": "…", "personnalisation": "…", "feerique": "…", "age": "…", "fin": "…", "fond": "…"}, "total": 0, "verdict": "accepte | reecrire", "corrections": [{"page": 3, "probleme": "…", "piste": "direction, jamais une phrase toute faite"}]}
(Pour les 1 à 3 ans et les comptines, ajoute "rimes" et "chute_comprise" dans "notes" ET dans "justifications".)
("eliminatoire" : null, ou le motif éliminatoire constaté, en une phrase.)`;

/** Consignes de la réécriture : ne modifier que les pages citées. */
const REECRITURE_SYSTEM = `Tu es auteur jeunesse pour Encore une histoire. Ton éditeur a relu ton histoire et demande des corrections.

${BIBLE}

Les corrections de l'éditeur signalent des problèmes et donnent une direction : ne recopie jamais une formulation qu'il propose, trouve la tienne, plus vivante et plus juste.
Corrige l'histoire selon les corrections reçues, en NE MODIFIANT QUE LES PAGES CITÉES (et le titre seulement si une correction le demande). Garde le même héros, la même intrigue, les mêmes personnages, la même ritournelle mot pour mot.
Réponds UNIQUEMENT avec ce JSON, qui ne contient QUE les pages réécrites :
{"titre": "seulement si tu le changes, sinon omets ce champ", "pages": [{"page": 3, "texte": "nouveau texte de la page 3", "scene_illustration": "en anglais, seulement si la scène change, sinon omets ce champ"}]}`;

type Verdict = {
  eliminatoire?: string | null;
  notes?: Record<string, number>;
  justifications?: Record<string, string>;
  total?: number;
  corrections?: { page?: number; probleme?: string; piste?: string }[];
};

/**
 * Étape 3 : la relecture. Une deuxième IA (qui ne voit pas la conversation de
 * l'autrice) note l'histoire avec la grille, et le code contrôle la fiche
 * (ficheHistoire.ts). Acceptée à 32/40, sans critère sous 3, sans motif
 * éliminatoire ni erreur de fiche ; sinon l'autrice réécrit UNE fois les pages
 * citées (on garde la meilleure version). Borné dans le temps, jamais bloquant.
 */
async function relireEtAmeliorer(
  client: OpenAI,
  model: string,
  story: Story,
  req: StoryRequest,
  debut: number,
  extraits: string,
): Promise<Story> {
  const juger = async (s: Story): Promise<Verdict | null> => {
    if (Date.now() - debut > 200_000) return null;
    const histoire = JSON.stringify({ titre: s.titre, pages: s.pages.map((p, i) => ({ page: i + 1, texte: p.texte })) });
    const mots = s.pages.map((p) => p.texte.split(/\s+/).filter(Boolean).length);
    const theme = req.mode === "theme" ? findThemeById(req.themeId) : undefined;
    const demande = theme ? `le thème « ${theme.titre} » : ${theme.accroche}` : req.prompt ? `son idée : « ${req.prompt} »` : "(non précisée)";
    const message = [
      `Âge de l'enfant : ${req.childAge} ans. Prénom : ${req.childFirstName}.`,
      `LA DEMANDE DU PARENT : ${demande}`,
      `Règles de longueur : ${reglesAge(req.childAge)}`,
      `COMPTAGE (fait par le code, fiable) : ${mots.reduce((a, b) => a + b, 0)} mots en tout ; par page : ${mots.map((n, i) => `p. ${i + 1} : ${n}`).join(", ")}.`,
      "",
      `PLAN\n${JSON.stringify(s.plan ?? {})}`,
      "",
      `MÉMOIRE DE L'ENFANT\n${blocMemoire(req) || "(aucune)"}`,
      "",
      `EXTRAITS FOURNIS À L'AUTEUR\n${extraits || "(aucun)"}`,
      "",
      `HISTOIRE À JUGER\n${histoire}`,
    ].join("\n");
    try {
      const raw = await callModel(client, model, RELECTRICE_SYSTEM, message, 0.3, false, undefined, {
        modele: process.env.STORY_CRITIC_MODEL || "anthropic/claude-sonnet-5.5",
        delaiMs: 60_000,
      });
      return JSON.parse(/\{[\s\S]*\}/.exec(raw)?.[0] ?? "null") as Verdict | null;
    } catch (e) {
      console.error("[relecture] indisponible :", String(e).slice(0, 160));
      return null;
    }
  };
  const petits = criteresPetits(req.childAge, req.format);
  const bilan = (v: Verdict) => {
    const notes = Object.values(v.notes ?? {}).filter((n): n is number => typeof n === "number");
    const total = notes.length ? notes.reduce((a, b) => a + b, 0) : v.total ?? 0;
    const max = notes.length * 5;
    const elim = v.eliminatoire && String(v.eliminatoire).toLowerCase() !== "null" ? String(v.eliminatoire) : null;
    // Une note sans justification ne compte pas comme un « 5 » gratuit : elle bloque l'acceptation.
    const sansJustif = Object.keys(v.notes ?? {}).filter((k) => !(v.justifications?.[k] ?? "").trim());
    // Le fond (message et émotion) est noté pour toutes les histoires ; sans cette note, la relecture est incomplète.
    const petitsManquants = (petits && !(v.notes && "rimes" in v.notes && "chute_comprise" in v.notes)) || !(v.notes && "fond" in v.notes);
    const accepte =
      !elim && max > 0 && total >= SEUIL_ACCEPTATION * max && Math.min(...notes) >= 3 && sansJustif.length === 0 && !petitsManquants;
    const problemes = [
      ...(elim ? [`Éliminatoire : ${elim}`] : []),
      ...(v.corrections ?? []).slice(0, 5).map((c) => `${c.page ? `p. ${c.page} : ` : ""}${c.probleme ?? ""}${c.piste ? ` → ${c.piste}` : ""}`),
    ];
    if (sansJustif.length) problemes.push(`Relecture incomplète : notes sans justification (${sansJustif.join(", ")}).`);
    return { total, max, accepte, elim, problemes, notes: v.notes, justifications: v.justifications, invalide: sansJustif.length > 0 || petitsManquants };
  };

  // Contrôle de la fiche par le code (gratuit) : ses erreurs graves s'ajoutent
  // aux corrections de la relectrice et empêchent l'acceptation.
  const avecFiche = (x: ReturnType<typeof bilan>, s: Story) => {
    const pb = correctionsFiche(verifierFiche(s, { age: req.childAge, prenom: req.childFirstName }));
    return pb.length ? { ...x, accepte: false, problemes: [...pb, ...x.problemes] } : x;
  };
  let actuelle = story;
  let verdict = await juger(actuelle);
  if (!verdict) return story;
  let b = avecFiche(bilan(verdict), actuelle);
  // Relecture incomplète (notes sans justification) : c'est la relectrice qui recommence, pas l'autrice.
  if (b.invalide) {
    const nouveau = await juger(actuelle);
    if (nouveau) {
      verdict = nouveau;
      b = avecFiche(bilan(verdict), actuelle);
    }
  }
  let meilleure = { story: actuelle, b };
  let essais = 0;
  console.log("[relecture] total", b.total, b.accepte ? "accepté" : "à réécrire");

  // Une seule réécriture, ciblée sur les pages signalées (coût et délai divisés par deux).
  while (!b.accepte && essais < REECRITURES_MAX && Date.now() - debut < 190_000) {
    essais++;
    try {
      const raw = await callModel(
        client,
        model,
        REECRITURE_SYSTEM,
        `Âge de l'enfant : ${req.childAge} ans.\nRègles de longueur : ${reglesAge(req.childAge)}\n\nCORRECTIONS\n- ${b.problemes.join("\n- ")}\n\nPLAN\n${JSON.stringify(actuelle.plan ?? {})}\n\nHISTOIRE\n${JSON.stringify({ titre: actuelle.titre, pages: actuelle.pages.map((p, i) => ({ page: i + 1, texte: p.texte, scene_illustration: p.scene_illustration })) })}`,
        0.5,
        req.premium,
        undefined,
        { delaiMs: Math.max(30_000, 265_000 - (Date.now() - debut)) },
      );
      // Seules les pages corrigées reviennent : on les remet à leur place.
      const json = JSON.parse(/\{[\s\S]*\}/.exec(raw)?.[0] ?? "null") as {
        titre?: string;
        pages?: { page?: number; texte?: string; scene_illustration?: string }[];
      } | null;
      const corrigees = (json?.pages ?? []).filter(
        (p) => typeof p.page === "number" && p.page >= 1 && p.page <= actuelle.pages.length && typeof p.texte === "string" && p.texte.trim().length > 0,
      );
      if (!corrigees.length) break;
      const candidate: Story = {
        ...actuelle,
        titre: json?.titre?.trim() || actuelle.titre,
        pages: actuelle.pages.map((p, i) => {
          const c = corrigees.find((x) => x.page === i + 1);
          return c ? { ...p, texte: c.texte!.trim(), scene_illustration: c.scene_illustration?.trim() || p.scene_illustration } : p;
        }),
      };
      if (texteEnAnglais(candidate) || !filterStory(candidate).ok) break;
      const texte = [candidate.titre, ...candidate.pages.map((p) => `${p.texte} ${p.scene_illustration}`)].join(" ");
      if (findProtectedNames(texte).length > 0) break;
      actuelle = candidate;
    } catch (e) {
      console.error("[réécriture] impossible :", String(e).slice(0, 160));
      break;
    }
    verdict = await juger(actuelle);
    if (!verdict) break;
    b = avecFiche(bilan(verdict), actuelle);
    console.log("[relecture] réécriture", essais, "total", b.total, b.accepte ? "accepté" : "refusé");
    if (b.accepte || b.total >= meilleure.b.total) meilleure = { story: actuelle, b };
  }

  const finale = meilleure;
  return {
    ...finale.story,
    qualite: {
      note: finale.b.max ? Math.round((finale.b.total / finale.b.max) * 100) / 10 : 0, // sur 10 (affichage)
      total: finale.b.total,
      max: finale.b.max,
      notes: finale.b.notes,
      justifications: finale.b.justifications,
      problemes: finale.b.problemes,
      accepte: finale.b.accepte,
      eliminatoire: finale.b.elim,
      reecrit: essais > 0,
      essais,
      // Réécriture refusée : signalée dans l'atelier (aucun livre n'attend une relecture humaine).
      aRevoir: !finale.b.accepte && essais >= REECRITURES_MAX,
    },
  };
}

/**
 * Relecture (et réécritures) d'une histoire déjà écrite, dans sa propre
 * exécution : la relectrice reçoit les mêmes extraits que l'autrice.
 */
export async function relireHistoire(story: Story, req: StoryRequest): Promise<Story> {
  // Histoires longues (7 ans et plus) : le code vérifie la fiche, puis un contrôle court
  // (hors sujet, incohérence, peur…) décide si l'histoire peut partir ou doit être réécrite.
  if (req.childAge >= AGE_CONSIGNE_LONGUE) return controleEliminatoire(await corrigerFiche(story, req), req);
  const client = createClient();
  const model = req.premium ? env.groqModelPremium() : env.groqModel();
  const ids = story.meta?.modeles ?? [];
  const tous = ids.length ? await exemplesParIds(ids) : [];
  const extraits = blocModeles(
    { extraits: tous.filter((e) => e.type === "extrait"), trame: tous.find((e) => e.type === "trame") ?? null },
    { prenom: req.childFirstName, parent: req.parent, objet: req.fiche?.objet },
  );
  return relireEtAmeliorer(client, model, story, req, Date.now(), extraits);
}

/** Contrôle court des histoires longues : la relectrice ne note pas, elle cherche seulement ce qui interdit de livrer. */
const ELIMINATOIRE_SYSTEM = `Tu es éditeur jeunesse pour Encore une histoire. Tu n'as pas écrit ce texte. Tu ne le notes pas : tu cherches seulement ce qui INTERDIT de le livrer à un enfant.
Motifs (un seul suffit) :
- HORS SUJET : l'histoire ne raconte pas LA DEMANDE DU PARENT (un autre conte, d'autres personnages principaux, une autre aventure). Un conte demandé doit être reconnaissable à ses éléments.
- Une peur non résolue, de la violence, une moquerie, une fin triste ou inquiétante.
- Un mot ou une image dangereux pour un enfant qui imite : ${MOTS_SURS}
- Une erreur sur le prénom du héros ou sur son genre (il/elle) ; le héros absent ou passif pendant toute l'histoire.
- Une incohérence qui empêche de comprendre : un personnage qui change de nom ou d'espèce, un problème jamais résolu, une fin qui contredit le début.
- Un texte qui n'est pas en bon français (phrases cassées, mots anglais, passages répétés mot pour mot d'une page à l'autre).
- Un personnage ou une marque connus (film, dessin animé, jeu vidéo).
Ne signale PAS une simple faiblesse de style. Dans le doute, l'histoire passe.
Réponds uniquement en JSON : {"eliminatoire": null} ou {"eliminatoire": "le motif, en une phrase qui cite le passage"}.`;

/**
 * 7 ans et plus : un seul appel court. Motif trouvé → l'histoire est marquée
 * « éliminée » (la livraison lance alors une nouvelle écriture, puis renonce
 * poliment si la seconde échoue aussi). Contrôle indisponible : l'histoire part.
 */
async function controleEliminatoire(story: Story, req: StoryRequest): Promise<Story> {
  const theme = req.mode === "theme" ? findThemeById(req.themeId) : undefined;
  const demande = theme ? `le thème « ${theme.titre} » : ${theme.accroche}` : req.prompt ? `son idée : « ${req.prompt} »` : "(non précisée)";
  try {
    const raw = await callModel(
      createClient(),
      env.groqModel(),
      ELIMINATOIRE_SYSTEM,
      [
        `Âge de l'enfant : ${req.childAge} ans. Prénom du héros : ${req.childFirstName}${req.genre ? ` (${req.genre === "fille" ? "une fille" : "un garçon"})` : ""}.`,
        `LA DEMANDE DU PARENT : ${demande}`,
        "",
        `HISTOIRE\n${JSON.stringify({ titre: story.titre, pages: story.pages.map((p, i) => ({ page: i + 1, texte: p.texte })) })}`,
      ].join("\n"),
      0.3,
      false,
      undefined,
      { modele: process.env.STORY_CRITIC_MODEL || "anthropic/claude-sonnet-5.5", delaiMs: 60_000 },
    );
    const v = JSON.parse(/\{[\s\S]*\}/.exec(raw)?.[0] ?? "null") as { eliminatoire?: string | null } | null;
    // Une réponse illisible n'est pas une acceptation : l'histoire reste « non relue » (elle sera retenue).
    if (!v || !("eliminatoire" in v)) throw new Error("réponse illisible");
    const motif = v?.eliminatoire && String(v.eliminatoire).toLowerCase() !== "null" ? String(v.eliminatoire).slice(0, 300) : null;
    console.log("[contrôle 7+]", motif ?? "rien à signaler");
    return { ...story, qualite: { note: motif ? 0 : 10, problemes: motif ? [`Éliminatoire : ${motif}`] : [], reecrit: false, accepte: !motif, eliminatoire: motif } };
  } catch (e) {
    console.error("[contrôle 7+] indisponible :", String(e).slice(0, 160));
    return story;
  }
}

/**
 * 7 ans et plus : le code contrôle la fiche (gratuit) ; s'il trouve un problème
 * grave (page trop longue, prénom absent, marqueur oublié, personnage
 * protégé…), UNE réécriture ciblée des seules pages fautives. On ne garde la
 * réécriture que si elle a moins de problèmes graves. Jamais bloquant.
 */
async function corrigerFiche(story: Story, req: StoryRequest): Promise<Story> {
  const graves = (s: Story) => correctionsFiche(verifierFiche(s, { age: req.childAge, prenom: req.childFirstName }));
  const avant = graves(story);
  if (!avant.length) return story;
  console.log("[fiche 7+] à corriger :", avant.join(" | ").slice(0, 300));
  try {
    const client = createClient();
    const model = req.premium ? env.groqModelPremium() : env.groqModel();
    const raw = await callModel(
      client,
      model,
      REECRITURE_SYSTEM,
      `Âge de l'enfant : ${req.childAge} ans. Prénom du héros : ${req.childFirstName}.\nRègles de longueur : ${reglesAge(req.childAge)}\n\nCORRECTIONS\n- ${avant.join("\n- ")}\n\nHISTOIRE\n${JSON.stringify({ titre: story.titre, pages: story.pages.map((p, i) => ({ page: i + 1, texte: p.texte, scene_illustration: p.scene_illustration })) })}`,
      0.5,
      req.premium,
      undefined,
      { delaiMs: 120_000 },
    );
    const json = JSON.parse(/\{[\s\S]*\}/.exec(raw)?.[0] ?? "null") as { titre?: string; pages?: { page?: number; texte?: string; scene_illustration?: string }[] } | null;
    const corrigees = (json?.pages ?? []).filter(
      (p) => typeof p.page === "number" && p.page >= 1 && p.page <= story.pages.length && typeof p.texte === "string" && p.texte.trim().length > 0,
    );
    if (!corrigees.length) return story;
    const candidate: Story = {
      ...story,
      titre: json?.titre?.trim() || story.titre,
      pages: story.pages.map((p, i) => {
        const c = corrigees.find((x) => x.page === i + 1);
        return c ? { ...p, texte: c.texte!.trim(), scene_illustration: c.scene_illustration?.trim() || p.scene_illustration } : p;
      }),
    };
    if (texteEnAnglais(candidate) || !filterStory(candidate).ok) return story;
    const texte = [candidate.titre, ...candidate.pages.map((p) => `${p.texte} ${p.scene_illustration}`)].join(" ");
    if (findProtectedNames(texte).length > 0) return story;
    const apres = graves(candidate);
    console.log("[fiche 7+] après correction :", apres.length, "problème(s) grave(s) au lieu de", avant.length);
    return apres.length < avant.length ? candidate : story;
  } catch (e) {
    console.error("[fiche 7+] correction impossible :", String(e).slice(0, 160));
    return story;
  }
}

/** Prompt « éditeur » : réécrit une histoire pour la clarifier et l'adapter à l'âge. */
const EDITOR_SYSTEM = `Tu es un éditeur jeunesse exigeant. On te donne une histoire au format JSON. Tu la RÉÉCRIS pour l'améliorer, SANS changer la structure JSON ni le nombre de pages.
CONTRÔLE DE COHÉRENCE (prioritaire) — corrige tout manquement :
- Chaque personnage est PRÉSENTÉ (qui il est, à quoi il ressemble) la première fois qu'il apparaît ; aucun personnage ne surgit sans explication, aucun n'est nommé sans avoir été présenté.
- Un personnage garde le même nom, la même espèce et la même apparence du début à la fin (texte, scene_illustration ET fiche "personnages" doivent concorder).
- Chaque page découle logiquement de la précédente ; le problème posé au début est résolu à la fin par une action du héros qui a du sens ; pas d'élément magique nouveau et gratuit dans le dernier tiers.
- Chaque "scene_illustration" nomme les personnages présents et rappelle leurs traits clés (espèce, couleurs, tenue du héros).
Objectifs : clarté absolue (le parent et l'enfant comprennent tout de suite), émotion sincère, fluidité, et surtout un respect PARFAIT de l'âge indiqué (longueur de phrase et vocabulaire).
Garde le même héros, le même fil, les mêmes scènes. Améliore le texte de chaque page et le titre si besoin. Conserve "scene_illustration" en anglais, détaillé, cohérent.
IMPÉRATIF : supprime toute répétition mécanique (par ex. la même phrase recollée à la fin de chaque page) — chaque page doit avoir un texte différent. Corrige toute tournure maladroite ou agrammaticale (ex. « avance avec le sourire » → « avance en souriant »).
Réponds UNIQUEMENT avec le même JSON strict : { "titre": string, "personnages": string, "pages": [ { "texte": string, "scene_illustration": string } ] } ("personnages" : la fiche visuelle en anglais, corrigée si besoin, qui commence par la tenue du héros).`;

/**
 * Passe de révision : demande au modèle de réécrire l'histoire validée pour
 * gagner en clarté et en adéquation à l'âge. Renvoie une histoire valide et
 * filtrée, ou null si la réécriture échoue (on garde alors l'originale).
 */
async function polishStory(
  client: OpenAI,
  model: string,
  story: Story,
  req: StoryRequest,
): Promise<Story | null> {
  const message = [
    `Âge de l'enfant : ${req.childAge} ans.`,
    "Consignes d'âge à respecter STRICTEMENT :",
    ageGuidance(req.childAge),
    "",
    "Histoire à réécrire (améliore le texte, garde la structure) :",
    JSON.stringify({ titre: story.titre, personnages: story.personnages, pages: story.pages.map((p) => ({ texte: p.texte, scene_illustration: p.scene_illustration })) }),
  ].join("\n");

  let raw: string;
  try {
    // Température basse à la relecture (fidélité + correction).
    // Relecture : Sonnet suffit (et garde le temps total sous la limite).
    raw = await callModel(client, model, EDITOR_SYSTEM, message, 0.4, false);
  } catch {
    return null;
  }

  const parsed = parseStory(raw);
  if (!parsed.ok) return null;
  if (texteEnAnglais(parsed.story)) return null;
  const filtered = filterStory(parsed.story);
  if (!filtered.ok) return null;

  const fullText = [
    parsed.story.titre,
    ...parsed.story.pages.map((p) => `${p.texte} ${p.scene_illustration}`),
  ].join(" ");
  if (findProtectedNames(fullText).length > 0) return null;

  // Fiche personnages : celle corrigée par l'éditeur, sinon l'originale ; la
  // distribution et les personnages présents par page sont conservés.
  return {
    ...parsed.story,
    personnages: parsed.story.personnages || story.personnages,
    cast: parsed.story.cast ?? story.cast,
    pages: parsed.story.pages.map((p, i) => ({ ...p, presents: p.presents ?? story.pages[i]?.presents })),
  };
}

/**
 * Génère une histoire validée et filtrée. Réessaie une fois en cas de format
 * invalide. Applique le filtre de contenu et le refus des personnages protégés
 * sur la sortie avant de renvoyer le résultat.
 */
export async function generateStory(
  req: StoryRequest,
  { illustrer = true, relire = true }: { illustrer?: boolean; relire?: boolean } = {},
): Promise<GenerateResult> {
  const debut = Date.now();
  // RAG : extraits modèles (ton) + trame (structure) les plus proches de la demande.
  // 7 ans et plus : consigne du 9 novembre, sans modèles du RAG ni relecture (cf. SYSTEM_PROMPT_LONG).
  const longue = req.childAge >= AGE_CONSIGNE_LONGUE;
  const modeles: { extraits: Exemple[]; trame: Exemple | null } = longue ? { extraits: [], trame: null } : await exemplesPour({
    age: req.childAge,
    format: req.format,
    themeId: req.mode === "theme" ? req.themeId : undefined,
    childId: req.childId,
  });
  if (req.trameId && !longue) {
    const [imposee] = await exemplesParIds([req.trameId]);
    if (imposee) modeles.trame = imposee;
  }
  // Idée libre : au lieu d'une trame tirée au hasard, l'autrice choisit parmi toutes
  // les trames éprouvées de cet âge celle qui sert l'idée de l'enfant (même appel, aucun coût de plus).
  const variablesTrame = { prenom: req.childFirstName, parent: req.parent, objet: req.fiche?.objet };
  const trames = req.mode === "libre" && !longue && !req.trameId ? await tramesPour(req.childAge) : [];
  if (trames.length) modeles.trame = null;
  let userMessage = buildUserMessage(
    req,
    [blocModeles(modeles, variablesTrame), blocTrames(trames, variablesTrame)].filter(Boolean).join("\n\n"),
  );
  // Personnages « maison » validés dans ce style : l'autrice les préfère (le dessin est déjà sûr).
  const maison = await blocMaison(req.style ?? "feerique");
  if (maison) userMessage += `\n\n${maison}`;
  const usees = await comparaisonsUsees(req.childId);
  if (usees.length) {
    userMessage += `\n\nComparaisons déjà utilisées dans les histoires précédentes de cet enfant (n'en reprends AUCUNE) : ${usees.map((c) => `« ${c} »`).join(", ")}.`;
  }
  const client = createClient();
  // Édition premium : modèle de texte haut de gamme (configurable).
  const model = req.premium ? env.groqModelPremium() : env.groqModel();

  // Le portrait « vraie ressemblance » (fal) ne dépend que de la photo : on le
  // lance tout de suite, EN PARALLÈLE de l'écriture du texte, pour que ses
  // 20–50 s ne s'ajoutent pas au temps total de génération.
  const style = req.style ?? "feerique";
  const portraitPromise: Promise<{ base64: string; mime: string } | null> =
    // Héros déjà validé par le parent : son portrait existe, on ne le redessine pas (et on ne le repaie pas).
    illustrationsEnabled() && faceIdentityEnabled() && req.photo && !req.herosId
      ? generateCharacterPortrait({
          photo: req.photo,
          stylePrompt: ILLUSTRATION_STYLES[style].prompt,
          appearance: req.appearance,
        })
      : Promise.resolve(null);

  let lastMessage = "La génération de l'histoire a échoué. Veuillez réessayer.";
  // Fournisseur effectivement utilisé (Claude via fal, ou repli Groq).
  const info: { viaFal?: boolean } = {};

  // Deux tentatives : la première, puis une seconde en cas de format invalide.
  // L'exécution est coupée à 5 min (maxDuration) : l'écriture doit finir avant, sinon le livre
  // reste « en cours » 25 minutes. On garde une marge pour les étapes d'avant et d'après.
  const jusqua = debut + 230_000;
  for (let attempt = 0; attempt < 2; attempt++) {
    let raw: string;
    try {
      // Température élevée à l'écriture (créativité).
      raw = await callModel(client, model, systemPrompt(req.childAge), userMessage, 0.9, req.premium, info, { jusqua });
    } catch {
      lastMessage =
        "Le service de génération est momentanément indisponible. Réessayez dans quelques instants.";
      // Erreur réseau/API : inutile de réessayer immédiatement.
      break;
    }

    const parsed = parseStory(raw);
    if (!parsed.ok) {
      lastMessage =
        "L'histoire générée n'était pas au bon format. Veuillez réessayer.";
      continue; // réessaie une fois
    }

    // Le livre doit être en français (le modèle de repli répond parfois en anglais).
    if (texteEnAnglais(parsed.story)) {
      lastMessage = "L'histoire n'a pas été écrite en français. Veuillez réessayer.";
      userMessage += "\n\nIMPORTANT : la tentative précédente était en anglais. Écris le titre et le texte de TOUTES les pages EN FRANÇAIS.";
      continue;
    }

    // Filtre de contenu sur la sortie.
    const filtered = filterStory(parsed.story);
    if (!filtered.ok) {
      lastMessage =
        "L'histoire générée contenait un passage inadapté. Veuillez réessayer avec une autre idée.";
      continue;
    }

    // Vérification des personnages protégés sur l'ensemble du texte.
    const fullText = [
      parsed.story.titre,
      ...parsed.story.pages.map((p) => `${p.texte} ${p.scene_illustration}`),
    ].join(" ");
    if (findProtectedNames(fullText).length > 0) {
      lastMessage =
        "L'histoire générée mentionnait un personnage protégé. Veuillez réessayer.";
      continue;
    }

    // Passe de révision éditoriale (clarté + adéquation à l'âge). En cas
    // d'échec de la réécriture, on conserve l'histoire d'origine.
    // Claude (plan + réflexion) écrit déjà une histoire cohérente : la relecture
    // n'est utile qu'avec le modèle de repli (et économise du temps).
    const polished = info.viaFal ? null : await polishStory(client, model, parsed.story, req);
    let base: Story = polished ?? parsed.story;
    // Relecture notée par une deuxième IA ; réécriture si la note est basse.
    if (info.viaFal && relire) base = await relireEtAmeliorer(client, model, base, req, debut, blocModeles(modeles));
    // La trame retenue (choisie par l'autrice pour une idée libre), transmise à la relectrice.
    const choix = (base.plan?.trame ?? "").toLowerCase().replace(/[«»"]/g, "").trim();
    const trameChoisie = modeles.trame ?? trames.find((t) => choix && (t.titre.toLowerCase().includes(choix) || choix.includes(t.titre.toLowerCase()))) ?? null;
    base = {
      ...base,
      // Grand classique : son nom reste dans le titre (le parent reconnaît le conte choisi).
      titre: titreDuClassique(base.titre, req.childFirstName, req.mode === "theme" ? req.themeId : undefined),
      meta: {
        age: req.childAge,
        format: req.format,
        themeId: req.mode === "theme" ? req.themeId : undefined,
        mode: req.mode,
        trame: trameChoisie?.id,
        prompt: req.prompt?.slice(0, 400),
        modeles: [...modeles.extraits.map((e) => e.id), ...(trameChoisie ? [trameChoisie.id] : [])],
      },
    };

    // Étape « texte seul » : les illustrations seront faites par une seconde
    // exécution (son propre budget de temps), cf. illustrateStory.
    if (!illustrer) return { ok: true, story: { ...base, style }, portrait: await portraitPromise };

    // Texte validé : on ajoute les illustrations si la génération est activée.
    const errors: string[] = [];
    const story = await addIllustrations(base, req, await portraitPromise, errors);
    return { ok: true, story, imageReport: imageReportOf(story, errors) };
  }

  return { ok: false, message: lastMessage };
}

/** Les comparaisons (« comme une braise »…) des 5 dernières histoires de l'enfant, pour ne pas les resservir. */
async function comparaisonsUsees(childId?: string): Promise<string[]> {
  if (!childId) return [];
  try {
    const { prisma } = await import("./prisma");
    const livres = await prisma.book.findMany({
      where: { childId, status: "ready" },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { pages: true },
    });
    const vues = new Set<string>();
    for (const l of livres) {
      const pages = (l.pages as { pages?: { texte?: string }[] } | null)?.pages ?? [];
      for (const p of pages) {
        for (const m of (p.texte ?? "").matchAll(/\bcomme (?:un|une|des|du|de la|de l['’]|le|la|les|l['’])\s*[\p{L}'’-]+(?: [\p{L}'’-]+)?/giu)) vues.add(m[0].toLowerCase());
      }
    }
    return [...vues].slice(0, 20);
  } catch {
    return [];
  }
}

/** Aperçu gratuit : nombre de pages illustrées (en plus de la couverture). */
export const PAGES_APERCU = 3;

/** Petit hachage stable pour dériver une graine d'image reproductible. */
function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 1_000_000;
}

/**
 * La fiche de l'enfant, vérifiée contre sa photo (ou son portrait validé) AVANT de dessiner les pages :
 * tout le livre découle d'elle. Écart constaté → un second dessin avec la correction ; encore un écart,
 * ou vérification impossible → `ecart` (la porte de qualité retiendra le livre).
 */
export async function ficheHerosVerifiee(
  dessiner: (correction?: string) => ReturnType<typeof generateIllustration>,
  reference: { base64: string; mime: string } | undefined,
): Promise<{ fiche: Awaited<ReturnType<typeof generateIllustration>>; ecart?: string }> {
  let fiche = await dessiner();
  if (!reference || !controleActif() || !fiche.base64) return { fiche };
  const { ficheRessemble } = await import("./controleIllustrations");
  const ref = (f: typeof fiche) => ({ base64: f.base64!, mime: f.mime ?? "image/jpeg" });
  // Une panne passagère de l'agent ne doit pas faire retenir tout un livre : un second essai.
  const comparer = async (f: typeof fiche) => (await ficheRessemble(reference, ref(f))) ?? (await ficheRessemble(reference, ref(f)));
  let v = await comparer(fiche);
  if (v && !v.ok) {
    console.log("[fiche héros] écart avec la photo, second dessin :", v.fix);
    const seconde = await dessiner(v.fix);
    if (seconde.base64) {
      fiche = seconde;
      v = await comparer(fiche);
    }
  }
  if (!v) return { fiche, ecart: "la comparaison avec la photo n'a pas pu être faite" };
  return v.ok ? { fiche } : { fiche, ecart: v.fix.slice(0, 380) };
}

/** Retrouve les fiches des personnages présents sur une page (par nom). */
function fichesPresentes(
  page: Story["pages"][number],
  fiches: Map<string, { base64: string; mime: string }>,
): { name: string; base64: string; mime: string }[] {
  const noms = new Set<string>();
  const texte = `${page.texte} ${page.scene_illustration}`.toLowerCase();
  for (const nom of fiches.keys()) {
    const declare = page.presents?.some((p) => p.toLowerCase() === nom.toLowerCase());
    // Repli si "presents" manque : le nom apparaît dans la scène dessinée.
    if (declare || (!page.presents && texte.includes(nom.toLowerCase()))) noms.add(nom);
  }
  return [...noms].slice(0, 4).map((name) => ({ name, ...fiches.get(name)! }));
}

/**
 * Illustre le livre comme un studio d'animation :
 *  1. FICHES DE RÉFÉRENCE : le héros en pied (visage d'après la photo, tenue
 *     fixe) et chaque personnage secondaire récurrent, dessinés une fois ;
 *  2. couverture et pages, en parallèle, chacune avec les fiches des
 *     personnages présents — personne ne change d'apparence ni d'espèce.
 * En cas d'échec, l'URL reste nulle : le livre reste lisible.
 */
async function addIllustrations(
  story: Story,
  req: StoryRequest,
  /** Portrait ressemblant déjà généré (fal), ou null. */
  portrait: { base64: string; mime: string } | null,
  /** Reçoit les raisons d'échec des illustrations (diagnostic). */
  errors: string[] = [],
): Promise<Story> {
  const style = req.style ?? "feerique";
  if (!illustrationsEnabled()) {
    return { ...story, style };
  }

  const heroName = req.childFirstName;
  // Indication visuelle propre au type de livre (imagier épuré, cherche-et-trouve détaillé…).
  const indiceFormat = findFormat(req.format)?.illustration;
  const base = hashSeed(story.titre + req.childFirstName);
  const commun = {
    style,
    heroName,
    appearance: req.appearance,
    premium: req.premium,
    recurringCharacters: story.personnages,
  };

  // 1. Fiches de référence (en parallèle, non stockées).
  // Jusqu'à 4 fiches (le doudou et trois lutins, par exemple).
  const tousCast = (story.cast ?? []).filter((c) => c.nom.toLowerCase() !== heroName.toLowerCase()).slice(0, 4);
  // Personnages « maison » : leur fiche validée est reprise telle quelle (rien à dessiner, rien à deviner).
  const fichesMaison = new Map<string, { base64: string; mime: string; url: string }>();
  const { lirePlanches, lireRef } = await import("./planches");
  const lignesMaison = tousCast.some((c) => c.maison) ? await lirePlanches(HISTOIRE_MAISON, style).catch(() => new Map<string, { url: string; valide: boolean }>()) : new Map<string, { url: string; valide: boolean }>();
  for (const c of tousCast) {
    const l = c.maison ? lignesMaison.get(c.maison) : undefined;
    const ref = l?.valide ? await lireRef(l.url) : undefined;
    if (ref && l) fichesMaison.set(c.nom, { ...ref, url: l.url });
  }
  const cast = tousCast.filter((c) => !fichesMaison.has(c.nom));
  const [{ fiche: ficheHeros, ecart: ficheEcart }, ...fichesCast] = await Promise.all([
    ficheHerosVerifiee(
      (correction) =>
        generateIllustration({
          ...commun,
          recurringCharacters: fichePersonnages(story, []),
          scene:
            `Character model sheet of the hero ${heroName}: full body, front view, standing in a friendly relaxed ` +
            "pose with a soft gentle smile, wearing EXACTLY the hero outfit from the character sheet, plain soft light background, nothing else, no text or letters" +
            (correction ? `. IMPORTANT CORRECTION to match the child's photo: ${correction}` : ""),
          referenceImage: portrait ? undefined : req.photo,
          anchorImage: portrait ?? undefined,
          seed: base + 500 + (correction ? 17 : 0),
        }),
      req.photo ?? portrait ?? undefined,
    ),
    ...cast.map((c, k) => {
      // Un proche donné avec sa photo (maman, papa, sœur…) : sa fiche est dessinée d'après elle.
      const sa = req.extras?.find((e) => e.photo && e.name.trim().toLowerCase() === c.nom.trim().toLowerCase())?.photo;
      return generateIllustration({
        ...commun,
        recurringCharacters: fichePersonnages(story, [c.nom]),
        heroName: undefined,
        appearance: undefined,
        scene:
          `Character model sheet of ${c.nom}: ${c.visuel}. Full body, front view, ${nombreAttendu(c.visuel) > 1 ? `EXACTLY ${nombreAttendu(c.visuel)} of them side by side, each fully visible, no one else` : "alone"}, plain soft light ` +
          "background, nothing else, no text or letters. The species must be unmistakable at first glance.",
        ...(sa ? { referenceImage: sa, referenceNom: c.nom } : {}),
        seed: base + 600 + k,
      });
    }),
  ]);
  if (ficheHeros.error) errors.push(ficheHeros.error);
  const ancre =
    ficheHeros.base64 !== undefined
      ? { base64: ficheHeros.base64, mime: ficheHeros.mime ?? "image/jpeg" }
      : portrait ?? undefined;
  // Le portrait validé (visage en gros plan) accompagne chaque image : la fiche en pied
  // seule laisse filer la ressemblance (visage trop petit). Sans fiche, l'ancre EST le portrait.
  const visage = portrait && ancre !== portrait ? portrait : undefined;
  const fiches = new Map<string, { base64: string; mime: string }>();
  fichesCast.forEach((f, k) => {
    if (f.base64) fiches.set(cast[k]!.nom, { base64: f.base64, mime: f.mime ?? "image/jpeg" });
  });
  for (const [nom, f] of fichesMaison) fiches.set(nom, { base64: f.base64, mime: f.mime });

  // 2. Couverture + pages, toutes ancrées sur les fiches, en parallèle.
  const pageCentrale = story.pages[Math.floor(story.pages.length / 2)];
  // Couverture : les personnages de sa scène (page centrale) d'abord, puis les principaux.
  const couvertureFiches = (pageCentrale ? fichesPresentes(pageCentrale, fiches) : [])
    .concat([...fiches.entries()].map(([name, f]) => ({ name, ...f })))
    .filter((c, i, arr) => arr.findIndex((x) => x.name === c.name) === i)
    .slice(0, 3);
  const [cover, pages] = await Promise.all([
    generateIllustration({
      ...commun,
      scene:
        (story.couvertureScene
          ? `Book cover illustration for the story "${story.titre}": ${story.couvertureScene}`
          : `Book cover illustration for the story "${story.titre}": ${heroName} in an exciting, emblematic moment ` +
            `of this story (${pageCentrale?.scene_illustration ?? ""})`) +
        (couvertureFiches.length ? `, together with ${couvertureFiches.map((c) => c.name).join(" and ")}` : "") +
        ", rich setting, inviting composition, full body or medium shot, NOT a plain portrait" +
        (estCarre(style) ? `. ${CONSIGNE_COUVERTURE}` : ""),
      // La vraie photo porte la ressemblance ; à défaut, le portrait validé.
      referenceImage: req.photo ?? visage,
      anchorImage: ancre,
      ...avecFiches(story, couvertureFiches),
      seed: base,
    }),
    mapLimit(story.pages, 4, async (p, i) => {
      // Aperçu gratuit : les pages suivantes seront dessinées au déblocage.
      if (req.apercu && i >= PAGES_APERCU) return { ...p, imageUrl: null };
      const { imageUrl, error } = await generateIllustration({
        ...commun,
        scene: indiceFormat ? `${p.scene_illustration}. ${indiceFormat}` : p.scene_illustration,
        referenceImage: req.photo ?? visage,
        anchorImage: ancre,
        ...avecFiches(story, fichesPresentes(p, fiches)),
        seed: base + i + 1,
      });
      if (error) errors.push(error);
      return { ...p, imageUrl };
    }),
  ]);
  if (cover.error) errors.push(cover.error);
  // Fiches conservées (stockage privé) pour pouvoir redessiner une page plus tard.
  const fichesUrls: Record<string, string> = {};
  fichesCast.forEach((f, k) => {
    if (f.imageUrl) fichesUrls[cast[k]!.nom] = f.imageUrl;
  });
  for (const [nom, f] of fichesMaison) fichesUrls[nom] = f.url;
  return {
    ...story,
    pages,
    couvertureUrl: cover.imageUrl,
    style,
    fiches: { heros: ficheHeros.imageUrl ?? null, cast: fichesUrls },
    ...(ficheEcart ? { ficheEcart } : {}),
    ...(req.apercu ? { apercu: true } : {}),
  };
}

/**
 * Étape 2 de la création : illustre une histoire déjà écrite, puis RÉPARE
 * automatiquement les images manquantes (un second essai, avec les mêmes
 * fiches de personnages) tant que le temps le permet.
 */
export async function illustrateStory(
  story: Story,
  req: StoryRequest,
  portrait: { base64: string; mime: string } | null,
  opts: { controle?: boolean } = {},
): Promise<{ story: Story; imageReport?: string }> {
  const debut = Date.now();
  const errors: string[] = [];
  // Reprise (livre sorti de la file d'attente) : les fiches existent, on ne dessine que ce qui manque.
  // Histoire toute prête avec planches validées : une retouche par page (enfant et doudou seulement).
  if (story.planches && illustrationsEnabled()) {
    const { illustrerDepuisPlanches, controlerRetouches } = await import("./planches");
    const depuis = await illustrerDepuisPlanches(story, req, portrait, errors, story.apercu ? PAGES_APERCU : null);
    if (depuis) {
      let s = depuis;
      // Une retouche a échoué : un second passage ne refait que les pages restées sans image.
      const sansImage = (x: Story) => (x.couvertureUrl ? 0 : 1) + x.pages.filter((p, i) => !p.imageUrl && !(x.apercu && i >= PAGES_APERCU)).length;
      if (sansImage(s) > 0 && Date.now() - debut < 150_000) {
        s = (await illustrerDepuisPlanches(s, req, portrait, errors, s.apercu ? PAGES_APERCU : null)) ?? s;
      }
      if (opts.controle !== false && controleActif()) s = (await controlerRetouches(s, debut + 268_000, portrait, req.photo ?? null)).story;
      return { story: s, imageReport: imageReportOf(s, errors) };
    }
    // Histoire toute prête dont les planches ne sont pas toutes validées : JAMAIS de dessin « à main levée »
    // à la place (règle : ses images partent des planches validées). Le livre reste sans image : la porte
    // de qualité le retient et l'atelier est prévenu.
    errors.push("planches de cette histoire non validées : aucun dessin lancé");
    return { story, imageReport: imageReportOf(story, errors) ?? "planches de cette histoire non validées" };
  }
  // Des images existent déjà (reprise, complétion) : on ne dessine que ce qui manque, jamais tout le livre.
  const dejaIllustre = Boolean(story.fiches?.heros || story.couvertureUrl || story.pages.some((p) => p.imageUrl));
  let illustre = dejaIllustre ? await reparer(story, req, errors) : await addIllustrations(story, req, portrait, errors);

  const manquantes = () =>
    (illustre.couvertureUrl ? 0 : 1) +
    illustre.pages.filter((p, i) => !p.imageUrl && !(illustre.apercu && i >= PAGES_APERCU)).length;
  if (manquantes() > 0 && Date.now() - debut < 180_000 && illustrationsEnabled()) {
    illustre = await reparer(illustre, req, errors);
  }
  // Contrôle « directeur artistique » : héros en double, personnage qui change
  // d'espèce ou de couleurs… les pages fautives sont redessinées.
  // (`controle: false` : la chaîne du livre le fait ensuite, dans sa propre exécution.)
  if (opts.controle !== false && illustrationsEnabled() && controleActif() && Date.now() - debut < 210_000) {
    const { story: controle, bilan } = await controlerIllustrations(illustre, req, debut + 268_000);
    console.log("[livre]", bilan);
    illustre = controle;
  }
  return { story: illustre, imageReport: imageReportOf(illustre, errors) };
}

/**
 * Livre gratuit débloqué (achat ou Club) : dessine toutes les pages restantes
 * avec les mêmes fiches de personnages, puis contrôle les nouvelles images.
 */
export async function illustrerLivreComplet(histoire: Story, req: StoryRequest): Promise<{ story: Story; imageReport?: string }> {
  const debut = Date.now();
  const errors: string[] = [];
  // Le bilan de vérification de l'aperçu ne vaut pas pour le livre complet : il est refait pour toutes
  // les pages. S'il ne peut pas l'être (temps, panne), son absence retient le livre (porte de qualité).
  // (L'accord donné par l'atelier portait sur l'aperçu : il ne vaut pas pour les pages dessinées ensuite.)
  const story: Story = { ...histoire, controleImages: undefined, imagesARevoir: undefined, valideAtelier: undefined, retenue: undefined };
  if (story.planches) {
    const { illustrerDepuisPlanches, controlerRetouches } = await import("./planches");
    const depuis = await illustrerDepuisPlanches({ ...story, apercu: false }, req, null, errors, null);
    if (depuis) {
      const s = controleActif() ? (await controlerRetouches(depuis, debut + 260_000)).story : depuis;
      return { story: s, imageReport: imageReportOf(s, errors) };
    }
    // Planches non validées : pas de dessin « à main levée » (la porte de qualité retiendra le livre).
    errors.push("planches de cette histoire non validées : aucun dessin lancé");
    return { story: { ...story, apercu: false }, imageReport: "planches de cette histoire non validées" };
  }
  let complet = await reparer({ ...story, apercu: false }, req, errors);
  if (controleActif() && Date.now() - debut < 150_000) {
    const { story: controle, bilan } = await controlerIllustrations(complet, req, debut + 260_000);
    console.log("[livre] déblocage,", bilan);
    complet = controle;
  }
  return { story: complet, imageReport: imageReportOf(complet, errors) };
}

/**
 * Épisode de série : UNE grande illustration d'ouverture, dessinée avec les
 * fiches de la série (même héros, mêmes compagnons). Les autres pages restent
 * en texte ; elles seront illustrées dans le tome imprimé.
 */
export async function illustrerEpisode(story: Story, req: StoryRequest): Promise<{ story: Story; imageReport?: string }> {
  const versRef = async (u: string | null | undefined) => {
    const d = await fetchAsDataUrl(u, { maxPx: 1024, quality: 86 });
    const m = d ? /^data:([^;]+);base64,(.+)$/.exec(d) : null;
    return m ? { mime: m[1] as string, base64: m[2] as string } : undefined;
  };
  const ancre = await versRef(story.fiches?.heros);
  const fiches = new Map<string, { base64: string; mime: string }>();
  for (const [nom, url] of Object.entries(story.fiches?.cast ?? {})) {
    const r = await versRef(url);
    if (r) fiches.set(nom, r);
  }
  const page = story.pages[0]!;
  const errors: string[] = [];
  const r = await generateIllustration({
    style: story.style ?? req.style ?? "feerique",
    scene: `Opening illustration of this episode: ${page.scene_illustration}`,
    heroName: req.childFirstName,
    appearance: req.appearance,
    premium: req.premium,
    anchorImage: ancre,
    ...avecFiches(story, fichesPresentes(page, fiches)),
    seed: hashSeed(story.titre + req.childFirstName),
  });
  if (r.error) errors.push(r.error);
  const illustre: Story = { ...story, couvertureUrl: r.imageUrl ?? null };
  return { story: illustre, imageReport: r.imageUrl ? undefined : `Illustration manquante : 1/1. ${errors[0] ?? ""}`.slice(0, 300) };
}

/** Redessine les images absentes avec les fiches conservées (héros + personnages). */
async function reparer(story: Story, req: StoryRequest, errors: string[]): Promise<Story> {
  const versRef = async (u: string | null | undefined) => {
    const d = await fetchAsDataUrl(u, { maxPx: 1024, quality: 86 });
    const m = d ? /^data:([^;]+);base64,(.+)$/.exec(d) : null;
    return m ? { mime: m[1] as string, base64: m[2] as string } : undefined;
  };
  const ancre = (await versRef(story.fiches?.heros)) ?? (await versRef(story.couvertureUrl));
  const fiches = new Map<string, { base64: string; mime: string }>();
  for (const [nom, url] of Object.entries(story.fiches?.cast ?? {})) {
    const r = await versRef(url);
    if (r) fiches.set(nom, r);
  }
  const commun = {
    style: story.style ?? req.style ?? "feerique",
    heroName: req.childFirstName,
    appearance: req.appearance,
    premium: req.premium,
    recurringCharacters: story.personnages,
    referenceImage: ancre ? undefined : req.photo,
    anchorImage: ancre,
  };
  const graine = Date.now() % 1_000_000;
  const [cover, pages] = await Promise.all([
    story.couvertureUrl
      ? Promise.resolve(null)
      : generateIllustration({
          ...commun,
          scene: `Book cover illustration for the story "${story.titre}": ${req.childFirstName} in an emblematic moment, NOT a plain portrait`,
          ...avecFiches(story, [...fiches.entries()].slice(0, 3).map(([name, f]) => ({ name, ...f }))),
          seed: graine,
        }),
    mapLimit(story.pages, 4, async (p, i) => {
      if (p.imageUrl || (story.apercu && i >= PAGES_APERCU)) return p;
      const r = await generateIllustration({ ...commun, scene: p.scene_illustration, ...avecFiches(story, fichesPresentes(p, fiches)), seed: graine + i + 1 });
      if (r.error) errors.push(r.error);
      return { ...p, imageUrl: r.imageUrl };
    }),
  ]);
  if (cover?.error) errors.push(cover.error);
  return { ...story, couvertureUrl: story.couvertureUrl ?? cover?.imageUrl ?? null, pages };
}

/** Fiches des personnages présents (exporté pour « redessiner une page »). */
export { fichesPresentes };

/**
 * Décrit en quelques mots l'apparence physique d'un enfant à partir d'une photo,
 * via Claude (multimodal). La photo n'est NI stockée NI renvoyée : seule une
 * courte description textuelle est produite, puis réutilisée pour dessiner un
 * personnage inspiré (jamais la vraie photo dans le livre).
 *
 * Renvoie "" en cas d'absence de photo valide ou d'échec.
 */
export async function describeAppearanceFromPhoto(
  dataUrl: string,
): Promise<string> {
  const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i.exec(dataUrl);
  if (!match) return "";
  const mediaType = (match[1] === "image/jpg" ? "image/jpeg" : match[1]) as
    | "image/png"
    | "image/jpeg"
    | "image/webp";
  const data = match[2] ?? "";
  // Garde-fou de taille, aligné sur la limite de corps des Server Actions (4 Mo) :
  // au-delà, la requête n'aurait de toute façon pas pu arriver jusqu'ici.
  if (data.length === 0 || data.length > 4_000_000) return "";

  try {
    const client = createClient();
    const response = await client.chat.completions.create(
      {
        model: env.groqVisionModel(),
        max_tokens: 120,
        messages: [
          {
            role: "user",
            content: [
              { type: "image_url", image_url: { url: `data:${mediaType};base64,${data}` } },
              {
                type: "text",
                text:
                  "Décris en 10 mots maximum, en français, l'apparence physique générale " +
                  "de l'enfant sur cette photo (couleur de cheveux, coupe, couleur des yeux, " +
                  "lunettes éventuelles, teint). N'identifie jamais la personne, ne donne pas " +
                  "de nom, reste factuel et neutre. Réponds uniquement par la description.",
              },
            ],
          },
        ],
      },
      { timeout: 25_000 },
    );
    const texte = (response.choices[0]?.message?.content ?? "").trim();
    return texte.slice(0, 160);
  } catch {
    return "";
  }
}
