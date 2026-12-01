/**
 * Contrôle qualité des illustrations, comme un directeur artistique :
 * chaque page (et la couverture) est comparée aux fiches des personnages par
 * un modèle de vision, qui fait l'inventaire de ce qu'il voit (personnages,
 * espèces, tailles, nombre de peluches…) ; le code applique les règles
 * (jugerInventaire). Une page fautive est redessinée (2 essais) avec les
 * corrections précises, puis en scène simplifiée en dernier recours.
 *
 * Tout est borné dans le temps et « best-effort » : en cas de souci, le livre
 * garde ses illustrations d'origine.
 */

import "server-only";
import { env } from "./env";
import { PRIX_ESTIMES, noterDepense } from "./budget";
import { estCarre, grillePour } from "./bibleVisuelle";
import { mapLimit } from "./parallele";
import { fetchAsDataUrl } from "./imageFetch";
import { generateIllustration } from "./illustration";
import type { Story } from "./storySchema";
import type { StoryRequest } from "./storyPrompt";
import { falFetch } from "./jetonsFal";
import { avecFiches } from "./ficheHistoire";

type Ref = { base64: string; mime: string };

const SYSTEME =
  "You are the strict art director of a children's picture book. You compare a page illustration with the " +
  "character reference sheets and report only clear, visible errors. Answer ONLY with JSON.";

function modele(): string {
  // Gemini Flash : ~0,05 centime par contrôle (15× moins cher que Sonnet) ;
  // il a repéré les mêmes erreurs sur notre jeu de test.
  // Claude Sonnet : Gemini Flash validait des images fautives (test du 11 nov.).
  // Claude Sonnet 5.5 (avec réflexion) : a vu le doudou devenu chien que Sonnet 4.5 laissait passer (16 nov.).
  return process.env.QA_VISION_MODEL || "anthropic/claude-sonnet-5.5";
}

export function controleActif(): boolean {
  return Boolean(env.falApiKey()) && process.env.QA_ILLUSTRATIONS !== "off";
}

function enRef(dataUrl: string | null): Ref | null {
  const m = dataUrl ? /^data:([^;]+);base64,(.+)$/.exec(dataUrl) : null;
  return m ? { mime: m[1] as string, base64: m[2] as string } : null;
}

const petit = { maxPx: 768, quality: 80 };

/** Ce que la relectrice dit VOIR (inventaire), le code décide ensuite. */
interface Inventaire {
  hero?: {
    count?: number;
    pose?: string;
    hair_reference?: string;
    hair_seen?: string;
    hair_same_color_as_reference?: boolean;
    face_and_outfit_match_reference?: boolean;
    /** Le VISAGE seul comparé à la référence : même enfant (forme, yeux, nez, bouche, âge) ? */
    same_child_face?: string;
    hair_texture_reference?: string;
    hair_texture_seen?: string;
    skin_reference?: string;
    skin_seen?: string;
  };
  characters?: {
    name?: string;
    count?: number;
    /** Nombre d'individus vus pour ce personnage (un groupe « trois cochons » = 3). */
    individuals?: number;
    species_seen?: string;
    same_design_as_reference?: boolean;
    size?: string;
    top_reaches?: string;
    animal_ears_or_animal_head?: boolean;
  }[];
  page_hair?: string;
  heights?: { who?: string; fraction?: number }[];
  plush_toys?: { animal?: string; color?: string }[];
  plush_toys_count?: number;
  other_humans?: { adult_or_child?: string; dressed_like_hero?: boolean }[];
  parent_is_adult?: boolean | null;
  explicit_rule_violations?: string[];
  /** Défauts de dessin graves, visibles au premier regard (membre en trop, visage fondu, corps fusionnés). */
  anatomy_defects?: string[];
  /** Yeux du héros et des personnages qui ne vont pas (louchent, tailles différentes, regard fixe et exorbité). */
  eye_problems?: string[];
  /** Vus EN PREMIER, à l'aveugle : le texte écrit dans l'image (mot pour mot) et le nombre d'enfants comptés un par un. */
  text_seen?: string[];
  children_seen?: number;
  /** Chaque nombre écrit dans la scène (« three piglets », « two owls ») et ce qui est réellement compté sur l'image. */
  scene_counts?: { what?: string; stated?: number; seen?: number }[];
  contradictions_with_scene?: string[];
  unexpected_characters?: string[];
  letters_or_text?: boolean;
  blank_unpainted_area?: boolean;
  style_consistent?: boolean;
  frightening?: boolean;
}

export const estPeluche = (d: string) => /plush|cuddly toy|never alive|soft toy/i.test(d);
export { nombreAttendu } from "./ficheHistoire";
import { nombreAttendu } from "./ficheHistoire";
const estMinuscule = (d: string) => /\btiny\b|toy-figurine|figurine|teacup|egg cup|25 cm/i.test(d);
const estHumain = (d: string) => /^(human|tiny elf|elf)\b|\bboy\b|\bgirl\b|\belf\b/i.test(d.trim()) && !estPeluche(d);
/** Espèce attendue d'une peluche (« rabbit », « bear »…), lue dans sa fiche. */
export function especeAttendue(d: string): string | null {
  const m = /\b(rabbit|bunny|bear|teddy|dog|puppy|cat|kitten|fox|elephant|giraffe|lion|tiger|monkey|unicorn|dinosaur|dragon|owl|penguin|panda|koala|mouse|sheep|lamb|cow|horse|pony|duck|frog|turtle|pig|deer|raccoon|hedgehog|squirrel|wolf|seal|whale|dolphin|octopus|bird|chick)\b/i.exec(d);
  if (!m) return null;
  const e = m[1]!.toLowerCase();
  return e === "bunny" ? "rabbit" : e === "teddy" ? "bear" : e === "puppy" ? "dog" : e === "kitten" ? "cat" : e === "lamb" ? "sheep" : e;
}
export const memeEspece = (attendue: string, vue: string) => {
  const v = vue.toLowerCase();
  const synonymes: Record<string, string[]> = { rabbit: ["rabbit", "bunny", "hare"], bear: ["bear", "teddy"], dog: ["dog", "puppy"], cat: ["cat", "kitten"], sheep: ["sheep", "lamb"] };
  return (synonymes[attendue] ?? [attendue]).some((x) => v.includes(x));
};

