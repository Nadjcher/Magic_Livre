/**
 * Génération des illustrations, côté serveur.
 *
 * Trois fournisseurs, choisis par la variable IMAGE_PROVIDER :
 *  - "none"         : aucune image (le livre reste en texte).
 *  - "pollinations" : gratuit, sans clé — renvoie une URL d'image stable.
 *  - "gemini"       : via GEMINI_API_KEY (image renvoyée en data URL base64).
 *
 * Le style visuel et la construction du prompt sont centralisés dans
 * style_config.ts. Aucune photo d'enfant n'est envoyée au modèle d'image :
 * seule une description textuelle d'apparence peut être transmise.
 */

import "server-only";
import { blobEnabled, compressImage, putBlob } from "./blobStore";
import { env } from "./env";
import { PRIX_ESTIMES, noterDepense } from "./budget";
import { estCarre } from "./bibleVisuelle";
import { fetchAllWithTimeout } from "./imageFetch";
import { falFetch } from "./jetonsFal";
import {
  buildIllustrationPrompt,
  type IllustrationStyle,
} from "./style_config";

export interface IllustrationRequest {
  style: IllustrationStyle;
  /** Description de la scène (champ scene_illustration), déjà filtrée. */
  scene: string;
  heroName?: string;
  /** Description d'apparence du héros (jamais la photo). */
  appearance?: string;
  /** Graine pour obtenir une image stable d'un rendu à l'autre. */
  seed?: number;
  /** true : dessin au trait noir et blanc pour le cahier de coloriage. */
  coloring?: boolean;
  /**
   * Photo de référence de l'enfant (base64), utilisée UNIQUEMENT au moment de
   * générer l'illustration pour capter sa ressemblance. Jamais stockée.
   */
  referenceImage?: { base64: string; mime: string };
  /** La photo de référence montre ce personnage-là (maman, sœur…), pas le héros : sa fiche lui ressemble. */
  referenceNom?: string;
  /**
   * Image « ancre » du personnage (généralement la couverture déjà générée) :
   * passée en référence pour garder EXACTEMENT le même héros (visage, tenue,
   * style) d'une page à l'autre. C'est la clé de la cohérence du livre.
   */
  anchorImage?: { base64: string; mime: string };
  /** true : utilise le modèle d'image premium (meilleure qualité). */
  premium?: boolean;
  /** Fiche des personnages secondaires récurrents (en anglais). */
  recurringCharacters?: string;
  /**
   * Fiches de référence dessinées des personnages secondaires présents dans la
   * scène : chacun est redessiné EXACTEMENT comme sur sa fiche.
   */
  castRefs?: { name: string; base64: string; mime: string }[];
  /** false : ne pas stocker l'image (fiche de référence interne). */
  stocker?: boolean;
  /** Force le format carré (sinon : carré pour le style de la maison seulement). */
  carre?: boolean;
}

type Ref = { base64: string; mime: string };
type CastRef = Ref & { name: string };

/** Consignes pour les fiches de personnages secondaires (images de référence). */
function consignesCast(cast: CastRef[], premierIndex: number): string[] {
  return cast.map(
    (c, k) =>
      `Reference image ${premierIndex + k} is the character sheet of ${c.name}: draw ${c.name} EXACTLY like this ` +
      "(same species, same shape, colors, outfit and accessories), never as another animal or person; " +
      "take only the character from it, never its background.",
  );
}

export interface IllustrationResult {
  /** URL (http ou data:) de l'image, ou null si désactivé / échec. */
  imageUrl: string | null;
  /** Base64 de l'image générée (pour réutiliser la couverture comme ancre). */
  base64?: string;
  mime?: string;
  /** Raison de l'échec (diagnostic), si aucune image. */
  error?: string;
}

const WIDTH = 1024;
const HEIGHT = 640; // ratio paysage, cohérent avec le PDF A4 paysage

/**
 * Pixel art garanti : le modèle d'image peint souvent au lieu de pixeliser. On
 * réduit l'image à 128 px avec une palette limitée, puis on l'agrandit sans
 * lissage (gros pixels nets). Repli : l'image d'origine.
 */
