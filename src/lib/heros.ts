/**
 * Le héros de l'enfant : dessiné UNE fois d'après sa photo, dans le style de
 * ses livres, validé par le parent (« Est-ce bien votre enfant ? »), puis
 * réutilisé dans tous ses livres. Le parent juge la ressemblance au bon moment,
 * et on ne paie les pages que pour un héros accepté.
 *
 * Confidentialité : la photo sert seulement à dessiner le portrait (fal.ai) et
 * n'est jamais conservée. On garde le portrait DESSINÉ et la liste des traits.
 */

import "server-only";
import { prisma } from "./prisma";
import { env } from "./env";
import { requestPortrait, faceIdentityEnabled } from "./faceIdentity";
import { generateIllustration, storeImage } from "./illustration";
import { ILLUSTRATION_STYLES, type IllustrationStyle } from "./style_config";
import { noterDepense, PRIX_ESTIMES } from "./budget";
import { fetchAsDataUrl } from "./imageFetch";
import { falFetch } from "./jetonsFal";

type Ref = { base64: string; mime: string };

export interface Heros {
  id: string;
  userId: string;
  childId: string | null;
  style: string;
  portrait: string; // image stockée (blob privé ou URL)
  traits: string;
  valide: boolean;
  essais: number;
}

let tablePrete: Promise<void> | null = null;
function assurerTable(): Promise<void> {
  tablePrete ??= prisma
    .$executeRawUnsafe(
      `CREATE TABLE IF NOT EXISTS "Heros" (
        id TEXT PRIMARY KEY,
        "userId" TEXT NOT NULL REFERENCES "User"(id) ON DELETE CASCADE,
        "childId" TEXT REFERENCES "Child"(id) ON DELETE CASCADE,
        style TEXT NOT NULL,
        portrait TEXT NOT NULL,
        traits TEXT NOT NULL DEFAULT '',
        valide BOOLEAN NOT NULL DEFAULT FALSE,
        essais INT NOT NULL DEFAULT 1,
        "creeLe" TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )`,
    )
    .then(() => undefined)
    .catch((e) => {
      tablePrete = null;
      throw e;
    });
  return tablePrete;
}

/**
 * Les traits visibles d'après la photo, en français, pour que le parent les
 * confirme : yeux, sourire, cheveux (couleur exacte), teint, signes
 * particuliers. Signale une lumière trompeuse (coucher de soleil, filtre).
 */
