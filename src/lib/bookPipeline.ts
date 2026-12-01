/**
 * Chaîne de création d'un livre, en TROIS exécutions indépendantes (chacune
 * dispose de ses 5 minutes) pour qu'un livre ne plante plus par manque de temps :
 *
 *   1. écriture (texte enregistré tout de suite : l'histoire n'est jamais perdue) ;
 *   2. illustrations (si le crédit fal est épuisé, le livre attend son tour
 *      dans attenteIllustrations.ts au lieu d'échouer) ;
 *   3. relecture automatique des images, puis « prêt » et email au parent.
 *
 * Les étapes 2 et 3 sont déclenchées par un appel interne signé (HMAC) ; si
 * ce déclenchement échoue, elles s'exécutent sur place.
 */

import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "./prisma";
import { getAppUrl } from "./appUrl";
import { storySchema, type Story } from "./storySchema";
import { PAGES_APERCU, illustrateStory, illustrerEpisode } from "./storyGenerator";
import type { StoryRequest } from "./storyPrompt";
import { controleActif, controlerIllustrations } from "./controleIllustrations";
import { porteQualite } from "./porteQualite";
import { avecDonneesFraiches, retenirLivre } from "./retenue";
import { EN_COURS, EN_RELECTURE_IMAGES } from "./illustrationStatus";
import type { VerdictPorte } from "./porteQualite";
import { illustrationsEnabled } from "./illustration";
import { alerterAdmin, notifierLivrePret } from "./notifications";

export interface EtapeIllustration {
  bookId: string;
  req: StoryRequest;
  portrait: { base64: string; mime: string } | null;
}

function cle(): string {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "";
}

export function signer(corps: string): string {
  return createHmac("sha256", cle()).update(corps).digest("hex");
}

export function signatureValide(corps: string, signature: string | null): boolean {
  if (!signature || !cle()) return false;
  const attendu = Buffer.from(signer(corps));
  const recu = Buffer.from(signature);
  return attendu.length === recu.length && timingSafeEqual(attendu, recu);
}

/** Déclenche l'étape 2 dans une nouvelle exécution ; sinon la fait sur place. */
export async function lancerIllustrations(etape: EtapeIllustration): Promise<void> {
  const corps = JSON.stringify(etape);
  try {
    const r = await fetch(`${getAppUrl()}/api/internal/illustrer`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-signature": signer(corps) },
      body: corps,
      signal: AbortSignal.timeout(20_000),
    });
    if (r.status === 202) return;
    console.error("[livre] déclenchement des illustrations refusé :", r.status);
  } catch (e) {
    console.error("[livre] déclenchement des illustrations impossible :", String(e).slice(0, 160));
  }
  await illustrerLivre(etape);
}