/**
 * Le verdict d'un contrôle : ok, ou la correction à apporter.
 *
 * Avec la grille (styles de la bible visuelle) : la relectrice ne juge pas,
 * elle fait l'INVENTAIRE de ce qu'elle voit (combien de peluches, quelle
 * espèce, quelle taille, oreilles d'animal…) et le code applique les règles.
 * Une IA répond bien mieux à « combien de peluches ? » qu'à « l'image est-elle
 * conforme ? » (jeu d'épreuve : 13/20 avec les questions générales).
 */
export async function verifier(
  heros: { nom: string; description: string; image: Ref },
  cast: { nom: string; description: string; image: Ref }[],
  page: Ref,
  scene: string,
  grille: string[] | null = null,
  /** Modèle de vision imposé (essais de comparaison) ; sinon celui de la configuration. */
  modeleImpose?: string,
): Promise<{ ok: boolean; fix: string; nonVerifiee?: boolean }> {
  const lignes = [`Image 1 is the reference sheet of the hero ${heros.nom} (${heros.description}).`];
  cast.forEach((c, k) => lignes.push(`Image ${k + 2} is the reference sheet of ${c.nom} (${c.description}).`));
  if (grille) {
    const style = grille.find((l) => l.startsWith("The rendering")) ?? "";
    lignes.push(
      `The LAST image is the book page to check. Scene requested: ${scene}`,
      "Do NOT judge whether the picture is good. Only REPORT precisely what you SEE, as JSON, in this order:",
      '- "text_seen": FIRST of all, read the page: every letter, word or number written ANYWHERE in the picture (sky, sign, clothes, a label, a name over a character), quoted exactly; [] if there is none. Ignore only illegible marks inside an open book.',
      '- "children_seen": also FIRST, before looking at any reference sheet: point at each child (a young human, any age under 12) visible in the page and COUNT them one by one, even if two look identical (a copy of the same child counts twice, also in a split or collage picture).',
      `- "page_hair": then, before looking at any reference sheet, the hair color of ${heros.nom} on the PAGE, one word among: blond, light brown, chestnut, dark brown, black, red, grey (look at the lit parts of the hair, not the shadows).`,
      `- "heights": also BEFORE the reference sheets, for every character other than ${heros.nom} that is clearly smaller than him, its height as a fraction of ${heros.nom}'s height if both stood on the same ground (e.g. 0.25 = a quarter of his height; ignore what it stands on): [{"who": "short description", "fraction": 0.25}].`,
      '- "plush_toys": also before looking at the reference sheets, list EVERY plush / cuddly toy visible in the page, with the animal it ACTUALLY looks like (judge by its ears, muzzle, tail and shape: a dog has a long muzzle and floppy ears, a bear has small round ears and a short muzzle, a cat has pointed ears and whiskers, a rabbit has long ears) and its color. Do not assume what it should be.',
      `- "other_humans": every person in the page other than ${heros.nom} and other than the tiny characters listed below, with "adult_or_child" (judge by size and body proportions) and "dressed_like_hero" (true if wearing the same pyjamas or outfit as ${heros.nom}). [] if none.`,
      `- "hero": how many times ${heros.nom} appears ("count"); his pose ("pose": "standing", "crouching", "kneeling" or "sitting"); the hair color on the REFERENCE sheet ("hair_reference") and on the PAGE ("hair_seen"), each one word among: blond, light brown, chestnut, dark brown, black, red, grey (look at the lit parts of the hair, not the shadows); the hair texture on the REFERENCE sheet ("hair_texture_reference") and on the PAGE ("hair_texture_seen"), each one word among: straight, wavy, curly, coily; the skin tone on the REFERENCE sheet ("skin_reference") and on the PAGE ("skin_seen"), each among: very light, light, medium, tan, brown, dark (judge the lit skin, not the colored light of the scene); whether face and outfit match the reference ("face_and_outfit_match_reference"); and, looking ONLY at the FACE, compared with the reference sheet: face shape, eyes (size, shape, spacing), nose, mouth, eyebrows, freckles and apparent age ("same_child_face": "same", "slightly different" or "different child"; a parent would say "that is not my child" = "different child").`,
      `- "characters": for EACH of these characters: ${cast.length ? cast.map((c) => c.nom).join(", ") : "(none)"}: "name", "count" (how many times it appears, 0 if absent), "individuals" (COUNT ONE BY ONE how many individual creatures of this kind you see, e.g. 4 if four piglets are visible), "species_seen" (what it looks like: rabbit, bear, dog, boy, elf…), "same_design_as_reference" (same species, colors and look as its reference sheet), "top_reaches" (where the top of its head or hat reaches on ${heros.nom}'s body as drawn: "below knee", "knee to chest" or "chest or higher"; judge its OWN body height, ignoring what it stands on: imagine it standing on the same ground as ${heros.nom}), "animal_ears_or_animal_head" (true if it has animal ears or an animal head).`,
      '- "explicit_rule_violations": ONLY the rules the scene states explicitly with "never", "no", "not", "only" or "exactly" (e.g. "never a paved path", "Poucet is the only small character") that the picture clearly breaks, quoting the rule; [] if none. Do NOT list differences of pose, action, props or details. Descriptions of characters (in parentheses or after a name, e.g. "never alive") are not rules: a plush toy sitting, propped up or held is NOT alive. A picture INSIDE the picture (an open book, a drawing, a painting) is never checked against the scene rules.',
      '- "unexpected_characters": people or creatures that are neither listed above nor mentioned in the scene; [] if none.',
      '- "anatomy_defects": ONLY gross drawing accidents that a parent would notice at first glance: an extra or missing arm or leg, two heads, a melted or badly distorted face, eyes at clearly different heights, a body fused with another character or with an object. Name the character and the defect. Do NOT count fingers, do NOT report stylized cartoon proportions (big head, big eyes, small hands). [] if none; when in doubt, [].',
      '- "scene_counts": for EVERY number written in the scene or in the character descriptions for characters, animals or important objects (e.g. "three piglets", "two owls", "three bowls", "five pebbles"), COUNT ONE BY ONE what you actually see in the page: [{"what": "piglets", "stated": 3, "seen": 4}]. Write numbers as digits. Ignore vague amounts ("a few", "some", "many"). [] if the scene states no number.',
      `- "eye_problems": look closely at the EYES of ${heros.nom} and of every character: report when the two eyes of one face do not match each other (looking in different directions, crossed, different sizes or shapes, at different heights), or when they look bulging, staring or wide-open in a vacant or startled way that the scene does not ask for. Big round cartoon eyes are fine when both eyes match and the look is natural. Name the character. [] if none.`,
      '- "letters_or_text", "blank_unpainted_area" (a white or empty unpainted part), "frightening": true or false.',
      `- "style_consistent": ${style || "the whole picture keeps one consistent rendering style"} (true or false).`,
      "Ignore small props (a pencil, a lamp, a cup), small patterns on clothes, and everything shown inside an open book or a picture on the wall.",
      'JSON only, exactly these keys: {"text_seen": [], "children_seen": 0, "page_hair": "", "heights": [], "plush_toys": [{"animal": "", "color": ""}], "other_humans": [], "hero": {...}, "characters": [...], "explicit_rule_violations": [], "unexpected_characters": [], "anatomy_defects": [], "eye_problems": [], "scene_counts": [], "letters_or_text": false, "blank_unpainted_area": false, "style_consistent": true, "frightening": false}',
    );
  } else lignes.push(
    `The LAST image is the page illustration to check. Scene requested: ${scene}`,
    "Flag ONLY these serious identity errors: (a) the hero is drawn twice or more; (b) a character is clearly NOT " +
      "the same design as its reference sheet: different species or body type, or clearly different main colors; " +
      "(c) a recurring character is duplicated (two copies), or another character wears the hero's exact outfit. " +
      "Do NOT judge the setting, action, composition, pose, scale, lighting, or small details (a logo, a scarf, an " +
      "accessory). When in doubt, it is ok.",
    'Reply with JSON only: {"ok": true|false, "fix": "if not ok: one short English instruction to correct the drawing, naming the character"}',
  );
  const images = [heros.image, ...cast.map((c) => c.image), page].map((r) => `data:${r.mime};base64,${r.base64}`);
  const modeleChoisi = modeleImpose || modele();
  // Chez fal, ces modèles n'acceptent qu'avec la réflexion activée.
  const reflexion = /claude-(sonnet|opus)-5|gemini-2\.5-pro|gpt-5/i.test(modeleChoisi);
  try {
    const r = await falFetch("https://fal.run/openrouter/router/vision", {
      method: "POST",
      headers: { Authorization: `Key ${env.falApiKey()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: modeleChoisi,
        system_prompt: SYSTEME,
        prompt: lignes.join("\n"),
        image_urls: images,
        // L'inventaire complet tient en ~600 jetons ; 400 coupaient la réponse, qui passait alors sans contrôle.
        // Les modèles récents réfléchissent d'abord (obligatoire chez fal) : place pour la réflexion en plus.
        ...(reflexion ? { reasoning: true, max_tokens: 6000 } : { max_tokens: grille ? 1400 : 400, temperature: 0 }),
      }),
    }, grille ? 90_000 : 40_000);
    const j = (await r.json().catch(() => ({}))) as { output?: string; usage?: { cost?: number } };
    if (r.ok) await noterDepense(j.usage?.cost ?? PRIX_ESTIMES.vision);
    const json = /\{[\s\S]*\}/.exec(j.output ?? "")?.[0];
    if (!r.ok || !json) {
      console.error("[contrôle] vision indisponible :", r.status, JSON.stringify(j).slice(0, 160));
      return { ok: true, fix: "", nonVerifiee: true };
    }
    let v: { ok?: unknown; fix?: unknown } & Inventaire;
    try {
      v = JSON.parse(json);
    } catch {
      console.error("[contrôle] réponse illisible :", (j.output ?? "").slice(0, 160));
      return { ok: true, fix: "", nonVerifiee: true };
    }
    if (grille) {
      if (!v.hero && !Array.isArray(v.characters)) return { ok: true, fix: "", nonVerifiee: true };
      const fautes = jugerInventaire(v, heros, cast, scene);
      return { ok: fautes.length === 0, fix: fautes.join(" ").slice(0, 500) };
    }
    return { ok: v.ok !== false, fix: typeof v.fix === "string" ? v.fix.slice(0, 300) : "" };
  } catch {
    return { ok: true, fix: "", nonVerifiee: true }; // contrôle indisponible : on ne bloque jamais le livre, mais on le compte
  }
}

/**
 * La fiche de l'enfant ressemble-t-elle à sa photo ? Tout le livre est dessiné
 * d'après cette fiche : si elle est fausse (boucles devenues raides, cheveux
 * d'une autre couleur, teint différent), chaque page serait « conforme » à un
 * autre enfant. Inventaire à l'aveugle des deux images, règles dans le code.
 * `null` : la vérification n'a pas pu avoir lieu (jamais comptée comme un oui).
 */
export async function ficheRessemble(photo: Ref, fiche: Ref): Promise<{ ok: boolean; fix: string } | null> {
  const prompt = [
    "Image 1 is a real photo of a child. Image 2 is a drawing of the same child for a picture book. Do NOT judge the drawing. Only REPORT what you see, as JSON.",
    'For EACH image: "hair" (one word among: blond, light brown, chestnut, dark brown, black, red, grey; look at the lit parts, not the shadows), "texture" (straight, wavy, curly or coily), "length" (short, medium = chin to shoulders, long = below the shoulders), "skin" (very light, light, medium, tan, brown or dark; judge the lit skin), "glasses" (true or false).',
    'JSON only: {"photo": {"hair": "", "texture": "", "length": "", "skin": "", "glasses": false}, "drawing": {"hair": "", "texture": "", "length": "", "skin": "", "glasses": false}}',
  ].join("\n");
  try {
    const r = await falFetch(
      "https://fal.run/openrouter/router/vision",
      {
        method: "POST",
        headers: { Authorization: `Key ${env.falApiKey()}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: process.env.QA_RETOUCHE_MODEL || "anthropic/claude-sonnet-4.5", prompt, image_urls: [photo, fiche].map((x) => `data:${x.mime};base64,${x.base64}`), max_tokens: 300, temperature: 0 }),
      },
      40_000,
    );
    const j = (await r.json().catch(() => ({}))) as { output?: string; usage?: { cost?: number } };
    if (r.ok) await noterDepense(j.usage?.cost ?? PRIX_ESTIMES.vision);
    const json = /\{[\s\S]*\}/.exec(j.output ?? "")?.[0];
    if (!r.ok || !json) return null;
    const fautes = ecartsFiche(JSON.parse(json) as { photo?: Traits; drawing?: Traits });
    return { ok: fautes.length === 0, fix: fautes.join("; ") };
  } catch {
    return null;
  }
}

