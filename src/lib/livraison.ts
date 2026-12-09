/**
 * Livraison d'une histoire écrite, selon la règle des motifs éliminatoires :
 * - acceptée (ou juste sous le seuil) → enregistrée, puis illustrée ;
 * - motif éliminatoire (peur non résolue, erreur sur le prénom…) → une
 *   génération complète de plus, dans une nouvelle exécution ;
 * - encore un motif éliminatoire → rien n'est livré : le parent est prévenu
 *   et invité à choisir une histoire toute prête (aucune relecture humaine).
 */

import "server-only";
import { estTramePrete } from "./products";
import { prisma } from "./prisma";
import { getAppUrl } from "./appUrl";
import { signer, lancerIllustrations } from "./bookPipeline";
import { generateStory, relireHistoire } from "./storyGenerator";
import { EN_RELECTURE } from "./illustrationStatus";
import { reserver } from "./idempotence";
import { cadrerScenes, consoliderFiche, correctionsFiche, verifierFiche } from "./ficheHistoire";
import { harmoniserCast } from "./personnagesMaison";
import type { Story } from "./storySchema";
import type { StoryRequest } from "./storyPrompt";

export interface Livraison {
  bookId: string;
  req: StoryRequest;
  portrait: { base64: string; mime: string } | null;
  /** Champs ajoutés à l'histoire avant l'enregistrement (série : épisode, fiches, style). */
  complement?: Partial<Story>;
  tentative: 1 | 2;
}

function eliminee(story: Story): boolean {
  return Boolean(story.qualite?.eliminatoire) && !story.qualite?.accepte;
}

/** Enregistre et illustre, ou relance, ou renonce poliment. */
export async function livrer(l: Livraison, story: Story): Promise<void> {
  // Fiche consolidée par le code (gratuit) : chaque scène décrit ses personnages, présents à jour.
  const brute = { ...story, ...l.complement } as Story;
  const maitresse = estTramePrete(brute.meta?.trame);
  // Personnages « maison » validés : leur visuel remplace celui inventé (texte, scènes et dessin concordent).
  const harmonisee = maitresse ? brute : await harmoniserCast(brute, l.req.style ?? "feerique").catch(() => brute);
  const consolidee = consoliderFiche(harmonisee);
  // Idée libre et thèmes écrits par l'IA : chaque image cadrée par le code (les histoires toutes prêtes ont leurs scènes validées).
  let complete = maitresse ? consolidee : cadrerScenes(consolidee);

  // Ce que le lecteur verrait tout de suite : un marqueur oublié ({prenom}…), un personnage protégé,
  // le prénom absent. Vérifié par le code pour TOUTES les histoires, toutes prêtes comprises.
  const bloquants = correctionsFiche(verifierFiche(complete, { age: l.req.childAge, prenom: l.req.childFirstName })).filter((m) => /marqueur|protég|prénom/i.test(m));
  if (maitresse && bloquants.length) {
    // Une histoire toute prête fautive est une erreur de notre côté : elle ne part pas, l'atelier est prévenu.
    await prisma.book.update({
      where: { id: l.bookId },
      data: { status: "failed", title: complete.titre, errorMessage: "Cette histoire n'a pas pu être préparée. Nous sommes prévenus ; votre essai gratuit reste disponible." },
    });
    const { alerterAdmin } = await import("./notifications");
    await alerterAdmin("une histoire toute prête a une fiche fautive", `Livre ${l.bookId} (${complete.meta?.trame}) : ${bloquants.join(" | ")}`).catch(() => undefined);
    return;
  }
  if (!maitresse) {
    // Une histoire écrite par l'IA ne part jamais sans avoir été relue : relecture en panne → atelier.
    if (!complete.qualite) {
      await mettreEnRelecture(l.bookId, complete, "la relecture automatique n'a pas pu avoir lieu");
      return;
    }
    // Refusée aussi : une note sous 60 % du total, ou une faute visible restée après la réécriture.
    const q = complete.qualite;
    const tropBas = Boolean(q.max && q.total !== undefined && q.total < 0.6 * q.max);
    // Refusée sans aucune note (la relectrice n'a rien noté) : ce n'est pas une acceptation.
    const sansNote = q.accepte === false && !q.max;
    if (!q.eliminatoire && (tropBas || sansNote || bloquants.length)) {
      const motif = bloquants.length ? bloquants.join(" | ") : sansNote ? "relecture sans note" : `note trop basse (${q.total}/${q.max})`;
      complete = { ...complete, qualite: { ...q, accepte: false, eliminatoire: motif.slice(0, 300) } };
    }
  }
  if (!eliminee(complete)) {
    await prisma.book.update({ where: { id: l.bookId }, data: { title: complete.titre, pages: complete } });
    await lancerIllustrations({ bookId: l.bookId, req: l.req, portrait: l.portrait });
    return;
  }
  if (l.tentative === 1) {
    console.log("[livraison] motif éliminatoire, nouvelle génération complète", l.bookId, complete.qualite?.eliminatoire);
    await lancerSecondeGeneration({ ...l, tentative: 2 });
    return;
  }
  await renoncer(l.bookId, complete);
}