async function pixeliser(img: Ref): Promise<Ref> {
  try {
    const { default: sharp } = await import("sharp");
    const petit = await sharp(Buffer.from(img.base64, "base64"))
      .resize(128, 128, { fit: "cover", kernel: "nearest" })
      .png({ palette: true, colors: 40, dither: 0.6 })
      .toBuffer();
    const grand = await sharp(petit).resize(1024, 1024, { kernel: "nearest" }).png().toBuffer();
    return { base64: grand.toString("base64"), mime: "image/png" };
  } catch {
    return img;
  }
}

/**
 * Plein cadre garanti : certains styles (BD, papier découpé) ajoutent une
 * bordure claire autour de l'image. Si le pourtour est presque blanc, on recadre
 * sur l'image et on la remet au carré. Une image plein cadre n'est pas touchée.
 */
export async function retirerCadre(img: Ref): Promise<Ref> {
  try {
    const { default: sharp } = await import("sharp");
    const src = Buffer.from(img.base64, "base64");
    const N = 256;
    const { data } = await sharp(src).resize(N, N, { fit: "fill" }).greyscale().raw().toBuffer({ resolveWithObject: true });
    const clair = (x: number, y: number) => (data[y * N + x] ?? 0) > 222;
    // Pourtour (2 px) : faut-il recadrer ?
    let n = 0;
    let c = 0;
    for (let k = 0; k < N; k++)
      for (const [x, y] of [[k, 0], [k, 1], [k, N - 1], [k, N - 2], [0, k], [1, k], [N - 1, k], [N - 2, k]] as const) {
        n++;
        if (clair(x, y)) c++;
      }
    if (c / n < 0.85) return img;
    // Lignes et colonnes encore « cadre » (au moins 85 % de pixels clairs) depuis chaque bord.
    const ligneClaire = (y: number) => Array.from({ length: N }, (_, x) => clair(x, y)).filter(Boolean).length / N > 0.85;
    const colClaire = (x: number) => Array.from({ length: N }, (_, y) => clair(x, y)).filter(Boolean).length / N > 0.85;
    let haut = 0, bas = N - 1, gauche = 0, droite = N - 1;
    while (haut < N / 4 && ligneClaire(haut)) haut++;
    while (bas > (3 * N) / 4 && ligneClaire(bas)) bas--;
    while (gauche < N / 4 && colClaire(gauche)) gauche++;
    while (droite > (3 * N) / 4 && colClaire(droite)) droite--;
    // Un vrai cadre fait le tour de l'image avec une épaisseur comparable sur les quatre côtés.
    // Une scène de neige (ciel laiteux, sol blanc) n'a pas ce profil : on n'y touche pas.
    const bandes = [haut, N - 1 - bas, gauche, N - 1 - droite];
    if (Math.min(...bandes) < 1 || Math.max(...bandes) > 3 * Math.min(...bandes) + 2 || Math.max(...bandes) > N * 0.12) return img;
    const marge = 3; // on rogne un peu plus pour effacer le trait du cadre
    const meta = await sharp(src).metadata();
    const W = meta.width ?? 1024;
    const H = meta.height ?? 1024;
    const l = Math.round(((gauche + marge) / N) * W);
    const t = Math.round(((haut + marge) / N) * H);
    const w = Math.round(((droite - gauche - 2 * marge) / N) * W);
    const h = Math.round(((bas - haut - 2 * marge) / N) * H);
    if (w < W * 0.6 || h < H * 0.6) return img;
    const out = await sharp(src).extract({ left: l, top: t, width: w, height: h }).resize(W, H, { fit: "cover" }).jpeg({ quality: 92 }).toBuffer();
    return { base64: out.toString("base64"), mime: "image/jpeg" };
  } catch {
    return img;
  }
}

