"use server";

/**
 * « Est-ce bien votre enfant ? » : dessine le portrait du héros d'après la
 * photo, dans le style du livre, pour que le parent le valide AVANT qu'on
 * dessine les pages. Trois portraits d'un coup : le parent choisit celui où il
 * reconnaît son enfant (c'est lui le meilleur juge de la ressemblance). Une
 * seule nouvelle série possible.
 */

import { getCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { estAdmin } from "@/lib/rateLimit";
import { checkUserText } from "@/lib/validation";
import { budgetDepasse } from "@/lib/budget";
import { lirePhoto } from "@/lib/photo";
import { dessinerPortrait, enregistrerHeros, lireHeros, portraitsDuJour, traitsDepuisPhoto } from "@/lib/heros";
import { ILLUSTRATION_STYLE_KEYS, type IllustrationStyle } from "@/lib/style_config";

export type PortraitResultat =
  | { ok: true; portraits: { herosId: string; image: string }[]; traits: string; lumiere: "ok" | "chaude"; essais: number }
  | { ok: false; message: string };

export async function preparerHeros(formData: FormData): Promise<PortraitResultat> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: "Vous devez être connecté." };
  const photo = await lirePhoto(formData.get("photo"));
  if (!photo) return { ok: false, message: "La photo n'a pas pu être lue. Essayez avec une autre photo." };
  const styleBrut = String(formData.get("style") ?? "feerique");
  const style = ((ILLUSTRATION_STYLE_KEYS as readonly string[]).includes(styleBrut) ? styleBrut : "feerique") as IllustrationStyle;
  const precedent = String(formData.get("herosId") ?? "");
  const childId = String(formData.get("childId") ?? "");
  const enfant = childId && childId !== "nouveau" ? await prisma.child.findFirst({ where: { id: childId, userId: user.id }, select: { id: true } }) : null;

  // Garde-fous : budget du jour, 6 portraits dessinés par jour et par compte (deux séries de trois), 1 nouvelle série.
  const admin = estAdmin(user.email);
  if (!admin && (await budgetDepasse())) {
    return { ok: false, message: "Trop de demandes aujourd'hui : réessayez demain, ou continuez sans photo (avec une description)." };
  }
  if (!admin && (await portraitsDuJour(user.id)) >= 6) {
    return { ok: false, message: "Vous avez demandé 6 portraits aujourd'hui : choisissez parmi ceux-ci, ou continuez avec une description." };
  }
  let essais = 1;
  if (precedent) {
    const h = await lireHeros(precedent, user.id);
    // Deux séries de trois portraits au plus.
    if (h && h.essais >= 2 && !admin) {
      return { ok: false, message: "C'était la dernière série de portraits. Choisissez-en un, ou continuez avec un héros décrit, sans photo." };
    }
    essais = (h?.essais ?? 1) + 1;
  }

  // Les traits : ceux corrigés par le parent, sinon lus sur la photo.
  let traits = String(formData.get("traits") ?? "").replace(/\s+/g, " ").trim().slice(0, 240);
  if (traits) {
    const check = checkUserText(traits);
    if (!check.ok) return { ok: false, message: check.message };
  }
  // La photo est toujours lue (environ 0,001 $) : le modèle de ressemblance a besoin des traits en anglais.
  const lu = await traitsDepuisPhoto(photo);
  const lumiere = lu.lumiere;
  // Traits corrigés par le parent : ils complètent la description lue sur la photo.
  const corriges = traits && traits !== lu.traits ? traits : "";
  if (!traits) traits = lu.traits;

  const r = await dessinerPortrait(photo, traits, style, 3, [lu.traitsEn, corriges].filter(Boolean).join("; "));
  if ("erreur" in r) {
    console.error("[portrait] échec :", r.erreur, r.detail ?? "");
    // Crédit de dessin épuisé : l'administrateur est prévenu tout de suite (une fois par heure).
    const { falBloque } = await import("@/lib/attenteIllustrations");
    if (falBloque(r.detail)) {
      const { alerterAdmin } = await import("@/lib/notifications");
      await alerterAdmin("crédit fal épuisé — les portraits ne se dessinent plus", `Rechargez le compte sur fal.ai (Billing). Détail : ${r.detail}`).catch(() => undefined);
    }
    const message =
      r.erreur === "filtre"
        ? "Le service de dessin a refusé cette photo (filtre de sécurité automatique). Essayez une autre photo, de face, en lumière du jour, ou continuez avec une description."
        : "Le portrait n'a pas pu être dessiné pour l'instant. Réessayez dans un moment, ou continuez avec une description.";
    // L'administrateur voit la cause exacte (crédit, clé, service en panne…).
    return { ok: false, message: admin && r.detail ? `${message} [Admin : ${r.detail}]` : message };
  }
  // Chaque portrait est un héros possible ; seul celui que le parent choisit sera validé.
  const portraits = await Promise.all(
    r.portraits.map(async (p) => ({
      herosId: await enregistrerHeros({ userId: user.id, childId: enfant?.id ?? null, style, portrait: p.imageUrl, traits, essais }),
      image: `data:${p.ref.mime};base64,${p.ref.base64}`,
    })),
  );
  return { ok: true, portraits, traits, lumiere, essais };
}