export interface Traits {
  hair?: string;
  texture?: string;
  length?: string;
  skin?: string;
  glasses?: boolean;
}
/** Ce qui sépare la fiche dessinée de la photo (règles du code, testées). */
export function ecartsFiche(v: { photo?: Traits; drawing?: Traits }): string[] {
  const p = v.photo ?? {};
  const d = v.drawing ?? {};
  const f: string[] = [];
  if (cheveuxDifferents(p.hair, d.hair)) f.push(`the hair color must be ${p.hair} like in the photo, not ${d.hair}`);
  if (texturesDifferentes(p.texture, d.texture)) f.push(`the hair must be ${p.texture} like in the photo, not ${d.texture}`);
  const court = (t?: string) => /short/i.test(t ?? "");
  const long = (t?: string) => /long/i.test(t ?? "");
  if ((court(p.length) && long(d.length)) || (long(p.length) && court(d.length))) f.push(`the hair must be ${p.length} like in the photo, not ${d.length}`);
  if (teintsDifferents(p.skin, d.skin)) f.push(`the skin tone must be ${p.skin} like in the photo, not ${d.skin}`);
  if (p.glasses === true && d.glasses === false) f.push("the child wears glasses like in the photo");
  if (p.glasses === false && d.glasses === true) f.push("no glasses: the child wears none in the photo");
  return f;
}