/** Génère une illustration selon le fournisseur configuré. */
export async function generateIllustration(
  req: IllustrationRequest,
): Promise<IllustrationResult> {
  const provider = env.imageProvider();
  const prompt = buildIllustrationPrompt(req);
  const seed = req.seed ?? 42;

  try {
    if (provider === "pollinations") {
      return { imageUrl: pollinationsUrl(prompt, seed) };
    }
    if (provider === "gemini") {
      const model = req.premium ? env.geminiImageModelPremium() : env.geminiImageModel();
      // Jusqu'à 3 essais : Gemini renvoie parfois « trop de requêtes » (429)
      // ou une erreur passagère (500/503) quand on dessine plusieurs pages.
      let img: { base64: string; mime: string } | null = null;
      let error = "";
      for (let essai = 0; essai < 3 && !img; essai++) {
        if (essai > 0) await new Promise((r) => setTimeout(r, essai * 4000));
        const r = await geminiImage(prompt, model, req.referenceImage, req.anchorImage, req.castRefs);
        if ("img" in r) img = r.img;
        else {
          error = r.error;
          if (!r.retry) break;
        }
      }
      if (!img) {
        console.error("[image] échec Gemini :", error);
        return { imageUrl: null, error };
      }
      return {
        imageUrl: req.stocker === false ? null : await storeImage(img.base64, img.mime, seed),
        base64: img.base64,
        mime: img.mime,
      };
    }
    if (provider === "fal") {
      let model = req.premium ? env.falImageModelPremium() : env.falImageModel();
      const autre = req.premium ? env.falImageModel() : env.falImageModelPremium();
      let texte = prompt;
      let img: { base64: string; mime: string } | null = null;
      let error = "";
      for (let essai = 0; essai < 3 && !img; essai++) {
        if (essai > 0) await new Promise((r) => setTimeout(r, essai * 3000));
        const r = await falImage(texte, model, req.referenceImage, req.anchorImage, req.castRefs, req.carre ?? estCarre(req.style), req.referenceNom);
        if ("img" in r) img = r.img;
        else {
          error = r.error;
          // Refus du filtre de contenu (souvent un mot comme « pleure ») : on
          // adoucit la scène et on essaie l'autre modèle, plus tolérant.
          if (/content_policy|content checker|flagged/i.test(r.error)) {
            model = autre;
            texte = `${prompt
              .replace(/\b(cry|crying|cries|sob|sobbing|tears?|scared|afraid|fear|sad)\b/gi, "worried")
              .replace(/\b(eat|eats|eating|eaten|devour\w*|swallow\w*|bite|biting|teeth|fangs|claws|growl\w*|monster|scary|danger\w*|attack\w*)\b/gi, "playful")}. Gentle, wholesome, joyful children's picture book scene, everyone smiling and friendly.`;
            continue;
          }
          if (!r.retry) break;
        }
      }
      if (!img) {
        console.error("[image] échec fal :", error);
        return { imageUrl: null, error };
      }
      if (!req.coloring) img = await retirerCadre(img);
      if (req.style === "pixel" && !req.coloring) img = await pixeliser(img);
      return {
        imageUrl: req.stocker === false ? null : await storeImage(img.base64, img.mime, seed),
        base64: img.base64,
        mime: img.mime,
      };
    }
    // "none" ou valeur inconnue : pas d'image.
    return { imageUrl: null };
  } catch (e) {
    // Jamais faire échouer la création d'un livre à cause d'une image.
    return { imageUrl: null, error: String(e).slice(0, 200) };
  }
}

/**
 * Construit une URL d'image Pollinations (gratuit, sans clé). L'image est
 * générée à la volée par le service et mise en cache par (prompt + seed).
 */
function pollinationsUrl(prompt: string, seed: number): string {
  const encoded = encodeURIComponent(prompt);
  return (
    `https://image.pollinations.ai/prompt/${encoded}` +
    `?width=${WIDTH}&height=${HEIGHT}&nologo=true&model=flux&seed=${seed}`
  );
}

/**
 * Stocke l'image. Si un store Vercel Blob est configuré
 * (BLOB_READ_WRITE_TOKEN), renvoie une URL légère ; sinon repli sur une data
 * URL base64 (fonctionne, mais plus lourd en base).
 */