/** Étape 2 : illustre, puis confie le livre à la relectrice (étape 3). Ne jette jamais. */
export async function illustrerLivre({ bookId, req, portrait }: EtapeIllustration): Promise<void> {
  try {
    const book = await prisma.book.findUnique({ where: { id: bookId }, select: { pages: true, status: true } });
    const parsed = storySchema.safeParse(book?.pages);
    if (!book || !parsed.success || book.status !== "generating") return;

    const episode = Boolean(parsed.data.serie);
    const relire = !episode && illustrationsEnabled() && controleActif();
    const { story, imageReport } = episode
      ? await illustrerEpisode(parsed.data, req)
      : await illustrateStory(parsed.data, req, portrait, { controle: !relire });
    const visibles = story.apercu ? story.pages.slice(0, PAGES_APERCU) : story.pages;
    const manquantes = (story.couvertureUrl ? 0 : 1) + visibles.filter((p) => !p.imageUrl).length;
    const { falBloque, mettreEnAttente } = await import("./attenteIllustrations");
    if (manquantes > 0 && falBloque(imageReport)) {
      // Compte fal bloqué : le livre attend son tour au lieu d'échouer.
      await mettreEnAttente(bookId, req, story);
      await alerterAdmin(
        "crédit fal épuisé — des livres attendent leurs illustrations",
        `Rechargez le compte sur fal.ai (Billing), puis cliquez « Relancer les livres en attente » dans l'atelier : ${getAppUrl()}/admin/histoires (sinon ils repartent seuls au prochain livre réussi, ou chaque nuit). Livre ${bookId} : ${imageReport}`,
      );
      return;
    }
    if (relire) {
      // Images enregistrées tout de suite (rien n'est perdu), puis relecture dans une nouvelle exécution.
      await prisma.book.update({ where: { id: bookId }, data: { title: story.titre, pages: await avecDonneesFraiches(bookId, story) } });
      // La photo suit jusqu'à la vérification (une page refaite garde le vrai visage) ; jamais enregistrée.
      await lancerControle({ bookId, req, imageReport: imageReport ?? null });
      return;
    }
    await terminerLivre(bookId, story, imageReport ?? null, episode, req);
  } catch (e) {
    console.error("[livre] illustrations interrompues", bookId, String(e).slice(0, 300));
    // Le texte est déjà enregistré, mais un livre aux images interrompues n'est pas « prêt » :
    // il est retenu dans l'atelier (le parent et l'administrateur sont prévenus).
    await retenirInterrompu(bookId, `fabrication des images interrompue : ${String(e).slice(0, 200)}`);
  }
}

export interface EtapeControle {
  bookId: string;
  req: StoryRequest;
  imageReport: string | null;
}

/** Déclenche l'étape 3 (relecture des images) dans une nouvelle exécution ; sinon sur place. */
export async function lancerControle(etape: EtapeControle): Promise<void> {
  const corps = JSON.stringify(etape);
  try {
    const r = await fetch(`${getAppUrl()}/api/internal/controler`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-signature": signer(corps) },
      body: corps,
      signal: AbortSignal.timeout(20_000),
    });
    if (r.status === 202) return;
    console.error("[livre] déclenchement de la relecture refusé :", r.status);
  } catch (e) {
    console.error("[livre] déclenchement de la relecture impossible :", String(e).slice(0, 160));
  }
  await controlerLivre(etape);
}

/**
 * Étape 3 : la relectrice d'images, avec ses 5 minutes à elle (2 nouveaux
 * dessins par page fautive, puis une scène simplifiée), puis « prêt ». Ne jette jamais.
 */
export async function controlerLivre({ bookId, req, imageReport }: EtapeControle): Promise<void> {
  const book = await prisma.book.findUnique({ where: { id: bookId }, select: { pages: true, status: true } });
  const parsed = storySchema.safeParse(book?.pages);
  if (!book || !parsed.success || book.status !== "generating") return;
  let story = parsed.data;
  try {
    const r = await controlerIllustrations(story, req, Date.now() + 270_000);
    console.log("[livre]", r.bilan);
    story = r.story;
  } catch (e) {
    console.error("[livre] relecture des images interrompue", bookId, String(e).slice(0, 200));
  }
  await terminerLivre(bookId, story, imageReport, false, req);
}

/** Fabrication interrompue (exception, exécution tuée) : le livre est retenu, jamais marqué « prêt ». */
export async function retenirInterrompu(bookId: string, raison: string): Promise<void> {
  try {
    const book = await prisma.book.findUnique({ where: { id: bookId }, select: { pages: true } });
    const parsed = storySchema.safeParse(book?.pages);
    if (!parsed.success) {
      await prisma.book.update({ where: { id: bookId }, data: { status: "failed", errorMessage: "La création a été interrompue. Supprimez ce livre et réessayez." } });
      return;
    }
    const v = porteQualite(parsed.data, { pagesApercu: PAGES_APERCU, imagesAttendues: illustrationsEnabled(), controleAttendu: controleActif() });
    await retenirLivre(bookId, parsed.data, { ok: false, raisons: [raison, ...v.raisons], pages: v.pages });
  } catch (e) {
    console.error("[livre] retenue impossible", bookId, String(e).slice(0, 200));
  }
}