/** Familles de couleurs d'un doudou (les voisins clairs se confondent selon la lumière : blanc, crème, beige). */
const FAMILLES_COULEUR: [string, RegExp][] = [
  ["white", /\b(white|cream|ivory|off-white)\b/],
  ["beige", /\b(beige|tan|sand|light[- ]brown|caramel|honey|golden)\b/],
  ["brown", /\b(brown|chocolate|chestnut)\b/],
  ["grey", /\b(gr[ae]y|silver)\b/],
  ["pink", /\b(pink|rose)\b/],
  ["blue", /\b(blue|navy|turquoise)\b/],
  ["yellow", /\b(yellow)\b/],
  ["green", /\b(green|mint)\b/],
  ["red", /\b(red)\b/],
  ["orange", /\b(orange|ginger)\b/],
  ["purple", /\b(purple|lilac|violet|mauve)\b/],
  ["black", /\b(black)\b/],
];
/** Les familles de couleurs citées dans un texte, dans l'ordre où elles apparaissent. */
function famillesCitees(t: string): string[] {
  const bas = t.toLowerCase();
  return FAMILLES_COULEUR.map(([nom, re]) => ({ nom, pos: bas.search(re) }))
    .filter((x) => x.pos >= 0)
    .sort((x, y) => x.pos - y.pos)
    .map((x) => x.nom);
}
/**
 * Le doudou n'a pas la couleur attendue. La couleur attendue est la PREMIÈRE citée dans sa fiche
 * (« light-brown teddy bear with a cream muzzle and black eyes » : brun clair, pas crème ni noir).
 * Si la couleur vue la contient (« grey and white » pour un lapin gris), tout va bien. Tolérés : les
 * voisins clairs (blanc ↔ beige ↔ brun), que la lumière confond. Sans couleur reconnue : on ne conclut rien.
 */
export function couleursDifferentes(attendue?: string, vue?: string): boolean {
  const a = famillesCitees(attendue ?? "")[0];
  const vues = famillesCitees(vue ?? "");
  if (!a || !vues.length || vues.includes(a)) return false;
  const clairs = ["white", "beige", "brown"];
  const v = vues[0]!;
  if (clairs.includes(a) && clairs.includes(v)) return Math.abs(clairs.indexOf(a) - clairs.indexOf(v)) >= 2;
  return true;
}

/** Deux crans d'écart sur une échelle ordonnée = ce n'est plus le même enfant (un cran : l'éclairage de la scène). */
function ecart(echelle: string[], ref?: string, vu?: string): boolean {
  const r = (ref ?? "").toLowerCase().trim();
  const v = (vu ?? "").toLowerCase().trim();
  const i = echelle.indexOf(r);
  const j = echelle.indexOf(v);
  return i >= 0 && j >= 0 && Math.abs(i - j) >= 2;
}
/** Cheveux raides devenus bouclés (ou l'inverse) : l'enfant n'est plus reconnaissable. */
export function texturesDifferentes(ref?: string, vu?: string): boolean {
  return ecart(["straight", "wavy", "curly", "coily"], ref, vu);
}
/** Teint nettement différent de celui de l'enfant (deux crans : la lumière d'une scène ne suffit pas à l'expliquer). */
export function teintsDifferents(ref?: string, vu?: string): boolean {
  return ecart(["very light", "light", "medium", "tan", "brown", "dark"], ref, vu);
}