export async function traitsDepuisPhoto(photo: Ref): Promise<{ traits: string; traitsEn: string; lumiere: "ok" | "chaude" }> {
  try {
    const r = await falFetch("https://fal.run/openrouter/router/vision", {
      method: "POST",
      headers: { Authorization: `Key ${env.falApiKey()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        image_urls: [`data:${photo.mime};base64,${photo.base64}`],
        prompt:
          "Décris, pour un illustrateur, l'apparence visible du personnage de référence sur cette image, en français, sans jamais l'identifier ni le nommer. " +
          'Réponds UNIQUEMENT en JSON : {"visage": "forme (rond, ovale, fin, allongé…)", "cheveux": "couleur exacte et coiffure", "yeux": "couleur, taille et forme (ex. petits, en amande, plissés quand il sourit)", "sourire": "forme", "teint": "…", "signes": "taches de rousseur, lunettes, fossettes… ou rien", "lumiere": "ok | chaude", "en": "the same description in ONE short English phrase for the illustrator, starting with a young boy, a young girl or a young child: face shape, hair color, texture and cut, eye color, skin tone, distinctive signs, clothing"} ' +
          '("lumiere" = "chaude" si la photo est prise au coucher du soleil, en lumière dorée ou avec un filtre qui change les couleurs).',
        max_tokens: 400,
        temperature: 0,
      }),
    }, 40_000);
    const j = (await r.json().catch(() => ({}))) as { output?: string; usage?: { cost?: number } };
    if (r.ok) await noterDepense(j.usage?.cost ?? PRIX_ESTIMES.vision);
    const v = JSON.parse(/\{[\s\S]*\}/.exec(j.output ?? "")?.[0] ?? "{}") as Record<string, string>;
    const morceaux = [
      v.visage && `visage ${v.visage}`,
      v.cheveux && `cheveux ${v.cheveux}`,
      v.yeux && `yeux ${v.yeux}`,
      v.sourire && `sourire ${v.sourire}`,
      v.teint && `teint ${v.teint}`,
      v.signes && !/^rien|aucun/i.test(v.signes) && v.signes,
    ].filter(Boolean);
    return { traits: morceaux.join(", ").slice(0, 240), traitsEn: String(v.en ?? "").slice(0, 300), lumiere: v.lumiere === "chaude" ? "chaude" : "ok" };
  } catch {
    return { traits: "", traitsEn: "", lumiere: "ok" };
  }
}

/** Le style en quelques mots, pour le modèle de ressemblance (une longue description le dilue). */
const STYLE_COURT: Partial<Record<IllustrationStyle, string>> = {
  anim3d: "3D animated film style",
  maison: "hand-painted watercolor and gouache children's book illustration",
};

/**
 * Dessine le portrait du héros dans le style du livre : visage fidèle (modèle
 * de ressemblance quand il répond, sinon la photo en référence), traits imposés.
 */
export async function dessinerPortrait(
  photo: Ref,
  traits: string,
  style: IllustrationStyle,
  /** Plusieurs portraits d'un coup : le parent choisit celui où il reconnaît son enfant. */
  nombre = 1,
  /** Les traits en anglais, lus sur la photo (le modèle de ressemblance comprend l'anglais). */
  traitsEn = "",
): Promise<{ portraits: { imageUrl: string; ref: Ref }[] } | { erreur: string; detail?: string }> {
  const n = Math.max(1, Math.min(3, nombre));
  const base = Date.now() % 1_000_000;
  // 1. Modèle de ressemblance (PuLID) allumé : ses portraits SONT les portraits proposés. Il garde la forme du
  //    visage ; les repasser dans le dessinateur du livre les ramenait à un visage « standard ».
  if (faceIdentityEnabled()) {
    const essais = await Promise.all(
      Array.from({ length: n }, (_, k) =>
        requestPortrait({
          referenceImageUrl: `data:${photo.mime};base64,${photo.base64}`,
          stylePrompt: ILLUSTRATION_STYLES[style].prompt,
          // Courte, sur le modèle de l'essai réussi sur Hugging Face : qui, ses couleurs, l'expression, le style.
          consigne:
            `portrait of ${traitsEn || `a young child (${traits})`}, head and shoulders, calm face with a slight smile, ` +
            `${STYLE_COURT[style] ?? ILLUSTRATION_STYLES[style].prompt.split(",")[0]}, soft warm light, cosy background`,
          seed: base + k * 7919,
        }),
      ),
    );
    const portraits = await Promise.all(
      essais.filter((p) => p.image).map(async (p, k) => ({ imageUrl: await storeImage(p.image!.base64, p.image!.mime, base + k * 7919), ref: p.image! })),
    );
    if (portraits.length) return { portraits };
    console.error("[portrait] modèle de ressemblance indisponible, repli sur la photo :", essais[0]?.error ?? "");
  }
  // 2. Sinon (ou en panne) : le portrait dessiné d'après la photo, dans le style des pages du livre, en `n` versions.
  const essais = await Promise.all(
    Array.from({ length: n }, (_, k) =>
      generateIllustration({
        style,
        scene:
          "Head-and-shoulders portrait of the hero, facing the viewer. LIKENESS FIRST: the parent must recognize their own child at first glance. " +
          "Keep the real proportions of the child in reference image 1: the same face shape and width, the same eye size, shape and spacing " +
          "(never enlarge the eyes), the same nose, mouth, eyebrows, ears and hairline, the same hair color, texture and cut, the same skin tone. " +
          "The same expression as the photo: calm, at most a slight closed-mouth smile (no teeth). Add nothing that is not in the photo. " +
          "Drawn exactly like the pages of this book (same technique, same palette, same light), " +
          `a soft background from the book's world, not a white background. Keep these exact traits: ${traits}.`,
        appearance: traits,
        referenceImage: photo,
        seed: base + k * 7919,
      }),
    ),
  );
  const portraits = essais
    .filter((r) => r.imageUrl && r.base64)
    .map((r) => ({ imageUrl: r.imageUrl!, ref: { base64: r.base64!, mime: r.mime ?? "image/jpeg" } }));
  if (!portraits.length) {
    const r = essais[0]!;
    return { erreur: /content_policy|flagged|checker/i.test(r.error ?? "") ? "filtre" : "indisponible", detail: (r.error ?? "aucune image renvoyée").slice(0, 300) };
  }
  return { portraits };
}