/** Livre prêt : enregistré, parent prévenu, livres en attente relancés. */
async function terminerLivre(bookId: string, story: Story, imageReport: string | null, episode: boolean, req: StoryRequest | null = null): Promise<void> {
  // LA porte de qualité (porteQualite.ts) : image manquante, image restée fautive ou image non
  // vérifiée → le livre n'est JAMAIS montré au parent tel quel, aperçu gratuit compris. Il attend
  // dans l'atelier (« Illustrations à relire ») ; le parent est prévenu (sous 48 h).
  const verdict = porteQualite(story, { pagesApercu: PAGES_APERCU, imagesAttendues: illustrationsEnabled(), controleAttendu: controleActif() });
  if (!verdict.ok) {
    console.error("[livre] porte de qualité : à réparer", bookId, verdict.raisons.join(" ; "), imageReport ?? "");
    if (await reparerOuLivrer(bookId, story, verdict, req, imageReport)) return;
  }
  // Relu juste avant d'écrire : une commande d'impression enregistrée pendant la vérification n'est pas effacée.
  await prisma.book.update({
    where: { id: bookId },
    data: { status: "ready", title: story.titre, pages: await avecDonneesFraiches(bookId, story), errorMessage: imageReport },
  });
  if (episode) {
    // Un épisode se lit tout de suite dans l'application : pas d'email, sauf
    // s'il sort de relecture humaine (le parent attend d'être prévenu).
    const { aEteEnRelecture } = await import("./livraison");
    if (await aEteEnRelecture(bookId)) await notifierLivrePret(bookId);
    return;
  }
  const visibles = story.apercu ? story.pages.slice(0, PAGES_APERCU) : story.pages;
  const total = visibles.length + 1;
  const manquantes = (story.couvertureUrl ? 0 : 1) + visibles.filter((p) => !p.imageUrl).length;
  if (manquantes === total || manquantes >= total / 2) {
    await alerterAdmin("illustrations manquantes", imageReport ?? "raison inconnue (crédit fal épuisé ?)");
  }
  await notifierLivrePret(bookId);
  // Un livre complet : fal répond de nouveau, les livres en attente repartent.
  if (manquantes === 0) {
    const { nombreEnAttente, relancerEnAttente } = await import("./attenteIllustrations");
    if ((await nombreEnAttente()) > 0) await relancerEnAttente().catch(() => undefined);
  }
}

/* ─── La réparation automatique (aucune relecture humaine) ─── */

/**
 * Un livre que la porte de qualité refuse n'attend personne : l'agent le répare lui-même, UNE fois,
 * dans sa propre exécution. Les images restées fautives sont redessinées en scène simple (l'enfant seul
 * avec les mêmes personnages, une action et un décor simples), les images manquantes sont dessinées, puis tout le livre
 * est revérifié. Après cette réparation, le livre part avec la meilleure version (l'atelier reçoit un
 * e-mail pour information). Seul un livre dont une image manque encore, ou qui n'a jamais pu être
 * vérifié (panne du vérificateur), attend dans l'atelier : il ne part jamais avec une page vide.
 *
 * Renvoie true si le livre a été pris en charge (réparation lancée, ou retenu), false s'il peut partir.
 */