/**
 * Deux générations refusées pour un motif éliminatoire : pas de relecture
 * humaine. Le livre est marqué « échoué » avec un message clair, le parent est
 * prévenu et son essai gratuit reste disponible (un livre échoué ne compte pas).
 */
async function renoncer(bookId: string, story: Story): Promise<void> {
  await prisma.book.update({
    where: { id: bookId },
    data: {
      status: "failed",
      title: story.titre,
      errorMessage:
        "Nous n'avons pas réussi à écrire une histoire assez belle à partir de cette idée. Essayez l'une de nos histoires toutes prêtes, comme « Le Petit Poucet » : votre essai gratuit reste disponible.",
    },
  });
  const { notifierEchecHistoire, alerterAdmin } = await import("./notifications");
  if (await reserver(`echec-email:${bookId}`)) await notifierEchecHistoire(bookId).catch(() => undefined);
  await alerterAdmin(
    "une histoire libre a été abandonnée (pour information)",
    `Livre ${bookId}, motif éliminatoire après deux générations : ${story.qualite?.eliminatoire ?? "?"}. Le parent a été invité à choisir une histoire toute prête.`,
  );
}

/** Deuxième génération complète, dans sa propre exécution (5 minutes à elle). */
async function lancerSecondeGeneration(l: Livraison): Promise<void> {
  const corps = JSON.stringify(l);
  try {
    const r = await fetch(`${getAppUrl()}/api/internal/reecrire`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-signature": signer(corps) },
      body: corps,
      signal: AbortSignal.timeout(20_000),
    });
    if (r.status === 202) return;
  } catch {
    /* repli ci-dessous */
  }
  await secondeGeneration(l);
}

export async function secondeGeneration(l: Livraison): Promise<void> {
  const result = await generateStory(l.req, { illustrer: false, relire: false });
  if (!result.ok) {
    await prisma.book.update({ where: { id: l.bookId }, data: { status: "failed", errorMessage: result.message } });
    return;
  }
  await lancerRelecture(l, result.story);
}

/**
 * Étape 2 de la chaîne : la relecture notée (et jusqu'à deux réécritures), dans
 * sa propre exécution, puis la livraison. L'écriture d'une longue histoire et sa
 * relecture ne tiendraient pas ensemble dans les 5 minutes d'une exécution.
 */
export async function lancerRelecture(l: Livraison, story: Story): Promise<void> {
  const corps = JSON.stringify({ l, story });
  try {
    const r = await fetch(`${getAppUrl()}/api/internal/relire`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-signature": signer(corps) },
      body: corps,
      signal: AbortSignal.timeout(20_000),
    });
    if (r.status === 202) return;
  } catch {
    /* repli ci-dessous */
  }
  await relireEtLivrer(l, story);
}

export async function relireEtLivrer(l: Livraison, story: Story): Promise<void> {
  try {
    const relue = await relireHistoire(story, l.req);
    await livrer(l, relue);
  } catch (e) {
    console.error("[livraison] relecture interrompue", l.bookId, String(e).slice(0, 200));
    await livrer(l, story); // l'histoire non relue n'est pas livrée : `livrer` la confie à l'atelier
  }
}

/** Rien n'est livré : relecture humaine, parent et admin prévenus. */
export async function mettreEnRelecture(bookId: string, story: Story, motif?: string): Promise<void> {
  await prisma.book.update({
    where: { id: bookId },
    data: {
      status: "draft",
      title: story.titre,
      pages: { ...story, qualite: story.qualite ? { ...story.qualite, aRevoir: true } : undefined },
      errorMessage: EN_RELECTURE,
    },
  });
  const { notifierRelecture, alerterAdmin } = await import("./notifications");
  // Le parent n'est prévenu qu'une fois, même si l'histoire repasse en relecture.
  if (await reserver(`relecture-email:${bookId}`)) await notifierRelecture(bookId).catch(() => undefined);
  await alerterAdmin(
    "une histoire attend votre relecture (sous 48 h)",
    `${motif ? `Motif : ${motif}` : `Motif éliminatoire après deux générations : ${story.qualite?.eliminatoire ?? "?"}`}. Livre ${bookId}. Ouvrez l'atelier : ${getAppUrl()}/admin/histoires`,
  );
}

/** Vrai si ce livre est passé par la relecture humaine (le parent attend un email). */
export async function aEteEnRelecture(bookId: string): Promise<boolean> {
  const r = await prisma.$queryRaw<{ n: bigint }[]>`SELECT COUNT(*)::bigint AS n FROM "Traitement" WHERE cle = ${`relecture-email:${bookId}`}`.catch(() => []);
  return Number(r[0]?.n ?? 0) > 0;
}