/** Échelle des couleurs de cheveux : deux crans d'écart (blond → châtain) ou roux d'un côté seulement = différent. */
const CHEVEUX = ["blond", "light brown", "chestnut", "dark brown", "black"];
export function cheveuxDifferents(ref?: string, vu?: string): boolean {
  const r = (ref ?? "").toLowerCase().trim();
  const v = (vu ?? "").toLowerCase().trim();
  if (!r || !v) return false;
  if (r.includes("red") !== v.includes("red")) return true;
  const i = CHEVEUX.findIndex((c) => r === c || r.includes(c));
  const j = CHEVEUX.findIndex((c) => v === c || v.includes(c));
  return i >= 0 && j >= 0 && Math.abs(i - j) >= 2;
}

/** Petit personnage trop grand, selon la pose du héros (accroupi : jusqu'à la poitrine). */
function tropGrand(x: { size?: string; top_reaches?: string }, pose?: string): boolean {
  const t = (x.top_reaches ?? "").toLowerCase();
  if (!t) return Boolean(x.size && x.size !== "tiny");
  if (t.includes("chest or higher")) return true;
  const debout = !pose || /stand/i.test(pose);
  return debout && t.includes("knee to chest");
}

/** Les règles, appliquées par le code à l'inventaire (chaque faute devient une correction précise). */
export function jugerInventaire(
  v: Inventaire,
  heros: { nom: string },
  cast: { nom: string; description: string }[],
  scene = "",
): string[] {
  const f: string[] = [];
  const h = v.hero ?? {};
  // Compté à l'aveugle avant les fiches : un enfant de plus que prévu, c'est le héros en double (ou un intrus).
  const enfantsPrevus = 1 + cast.filter((c) => /\b(boy|girl|child|kid)\b/i.test(c.description) && !estPeluche(c.description) && !/\b(adult|man|woman|mother|father)\b/i.test(c.description)).length;
  const enfantsVus = typeof v.children_seen === "number" ? v.children_seen : 0;
  if ((h.count ?? 1) > 1 || enfantsVus > enfantsPrevus) f.push(`Draw ${heros.nom} only ONCE (children seen: ${Math.max(enfantsVus, h.count ?? 1)}, expected: ${enfantsPrevus}).`);
  // Le héros est sur chaque image (cadrerScenes l'impose) : absent, la page n'est pas la bonne.
  if (h.count === 0) f.push(`${heros.nom} is missing: draw ${heros.nom}, clearly visible, exactly as on the reference sheet.`);
  if ((h.count ?? 1) >= 1) {
    const vue = v.page_hair || h.hair_seen;
    if (h.hair_same_color_as_reference === false || cheveuxDifferents(h.hair_reference, h.hair_seen) || cheveuxDifferents(h.hair_reference, vue)) {
      f.push(`${heros.nom}'s hair color must be exactly as on the reference (${h.hair_reference ?? "reference"}), not ${vue ?? "different"}.`);
    }
    if (h.face_and_outfit_match_reference === false) f.push(`${heros.nom}'s face and outfit must match the reference sheet.`);
    if (/different/i.test(h.same_child_face ?? "") && !/slightly/i.test(h.same_child_face ?? "")) {
      f.push(`${heros.nom}'s FACE must be exactly the face of the reference sheet: the same child, same face shape, eyes, nose, mouth and age.`);
    }
    if (texturesDifferentes(h.hair_texture_reference, h.hair_texture_seen)) {
      f.push(`${heros.nom}'s hair must be ${h.hair_texture_reference} exactly as on the reference, not ${h.hair_texture_seen}.`);
    }
    if (teintsDifferents(h.skin_reference, h.skin_seen)) {
      f.push(`${heros.nom}'s skin tone must be ${h.skin_reference} exactly as on the reference, not ${h.skin_seen}.`);
    }
  }
  // Peluches : l'inventaire « à l'aveugle » (fait avant de regarder les fiches) fait foi pour l'espèce.
  const peluches = cast.filter((c) => estPeluche(c.description));
  const vuesPeluches = (v.plush_toys ?? []).filter((x) => (x.animal ?? "").trim());
  const nbPeluches = vuesPeluches.length || v.plush_toys_count || 0;
  if (nbPeluches > Math.max(1, peluches.length)) f.push(`Only ONE plush toy in the picture (seen: ${nbPeluches}).`);
  for (const c of peluches) {
    const attendue = especeAttendue(c.description);
    const fausse = attendue ? vuesPeluches.find((x) => !memeEspece(attendue, x.animal ?? "")) : undefined;
    if (attendue && fausse && !vuesPeluches.some((x) => memeEspece(attendue, x.animal ?? ""))) {
      f.push(`The plush toy ${c.nom} must be the plush ${attendue} of its reference sheet, not a ${fausse.animal}.`);
    }
    // La couleur aussi : un lapin gris devenu brun n'est plus SON doudou.
    const bonne = attendue ? vuesPeluches.find((x) => memeEspece(attendue, x.animal ?? "")) : vuesPeluches[0];
    if (bonne && couleursDifferentes(c.description, bonne.color)) {
      f.push(`The plush toy ${c.nom} must keep the colour of its reference sheet, not ${bonne.color}.`);
    }
  }
  // Chaque nombre écrit dans la scène est compté sur l'image : trois cochons, c'est trois, pas quatre.
  for (const c of v.scene_counts ?? []) {
    if (typeof c?.stated === "number" && typeof c.seen === "number" && c.stated > 0 && c.stated <= 12 && c.seen !== c.stated && !f.some((m) => m.startsWith("Exactly"))) {
      f.push(`Exactly ${c.stated} ${c.what ?? "of them"} as the scene says (seen: ${c.seen}): draw exactly ${c.stated}, no more, no less.`);
    }
  }
  for (const d of (v.eye_problems ?? []).slice(0, 2)) if (d?.trim()) f.push(`Fix the eyes: ${d.trim()}. Both eyes of each face match (same size, same direction, natural look).`);
  const vus = v.characters ?? [];
  // Hauteurs mesurées à l'aveugle (fraction de la taille du héros) : un « minuscule » dépasse rarement 0,3.
  const petits = (v.heights ?? []).map((x) => x.fraction).filter((n): n is number => typeof n === "number" && n > 0 && n < 1.5);
  for (const c of cast) {
    const x = vus.find((y) => (y.name ?? "").toLowerCase() === c.nom.toLowerCase());
    const peluche = estPeluche(c.description);
    if (!x || (x.count ?? 0) === 0) {
      f.push(`${c.nom} is missing: draw ${c.nom} exactly as on the reference sheet.`);
      continue;
    }
    // Un groupe (« trois cochons ») : le bon nombre d'individus, compté un par un ; sinon un seul exemplaire.
    const attendus = nombreAttendu(c.description);
    if (attendus > 1) {
      const vusN = x.individuals ?? x.count;
      if (vusN !== undefined && vusN !== attendus) f.push(`Exactly ${attendus} ${c.nom} (seen: ${vusN}): draw exactly ${attendus}, no more, no less.`);
    } else if ((x.count ?? 1) > 1 || (x.individuals ?? 1) > 1) f.push(`${c.nom} appears ${Math.max(x.count ?? 1, x.individuals ?? 1)} times: draw ${c.nom} only ONCE.`);
    const attendue = peluche ? especeAttendue(c.description) : null;
    const vue = x.species_seen ?? "";
    if (attendue && vue && !memeEspece(attendue, vue) && !f.some((m) => m.includes(`plush toy ${c.nom}`))) {
      f.push(`The plush toy ${c.nom} must be the plush ${attendue} of its reference sheet, not a ${vue}.`);
    } else if (!peluche && !estHumain(c.description) && x.same_design_as_reference === false) {
      // Les humains et lutins : la relectrice les dit « différents » pour un détail ; on juge leur taille et leurs oreilles.
      f.push(`${c.nom} must look exactly like its reference sheet (seen: ${vue || "a different design"}).`);
    }
    if (estMinuscule(c.description) && (tropGrand(x, h.pose) || (petits.length > 0 && petits.every((p) => p > 0.35)))) {
      f.push(`${c.nom} must be TINY: the top of the head or hat below ${heros.nom}'s knee (size seen: ${x.top_reaches ?? x.size}).`);
    }
    if (estHumain(c.description) && x.animal_ears_or_animal_head === true && !/\belf\b/i.test(c.description)) {
      f.push(`${c.nom} is a human: no animal ears, no animal head.`);
    }
  }
  // Le parent : un adulte, jamais habillé comme l'enfant.
  const parentDemande = /\b(papa|maman|mamie|papi|parent|father|mother|dad|mum|mom|grand(?:ma|pa|mother|father))\b/i.test(scene);
  const autres = v.other_humans ?? [];
  if (v.parent_is_adult === false || (parentDemande && autres.some((x) => /child|kid|boy|girl/i.test(x.adult_or_child ?? "") || x.dressed_like_hero === true))) {
    f.push("The parent must be an ADULT, clearly bigger than the child and never dressed like the child.");
  }
  for (const c of (v.explicit_rule_violations ?? []).slice(0, 3)) if (c?.trim()) f.push(`Follow the scene: ${c.trim()}.`);
  for (const d of (v.anatomy_defects ?? []).slice(0, 2)) if (d?.trim()) f.push(`Fix the drawing accident: ${d.trim()}. Every character has a normal, complete body and a clean face.`);
  const inattendus = (v.unexpected_characters ?? []).filter((x) => x?.trim());
  if (inattendus.length) f.push(`Remove the characters that are not in the scene: ${inattendus.slice(0, 3).join(", ")}.`);
  const texte = (v.text_seen ?? []).filter((x) => typeof x === "string" && x.trim());
  if (v.letters_or_text === true || texte.length) f.push(`No letters or text anywhere${texte.length ? ` (seen: ${texte.slice(0, 3).join(", ")})` : ""}.`);
  if (v.blank_unpainted_area === true) f.push("The picture has a blank, white, unpainted area: paint the whole scene to every edge.");
  if (v.style_consistent === false) f.push("Keep exactly the book's rendering style over the whole picture.");
  if (v.frightening === true) f.push("Nothing frightening.");
  return f;
}