export async function storeImage(base64: string, mime: string, seed: number): Promise<string> {
  // Recompression JPEG : ~6× plus léger, sans perte visible (base, Blob et PDF).
  const c = await compressImage(Buffer.from(base64, "base64"), mime);
  const dataUrl = `data:${c.mime};base64,${c.bytes.toString("base64")}`;
  if (!blobEnabled()) return dataUrl;
  try {
    const ext = c.mime.includes("jpeg") ? "jpg" : c.mime.includes("webp") ? "webp" : "png";
    return await putBlob(`illustrations/${seed}.${ext}`, c.bytes, c.mime);
  } catch {
    return dataUrl;
  }
}

/**
 * Génère une image via l'API Gemini et renvoie le base64 + le type MIME.
 * Renvoie null si aucune clé n'est configurée ou en cas d'échec.
 */
async function geminiImage(
  prompt: string,
  model: string,
  reference?: { base64: string; mime: string },
  anchor?: { base64: string; mime: string },
  cast: CastRef[] = [],
): Promise<{ img: { base64: string; mime: string } } | { error: string; retry: boolean }> {
  const key = env.geminiApiKey();
  if (!key) return { error: "GEMINI_API_KEY absente", retry: false };

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  // On fournit jusqu'à deux références, dans cet ordre :
  //  1) la photo de l'enfant (ressemblance) ;
  //  2) l'image « ancre » = le personnage déjà dessiné (cohérence entre pages).
  const parts: Array<Record<string, unknown>> = [];
  const consignes: string[] = [];

  if (reference) {
    parts.push({ inlineData: { mimeType: reference.mime, data: reference.base64 } });
    consignes.push(
      "IMAGE DE RÉFÉRENCE (image 1) : le personnage de référence, héros du livre. Le personnage " +
        "DOIT lui ressembler de façon évidente — mêmes cheveux (couleur + coiffure), mêmes yeux, " +
        "même teint, même forme de visage, même âge. N'invente pas un enfant générique.",
    );
  }
  if (anchor) {
    parts.push({ inlineData: { mimeType: anchor.mime, data: anchor.base64 } });
    consignes.push(
      `IMAGE DE RÉFÉRENCE DU PERSONNAGE (image ${reference ? 2 : 1}) : utilise-la UNIQUEMENT pour ` +
        "l'identité de l'enfant — même visage, mêmes cheveux, même teint, mêmes vêtements, même " +
        "style de dessin. NE COPIE PAS sa pose, son cadrage ni sa composition : dessine une NOUVELLE " +
        "image qui suit fidèlement la SCÈNE ci-dessous (action, plan, décor, autres personnages). " +
        "Sauf si la scène le demande, montre l'enfant en entier ou en plan moyen, en mouvement.",
    );
  }

  for (const c of cast) parts.push({ inlineData: { mimeType: c.mime, data: c.base64 } });
  consignes.push(...consignesCast(cast, (reference ? 1 : 0) + (anchor ? 1 : 0) + 1));
  const texte =
    (consignes.length > 0
      ? "CONSIGNES IMPÉRATIVES DE PERSONNAGE :\n" + consignes.join("\n") + "\n\nSCÈNE À DESSINER : "
      : "") + prompt;
  parts.push({ text: texte });

  let res;
  try {
    res = await fetchAllWithTimeout(
      url,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseModalities: ["IMAGE"] },
        }),
      },
      // Le modèle premium peut dépasser 40 s par image.
      { timeoutMs: 110_000, maxBytes: 25_000_000 },
    );
  } catch (e) {
    return { error: `réseau/délai : ${String(e).slice(0, 120)}`, retry: true };
  }

  if (!res.ok || !res.bytes) {
    const detail = res.bytes?.toString("utf8").slice(0, 220).replace(/\s+/g, " ") ?? "";
    // 429 = trop de requêtes, 5xx = panne passagère → on réessaie.
    // 402/403/400 (crédits épuisés, clé refusée…) → inutile de réessayer.
    return {
      error: `HTTP ${res.status} ${detail}`,
      retry: res.status === 429 || res.status >= 500,
    };
  }
  let data: {
    candidates?: {
      finishReason?: string;
      content?: { parts?: { inlineData?: { mimeType?: string; data?: string } }[] };
    }[];
    promptFeedback?: { blockReason?: string };
  };
  try {
    data = JSON.parse(res.bytes.toString("utf8"));
  } catch {
    return { error: "réponse illisible", retry: true };
  }

  const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  const inline = part?.inlineData;
  if (!inline?.data) {
    const raison =
      data.promptFeedback?.blockReason ?? data.candidates?.[0]?.finishReason ?? "aucune image";
    return { error: `pas d'image (${raison})`, retry: true };
  }
  return { img: { base64: inline.data, mime: inline.mimeType ?? "image/png" } };
}