export async function enregistrerHeros(h: Omit<Heros, "id" | "valide" | "essais"> & { essais?: number }): Promise<string> {
  await assurerTable();
  const id = `h_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  await prisma.$executeRaw`
    INSERT INTO "Heros" (id, "userId", "childId", style, portrait, traits, essais)
    VALUES (${id}, ${h.userId}, ${h.childId}, ${h.style}, ${h.portrait}, ${h.traits}, ${h.essais ?? 1})`;
  return id;
}

export async function lireHeros(id: string, userId: string): Promise<Heros | null> {
  await assurerTable();
  const [h] = await prisma.$queryRaw<Heros[]>`SELECT * FROM "Heros" WHERE id = ${id} AND "userId" = ${userId}`;
  return h ?? null;
}

/** Lecture interne (pipeline), sans contrôle de propriétaire. */
export async function lireHerosParId(id: string): Promise<Heros | null> {
  await assurerTable();
  const [h] = await prisma.$queryRaw<Heros[]>`SELECT * FROM "Heros" WHERE id = ${id}`;
  return h ?? null;
}

/** Le héros validé d'un enfant pour un style, s'il existe. */
export async function herosValide(childId: string, style: string): Promise<Heros | null> {
  try {
    await assurerTable();
    const [h] = await prisma.$queryRaw<Heros[]>`
      SELECT * FROM "Heros" WHERE "childId" = ${childId} AND style = ${style} AND valide ORDER BY "creeLe" DESC LIMIT 1`;
    return h ?? null;
  } catch {
    return null;
  }
}

/** Le parent a dit « Oui, c'est mon enfant » (et a pu corriger les traits). */
export async function validerHeros(id: string, userId: string, childId: string, traits: string): Promise<void> {
  await assurerTable();
  await prisma.$executeRaw`
    UPDATE "Heros" SET valide = TRUE, "childId" = ${childId}, traits = ${traits.slice(0, 240)} WHERE id = ${id} AND "userId" = ${userId}`;
}

/** L'image du héros validé, prête à servir d'ancre pour les pages. */
export async function refHeros(h: Heros): Promise<Ref | null> {
  const d = await fetchAsDataUrl(h.portrait, { maxPx: 1024, quality: 88 });
  const m = d ? /^data:([^;]+);base64,(.+)$/.exec(d) : null;
  return m ? { mime: m[1] as string, base64: m[2] as string } : null;
}

/** Portraits dessinés pour ce compte aujourd'hui (un par ligne ; garde-fou du nombre par jour). */
export async function portraitsDuJour(userId: string): Promise<number> {
  try {
    await assurerTable();
    const [r] = await prisma.$queryRaw<{ n: bigint }[]>`
      SELECT COUNT(*)::bigint AS n FROM "Heros" WHERE "userId" = ${userId} AND "creeLe" > NOW() - INTERVAL '1 day'`;
    return Number(r?.n ?? 0);
  } catch {
    return 0;
  }
}