/**
 * Zone vide (contrôle par le code, sans IA) : un bloc d'image presque blanc et
 * uniforme, d'au moins 4 cases de 1/8 d'image qui se touchent (rectangle non
 * peint). La relectrice IA ne le voyait pas.
 */
export async function zoneVide(img: Ref): Promise<boolean> {
  try {
    const { default: sharp } = await import("sharp");
    const N = 64;
    const { data } = await sharp(Buffer.from(img.base64, "base64")).resize(N, N, { fit: "fill" }).greyscale().raw().toBuffer({ resolveWithObject: true });
    const B = 8;
    const t = N / B;
    const vide: boolean[] = [];
    for (let by = 0; by < B; by++)
      for (let bx = 0; bx < B; bx++) {
        const v: number[] = [];
        for (let y = by * t; y < (by + 1) * t; y++) for (let x = bx * t; x < (bx + 1) * t; x++) v.push(data[y * N + x] ?? 0);
        const m = v.reduce((a, b) => a + b, 0) / v.length;
        const ec = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
        vide.push(m > 238 && ec < 4);
      }
    // Plus grand groupe de cases vides voisines.
    const vu = new Set<number>();
    let max = 0;
    for (let k = 0; k < vide.length; k++) {
      if (!vide[k] || vu.has(k)) continue;
      let n = 0;
      const pile = [k];
      vu.add(k);
      while (pile.length) {
        const c = pile.pop()!;
        n++;
        const [cx, cy] = [c % B, Math.floor(c / B)];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const [nx, ny] = [cx + dx, cy + dy];
          const nk = ny * B + nx;
          if (nx >= 0 && ny >= 0 && nx < B && ny < B && vide[nk] && !vu.has(nk)) {
            vu.add(nk);
            pile.push(nk);
          }
        }
      }
      max = Math.max(max, n);
    }
    return max >= 4;
  } catch {
    return false;
  }
}