/**
 * Génère une image via fal (FLUX.2, Seedream, Gemini…). Avec des références
 * (photo, personnage déjà dessiné), on utilise le modèle « /edit » ; sans
 * référence, sa variante texte → image.
 */
async function falImage(
  prompt: string,
  model: string,
  reference?: { base64: string; mime: string },
  anchor?: { base64: string; mime: string },
  cast: CastRef[] = [],
  carre = false,
  referenceNom?: string,
): Promise<{ img: { base64: string; mime: string } } | { error: string; retry: boolean }> {
  const key = env.falApiKey();
  if (!key) return { error: "FAL_API_KEY absente", retry: false };

  // Références réduites à ~0,4 Mpx : fal facture aussi les mégapixels des
  // images d'entrée ; l'identité des personnages reste parfaitement lisible.
  const refs: Ref[] = await Promise.all(
    [reference, anchor, ...cast]
      .filter((r): r is Ref => Boolean(r))
      .map(async (r) => {
        const c = await compressImage(Buffer.from(r.base64, "base64"), r.mime, { maxPx: 704, quality: 85 });
        return { base64: c.bytes.toString("base64"), mime: c.mime };
      }),
  );
  const consignes: string[] = [];
  if (reference && referenceNom) {
    consignes.push(
      `Reference image 1 is a real photo of ${referenceNom}: the drawn ${referenceNom} MUST clearly look like this person ` +
        "(same hair color, texture and style, eyes, smile, skin tone, face shape, age), drawn in the requested style, never photographic; " +
        "add nothing that is not in the photo.",
    );
  } else if (reference) {
    consignes.push(
      "Reference image 1 shows the reference character, hero of the book: the drawn hero MUST clearly look like this reference " +
        "character (same hair color and style, eyes, smile, skin tone, face shape, age), drawn in the requested style.",
    );
  }
  if (anchor) {
    consignes.push(
      `Reference image ${reference ? 2 : 1} shows the hero as already drawn in this book: keep EXACTLY the ` +
        "same character design, outfit and art style. Do NOT copy its pose, framing, vignette shape or background: draw a " +
        "completely NEW full-bleed scene, in the place the description below gives.",
    );
  }
  consignes.push(...consignesCast(cast, (reference ? 1 : 0) + (anchor ? 1 : 0) + 1));
  const texte = consignes.length ? `${consignes.join(" ")} ${prompt}` : prompt;

  let endpoint = model;
  if (refs.length === 0 && model.endsWith("/edit")) {
    endpoint = model.includes("seedream") ? model.replace(/\/edit$/, "/text-to-image") : model.replace(/\/edit$/, "");
  }
  const gemini = /nano-banana|gemini/.test(endpoint);
  const body: Record<string, unknown> = {
    prompt: texte,
    output_format: "jpeg",
    ...(carre
      ? gemini
        ? { aspect_ratio: "1:1" }
        : { image_size: "square_hd" }
      : gemini
        ? { aspect_ratio: "16:9" }
        : { image_size: "landscape_16_9" }),
    ...(refs.length ? { image_urls: refs.map((r) => `data:${r.mime};base64,${r.base64}`) } : {}),
  };

  let res: Response;
  try {
    res = await falFetch(`https://fal.run/${endpoint}`, {
      method: "POST",
      headers: { Authorization: `Key ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }, 150_000);
  } catch (e) {
    return { error: `réseau/délai : ${String(e).slice(0, 120)}`, retry: true };
  }
  const j = (await res.json().catch(() => ({}))) as { images?: { url?: string }[]; detail?: unknown };
  if (!res.ok) {
    const detail = JSON.stringify(j.detail ?? j).slice(0, 200);
    // 429 / limite de requêtes simultanées / 5xx → on réessaie.
    return { error: `HTTP ${res.status} ${detail}`, retry: res.status === 429 || res.status >= 500 || /concurrent/i.test(detail) };
  }
  const url = j.images?.[0]?.url;
  await noterDepense(/nano-banana|gemini/.test(endpoint) ? PRIX_ESTIMES.imagePremium : PRIX_ESTIMES.image);
  if (!url) return { error: "pas d'image renvoyée", retry: true };
  const dl = await fetchAllWithTimeout(url, {}, { timeoutMs: 30_000, maxBytes: 20_000_000 }).catch(() => null);
  if (!dl?.ok || !dl.bytes) return { error: "téléchargement de l'image impossible", retry: true };
  return { img: { base64: dl.bytes.toString("base64"), mime: dl.contentType || "image/jpeg" } };
}

/** Indique si la génération d'images est activée. */
export function illustrationsEnabled(): boolean {
  return env.imageProvider() !== "none";
}

// Modèle de vision retenu (mis en cache). Google retire régulièrement des
// modèles (« gemini-2.5-flash n'est plus disponible ») : en cas de 404, on
// choisit automatiquement le modèle « flash » le plus récent accessible.
let modeleVision: string | null = null;

async function choisirModeleVision(key: string): Promise<string | null> {
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=${key}`,
    );
    const j = (await r.json()) as {
      models?: { name: string; supportedGenerationMethods?: string[] }[];
    };
    const candidats = (j.models ?? [])
      .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
      .map((m) => m.name.replace("models/", ""))
      .filter((n) => /flash/i.test(n) && !/image|tts|live|audio|embed|lite|thinking|exp|preview/i.test(n));
    // Version la plus élevée d'abord (gemini-3.8-flash avant gemini-3-flash…).
    const version = (n: string) => Number(/gemini-(\d+(?:\.\d+)?)/.exec(n)?.[1] ?? 0);
    candidats.sort((a, b) => version(b) - version(a) || a.length - b.length);
    return candidats[0] ?? null;
  } catch {
    return null;
  }
}

/**
 * Décrit en une courte phrase l'apparence physique d'une personne (enfant,
 * parent…) ou d'un animal/doudou à partir de sa photo, via Gemini. Sert
 * UNIQUEMENT à dessiner un personnage ressemblant : la photo n'est ni stockée
 * ni renvoyée. Renvoie "" si indisponible ou en cas d'échec.
 */
export async function describeChildFromPhoto(
  ref: { base64: string; mime: string },
  sujet = "child",
): Promise<string> {
  const key = env.geminiApiKey();
  if (!key) return "";

  const prompt =
    `Look at this photo of a ${sujet}. In ONE short English phrase (max 25 words), describe only the ` +
    "visible physical appearance for an illustrator: approximate age, hair color and hairstyle, eye color, " +
    "skin tone, glasses or beard if any (for an animal or a plush toy: species, colors, size, distinctive " +
    "features). Do NOT name or identify the person. Output only the description, nothing else.";

  const appel = async (modele: string) =>
    fetchAllWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models/${modele}:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            { parts: [{ inlineData: { mimeType: ref.mime, data: ref.base64 } }, { text: prompt }] },
          ],
        }),
      },
      { timeoutMs: 25_000, maxBytes: 2_000_000 },
    );

  try {
    let res = await appel(modeleVision ?? env.geminiVisionModel());
    if (res.status === 404 || res.status === 400) {
      const auto = await choisirModeleVision(key);
      if (auto) {
        modeleVision = auto;
        res = await appel(auto);
      }
    }
    if (!res.ok || !res.bytes) {
      console.error("[vision] échec", res.status, res.bytes?.toString("utf8").slice(0, 160));
      return "";
    }
    const data = JSON.parse(res.bytes.toString("utf8")) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const txt =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join(" ") ?? "";
    return txt.trim().replace(/\s+/g, " ").slice(0, 200);
  } catch {
    return "";
  }
}