export async function reparerOuLivrer(
  bookId: string,
  story: Story,
  verdict: VerdictPorte,
  req: StoryRequest | null,
  imageReport: string | null,
): Promise<boolean> {
  if (!story.reparationAuto && req && !story.serie) {
    const aReparer = preparerReparation(story, verdict, req.childFirstName);
    await prisma.book.update({
      where: { id: bookId },
      data: { status: "generating", title: story.titre, pages: await avecDonneesFraiches(bookId, aReparer), errorMessage: `${EN_COURS}${Date.now()}` },
    });
    await lancerReparation({ bookId, req, imageReport });
    return true;
  }
  const manquante = verdict.raisons.some((r) => r.startsWith("image manquante"));
  const jamaisVerifie = verdict.raisons.some((r) => /non vérifiée|pas été vérifiées/.test(r));
  if (manquante || jamaisVerifie) {
    await retenirLivre(bookId, story, verdict);
    return true;
  }
  // Réparé une fois : il part avec la meilleure version ; l'atelier est informé des pages encore douteuses.
  await alerterAdmin(
    "un livre est parti après réparation automatique (pour information)",
    `Livre ${bookId} (« ${story.titre} ») : ${verdict.raisons.join(" ; ")}. Vous pouvez le regarder : ${getAppUrl()}/bibliotheque/${bookId}`,
  ).catch(() => undefined);
  return false;
}

/** Les pages à refaire : image retirée, scène simplifiée (l'enfant seul dans le décor), contrôles remis à zéro. */
export function preparerReparation(story: Story, verdict: VerdictPorte, prenom: string): Story {
  const fautives = new Set(verdict.pages);
  // Les personnages de la scène restent (sinon l'image ne raconte plus l'histoire) : seuls l'action et le décor se simplifient.
  const seul = (scene: string) =>
    `SIMPLE version of this scene, ${prenom} clearly visible once: ${scene.trim().replace(/[.\s]+$/, "")}. ` +
    "Keep exactly the characters of this scene; one clear action, every character fully visible and well separated (no overlap), simple uncluttered background.";
  // Livre fait à partir des planches : la planche validée reste, seule la retouche est refaite.
  const planches = Boolean(story.planches);
  return {
    ...story,
    reparationAuto: true,
    couvertureUrl: fautives.has(-1) ? null : story.couvertureUrl,
    couvertureScene: fautives.has(-1) && !planches && story.couvertureScene ? seul(story.couvertureScene).slice(0, 790) : story.couvertureScene,
    pages: story.pages.map((p, i) =>
      fautives.has(i) ? { ...p, imageUrl: null, ...(planches ? {} : { scene_illustration: seul(p.scene_illustration) }) } : p,
    ),
    imagesARevoir: undefined,
    controleImages: undefined,
    retenue: undefined,
    ficheEcart: undefined,
  };
}

/** Déclenche la réparation dans une nouvelle exécution (5 minutes à elle) ; sinon sur place. */
async function lancerReparation(etape: EtapeControle): Promise<void> {
  const corps = JSON.stringify(etape);
  try {
    const r = await fetch(`${getAppUrl()}/api/internal/reparer`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-signature": signer(corps) },
      body: corps,
      signal: AbortSignal.timeout(20_000),
    });
    if (r.status === 202) return;
    console.error("[livre] déclenchement de la réparation refusé :", r.status);
  } catch (e) {
    console.error("[livre] déclenchement de la réparation impossible :", String(e).slice(0, 160));
  }
  await reparerLivre(etape);
}

/** La réparation : dessine ce qui manque (scènes simplifiées comprises), revérifie tout, puis la porte. */
export async function reparerLivre({ bookId, req, imageReport }: EtapeControle): Promise<void> {
  const book = await prisma.book.findUnique({ where: { id: bookId }, select: { pages: true, status: true } });
  const parsed = storySchema.safeParse(book?.pages);
  if (!book || !parsed.success || book.status !== "generating") return;
  let story = parsed.data;
  const debut = Date.now();
  try {
    story = (await illustrateStory(story, req, null, { controle: false })).story;
    if (controleActif()) {
      const r = await controlerIllustrations(story, req, debut + 270_000);
      console.log("[livre] réparation automatique,", r.bilan);
      story = r.story;
    }
  } catch (e) {
    console.error("[livre] réparation interrompue", bookId, String(e).slice(0, 200));
  }
  await terminerLivre(bookId, story, imageReport, false, req);
}