/** Attend une promesse au plus jusqu'à `limite` (horodatage) ; sinon null. */
function avant<T>(limite: number, p: Promise<T>): Promise<T | null> {
  const reste = limite - Date.now();
  if (reste <= 0) return Promise.resolve(null);
  return Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), reste))]);
}

/**
 * Contrôle toutes les illustrations et redessine les fautives. `limite` :
 * horodatage au-delà duquel on n'attend plus rien (le livre doit être prêt).
 */
export async function controlerIllustrations(
  story: Story,
  req: StoryRequest,
  limite: number,
): Promise<{ story: Story; bilan: string }> {
  // Livre fait à partir des planches validées : seules les retouches sont vérifiées (cheveux, doudou).
  if (story.planches?.retouchees?.length) {
    const { controlerRetouches } = await import("./planches");
    // Le portrait validé par le parent : une page refaite garde son vrai visage.
    const { lireHerosParId, refHeros } = await import("./heros");
    const h = req.herosId ? await lireHerosParId(req.herosId).catch(() => null) : null;
    const visage = h ? await refHeros(h).catch(() => null) : null;
    return controlerRetouches(story, limite, visage, req.photo ?? null);
  }
  const heroImg = enRef(await fetchAsDataUrl(story.fiches?.heros, petit));
  if (!heroImg) return { story, bilan: "contrôle impossible (pas de fiche du héros)" };

  const castVisuel = new Map((story.cast ?? []).map((c) => [c.nom.toLowerCase(), c.visuel]));
  const fiches = new Map<string, Ref>();
  for (const [nom, url] of Object.entries(story.fiches?.cast ?? {})) {
    const r = enRef(await fetchAsDataUrl(url, petit));
    if (r) fiches.set(nom, r);
  }
  const tenue = (story.personnages ?? "").split(/\.\s|;|\n/)[0]?.slice(0, 220) || "the hero";
  const heros = { nom: req.childFirstName, description: tenue, image: heroImg };

  /** Personnages secondaires attendus sur une page (déclarés, sinon nommés dans la scène). */
  const presentsSur = (p: { presents?: string[]; scene_illustration: string } | null) => {
    const noms = [...fiches.keys()].filter((nom) =>
      p === null
        ? true
        : p.presents
          ? p.presents.some((x) => x.toLowerCase() === nom.toLowerCase())
          : p.scene_illustration.toLowerCase().includes(nom.toLowerCase()),
    );
    return noms.slice(0, 3).map((nom) => ({ nom, description: castVisuel.get(nom.toLowerCase()) ?? nom, image: fiches.get(nom)! }));
  };

  // Cibles : la couverture (-1) puis chaque page illustrée.
  const cibles: { i: number; url: string; scene: string; cast: ReturnType<typeof presentsSur> }[] = [];
  if (story.couvertureUrl) cibles.push({ i: -1, url: story.couvertureUrl, scene: `Book cover of "${story.titre}"`, cast: presentsSur(null) });
  story.pages.forEach((p, i) => {
    if (p.imageUrl) cibles.push({ i, url: p.imageUrl, scene: p.scene_illustration, cast: presentsSur(p) });
  });

  // Styles de la bible visuelle : leur grille, deux nouvelles tentatives, puis une scène simplifiée.
  const grille = estCarre(story.style) ? grillePour(story.style) : null;
  const controler = async (url: string, scene: string, cast: ReturnType<typeof presentsSur>) => {
    const img = enRef(await fetchAsDataUrl(url, petit));
    // Image illisible : jamais comptée « conforme » (la porte de qualité retient une image non vérifiée).
    if (!img) return { ok: true, fix: "", nonVerifiee: true };
    if (grille && (await zoneVide(img))) {
      return { ok: false, fix: "The picture has a blank, unpainted white area: paint the whole scene to every edge, no empty rectangle." };
    }
    const v = await verifier(heros, cast, img, scene, grille);
    // Relecture impossible (délai, panne passagère) : un second essai avant de la compter « non vérifiée ».
    if (!("nonVerifiee" in v && v.nonVerifiee)) return v;
    await new Promise((r) => setTimeout(r, 3000)); // fal saturé (10 requêtes simultanées) : on laisse passer la vague
    return verifier(heros, cast, img, scene, grille);
  };

  const verdicts = await avant(
    limite,
    // Au plus 4 relectures à la fois (fal : 10 requêtes simultanées par compte, tous livres confondus).
    mapLimit(cibles, 4, async (c) => ({ ...c, v: await controler(c.url, c.scene, c.cast) })),
  );
  if (!verdicts) return { story, bilan: "contrôle interrompu (temps)" };
  const fautives = verdicts.filter((c) => !c.v.ok);
  // Images que la relectrice n'a pas pu lire (panne, délai) : comptées, jamais confondues avec des images conformes.
  const nonVerifiees = verdicts.filter((c) => "nonVerifiee" in c.v && c.v.nonVerifiee).length;
  if (fautives.length === 0) {
    return {
      story: { ...story, controleImages: { verifiees: cibles.length - nonVerifiees, refaites: 0, nonVerifiees } },
      bilan: `contrôle : ${cibles.length - nonVerifiees} images conformes${nonVerifiees ? `, ${nonVerifiees} non vérifiées` : ""}`,
    };
  }

  // Redessin des fautives, en parallèle, 2 essais chacune.
  const commun = {
    style: story.style ?? req.style ?? "feerique",
    heroName: req.childFirstName,
    appearance: req.appearance,
    premium: req.premium,
    recurringCharacters: story.personnages,
    anchorImage: heroImg,
    // Une page redessinée garde le vrai visage : la photo du parent, tant qu'elle est de passage.
    referenceImage: req.photo,
  };
  const graine = Date.now() % 1_000_000;
  /** Dernier recours : la même scène, avec moins de personnages et un décor simple. */
  const sceneSimplifiee = (c: (typeof fautives)[number]) => {
    // Les personnages de la scène restent (sans eux, l'image ne raconte plus l'histoire) : seuls le décor et
    // l'action se simplifient. Un groupe garde son nombre exact.
    const gardes = [req.childFirstName, ...c.cast.map((x) => (nombreAttendu(x.description) > 1 ? `${x.nom} (exactly ${nombreAttendu(x.description)})` : x.nom))].join(", ");
    const base =
      c.i === -1
        ? `Book cover illustration for the story "${story.titre}": ${req.childFirstName} with the main characters of the story, side by side, in a calm emblematic pose`
        : `SIMPLIFIED version of this scene: ${c.scene}`;
    return {
      cast: c.cast,
      scene: `${base}. Keep exactly these characters, no one else: ${gardes}. Simple pose, one clear action, every character fully visible and well separated (no overlap), simple soft background with at most two elements of the setting. ${req.childFirstName} appears only ONCE, clearly visible, matching the reference exactly.`,
    };
  };
  // Jusqu'à 2 nouveaux dessins avec la correction demandée, puis la scène
  // simplifiée. Le livre part toujours : aucune relecture humaine.
  const corrigees = await mapLimit(fautives, 3, async (c, k) => {
    let fix = c.v.fix;
    for (let essai = 0; essai < 2; essai++) {
      const scene =
        (c.i === -1
          ? `Book cover illustration for the story "${story.titre}": ${req.childFirstName} in an emblematic moment, NOT a plain portrait`
          : c.scene) +
        `. IMPORTANT CORRECTION: ${fix}. ${req.childFirstName} appears only ONCE; every other character looks exactly like its reference sheet.`;
      const r = await avant(
        limite,
        generateIllustration({ ...commun, scene, ...avecFiches(story, c.cast.map((x) => ({ name: x.nom, ...x.image }))), seed: graine + 50 * k + essai }),
      );
      if (!r?.imageUrl) break;
      const v = await avant(limite, controler(r.imageUrl, c.scene, c.cast));
      if (v === null) return null;
      // Une reprise que la relectrice n'a pas pu relire n'est pas « corrigée » : elle reste douteuse.
      if (v.ok) return { i: c.i, url: r.imageUrl, simplifiee: false, douteuse: Boolean("nonVerifiee" in v && v.nonVerifiee) };
      fix = v.fix || fix;
    }
    if (!grille) return null;
    const simple = sceneSimplifiee(c);
    const r = await avant(
      limite,
      generateIllustration({ ...commun, scene: simple.scene, ...avecFiches(story, simple.cast.map((x) => ({ name: x.nom, ...x.image }))), seed: graine + 50 * k + 7 }),
    );
    if (!r?.imageUrl) return null;
    const img = enRef(await fetchAsDataUrl(r.imageUrl, petit));
    if (img && (await zoneVide(img))) return null;
    // La scène simplifiée est vérifiée elle aussi : encore fautive, elle sera retenue pour l'atelier.
    const v = await avant(limite, controler(r.imageUrl, simple.scene, simple.cast));
    return { i: c.i, url: r.imageUrl, simplifiee: true, douteuse: !v || !v.ok || Boolean("nonVerifiee" in v && v.nonVerifiee) };
  });

  const remplacees = corrigees.filter((x): x is { i: number; url: string; simplifiee: boolean; douteuse: boolean } => x !== null);
  const parIndex = new Map(remplacees.map((x) => [x.i, x.url]));
  const simplifiees = remplacees.filter((x) => x.simplifiee).length;
  // Restées fautives : aucune correction n'a abouti, ou la dernière (simplifiée) est encore refusée.
  const douteuses = [...fautives.filter((c) => !parIndex.has(c.i)).map((c) => c.i), ...remplacees.filter((x) => x.douteuse).map((x) => x.i)];
  const nouvelle: Story = {
    ...story,
    couvertureUrl: parIndex.get(-1) ?? story.couvertureUrl,
    pages: story.pages.map((p, i) => (parIndex.has(i) ? { ...p, imageUrl: parIndex.get(i)! } : p)),
    // Garde-fou final : un livre dont une image reste fautive n'est JAMAIS envoyé tel quel au parent.
    // Il attend dans l'atelier (file « Illustrations à relire ») ; le parent est prévenu (sous 48 h).
    imagesARevoir: douteuses.length ? douteuses : undefined,
    // Suivi du coût : combien d'images la relectrice a fait refaire ; et celles restées fautives.
    controleImages: { verifiees: cibles.length - nonVerifiees, refaites: fautives.length, nonVerifiees, ...(douteuses.length ? { douteuses } : {}) },
  };
  const detail = fautives.map((c) => `${c.i === -1 ? "couverture" : `p${c.i + 1}`}: ${c.v.fix}`).join(" | ");
  return {
    story: nouvelle,
    bilan: `contrôle : ${fautives.length}/${cibles.length} à reprendre, ${remplacees.length} corrigées dont ${simplifiees} simplifiées — ${detail}`.slice(0, 900),
  };
}