/**
 * Retouche d'une planche validée (histoire toute prête) : seuls l'enfant
 * (visage, cheveux, peau) et le doudou changent ; le décor, les autres
 * personnages, la lumière et la composition restent identiques. Une image par
 * page, au lieu de redessiner toute la scène (test du 16 nov. : scène intacte).
 */
export async function retoucherPlanche(opts: {
  planche: { base64: string; mime: string };
  /** Fiche du héros de ce livre (si l'enfant est sur la planche). */
  heros?: { base64: string; mime: string };
  /** Portrait validé par le parent (visage en gros plan) : la ressemblance, en plus de la fiche en pied. */
  visage?: { base64: string; mime: string };
  /** La vraie photo de l'enfant (jamais enregistrée) : prioritaire sur le portrait pour le visage et les cheveux. */
  photo?: { base64: string; mime: string };
  /** Fiche du doudou de ce livre (si le doudou est sur la planche). */
  doudou?: { base64: string; mime: string };
  /** Correction demandée par la relectrice (nouvel essai). */
  correction?: string;
  /** Les autres personnages de la planche, à garder tels quels (sinon la retouche peut les remplacer par le doudou). */
  garder?: string[];
  /** Le doudou « neutre » dessiné sur la planche : c'est lui, et lui seul, qu'il faut remplacer. */
  doudouAvant?: string;
  /** Apparence de l'enfant (anglais), pour garder la même teinte de cheveux sur toutes les pages. */
  apparence?: string;
  /** L'enfant est vu de dos sur la planche : ne changer que les cheveux, sans jamais montrer le visage. */
  deDos?: boolean;
  /** Autre dessinateur pour cette retouche (essai comparatif) ; par défaut celui du site. */
  modele?: string;
  seed: number;
}): Promise<IllustrationResult> {
  const key = env.falApiKey();
  if (!key) return { imageUrl: null, error: "FAL_API_KEY absente" };
  const reduire = async (r: { base64: string; mime: string }, maxPx: number) => {
    const c = await compressImage(Buffer.from(r.base64, "base64"), r.mime, { maxPx, quality: 88 });
    return `data:${c.mime};base64,${c.bytes.toString("base64")}`;
  };
  const images = [await reduire(opts.planche, 1024)];
  const changements: string[] = [];
  if (opts.heros && opts.deDos) {
    images.push(await reduire(opts.photo ?? opts.heros, 704));
    changements.push(
      `the big child is seen FROM BEHIND: keep the exact same pose and the head turned away like the body (never show the face, never turn the head); ` +
        `change ONLY the hair (exact color, cut and length) to match the child in image ${images.length}` +
        (opts.apparence ? ` (${opts.apparence})` : ""),
    );
  } else if (opts.heros) {
    images.push(await reduire(opts.heros, 704));
    const fiche = images.length;
    // La vraie photo (sinon le portrait validé) : c'est elle qui porte la ressemblance.
    const ressemblance = opts.photo ?? opts.visage;
    if (ressemblance) images.push(await reduire(ressemblance, 704));
    changements.push(
      (opts.photo
        ? `the big child becomes clearly recognizable as the real child in the photo of image ${images.length}: same face shape, eyes, eyebrows, nose, mouth, ` +
          `skin tone, hair color, hair texture (curls stay curls) and cut, drawn in exactly the same 3D animated style as image 1, never photographic; ` +
          `KEEP the facial expression of image 1 (same mood, same mouth, same eyes and gaze direction), always soft and childlike: a worried or sad child looks gently worried ` +
          `(raised inner eyebrows, mouth closed), NEVER angry, never scowling, never frowning hard, never bared or clenched teeth; ` +
          `freckles, glasses or marks only if the photo shows them (keep them if it does); ` +
          `the clothes stay those of the child in image ${fiche}`
        : opts.visage
          ? `the big child's face becomes exactly the face of the close-up portrait in image ${images.length} (same face shape, eyes, nose, mouth, eyebrows, skin tone), ` +
            `and the hair (exact color and cut) that of the child in image ${fiche}`
          : `the big child's face, hair (exact color and cut) and skin tone become exactly those of the child in image ${fiche}`) +
        (opts.apparence ? ` (${opts.apparence}; the SAME hair shade on every page)` : "") +
        ", " +
        "same art style, SAME head size, same pose, same position, same pyjamas",
    );
  }
  if (opts.doudou) {
    images.push(await reduire(opts.doudou, 704));
    changements.push(
      `${opts.doudouAvant ? `the plush toy held by or next to the big child (${opts.doudouAvant})` : "the plush toy"} becomes exactly the plush toy of image ${images.length} ` +
        "(same species, colors and shape: if it is a different animal from the plush on the original page, draw ITS OWN full silhouette, " +
        "e.g. a giraffe keeps its long neck and little horns, an elephant its trunk, never the old plush's head or ears), " +
        "about the same size, held or placed the same way as the plush on the original page; " +
        "it stays a small soft toy that never stands or walks on its own, never as big as the child; nothing else becomes a plush toy",
    );
  }
  if (!changements.length) return { imageUrl: null, error: "rien à retoucher" };
  const prompt =
    "Image 1 is a finished, approved book page. Edit it: keep EVERYTHING in image 1 exactly identical - the setting, every other character, " +
    "their sizes and positions, the light, the colors, the composition and the 3D animated rendering. " +
    `Change ONLY: ${changements.map((c, i) => `(${i + 1}) ${c}`).join("; ")}.` +
    (opts.garder?.length
      ? ` KEEP EXACTLY, unchanged and in the same place: ${opts.garder.join("; ")}; never replace or remove them.`
      : "") +
    (opts.correction ? ` Correction requested: ${opts.correction}` : "") +
    " No text, no letters.";
  try {
    const modele = opts.modele ?? (env.falImageModel().endsWith("/edit") ? env.falImageModel() : "fal-ai/flux-2-pro/edit");
    const gemini = /nano-banana|gemini/.test(modele);
    const res = await falFetch(
      `https://fal.run/${modele}`,
      {
        method: "POST",
        headers: { Authorization: `Key ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify(
          gemini
            ? { prompt, image_urls: images, aspect_ratio: "1:1", output_format: "jpeg" }
            : { prompt, image_urls: images, image_size: "square_hd", output_format: "jpeg", seed: opts.seed },
        ),
      },
      150_000,
    );
    const j = (await res.json().catch(() => ({}))) as { images?: { url?: string }[]; detail?: unknown };
    if (!res.ok) return { imageUrl: null, error: `HTTP ${res.status} ${JSON.stringify(j.detail ?? j).slice(0, 160)}` };
    await noterDepense(gemini ? PRIX_ESTIMES.imagePremium : PRIX_ESTIMES.image);
    const url = j.images?.[0]?.url;
    if (!url) return { imageUrl: null, error: "pas d'image renvoyée" };
    const dl = await fetchAllWithTimeout(url, {}, { timeoutMs: 30_000, maxBytes: 20_000_000 }).catch(() => null);
    if (!dl?.ok || !dl.bytes) return { imageUrl: null, error: "téléchargement de l'image impossible" };
    const base64 = dl.bytes.toString("base64");
    const mime = dl.contentType || "image/jpeg";
    return { imageUrl: await storeImage(base64, mime, opts.seed), base64, mime };
  } catch (e) {
    return { imageUrl: null, error: `réseau/délai : ${String(e).slice(0, 120)}` };
  }
}
