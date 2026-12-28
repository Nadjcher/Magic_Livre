"use server";

/** Atelier des planches (administrateurs) : dessiner, valider, faire redessiner. */

import { waitUntil } from "@vercel/functions";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { estAdmin } from "@/lib/rateLimit";
import { dessinerPlanches, dessinerVersions, effacerPlanche, histoireParId, lirePlanches, planchesARefaire, validerPlanche, clesPlanches, utiliserCandidate, revenirAncienne, verifierPlanches } from "@/lib/planches";
import { STYLE_DEFAUT, type IllustrationStyle } from "@/lib/style_config";
import { styleDesPlanches } from "@/lib/histoiresMaitresses";
import { importerFichier, importerPlanche, lireBloc, type ResultatImport } from "@/lib/importPlanches";
import { PLANCHES_PREPAREES } from "@/lib/planchesPreparees";

async function admin(): Promise<boolean> {
  const user = await getCurrentUser();
  return Boolean(user && estAdmin(user));
}

/** Dessine les planches manquantes (payant : environ 0,05 $ par planche). À relancer s'il en manque encore. */
export async function dessinerPlanchesAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const h = histoireParId(String(formData.get("histoire") ?? ""));
  if (!h) return;
  const style = (String(formData.get("style") ?? "") || styleDesPlanches(h)) as IllustrationStyle;
  waitUntil(
    dessinerPlanches(h, style, Date.now() + 250_000, { couvertureSeulement: formData.get("couverture") === "oui" })
      .then((r) => console.log("[planches]", h.id, r.dessinees, "dessinées", r.erreurs.join(" | ").slice(0, 300)))
      .catch((e) => console.error("[planches]", String(e).slice(0, 200))),
  );
  revalidatePath("/admin/planches");
}

/** Gratuit : retire les planches à refaire (défaut vu par l'agent, ou personnage dont la fiche a changé), jamais une planche validée. */
export async function remettreADessinerAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const h = histoireParId(String(formData.get("histoire") ?? ""));
  if (!h) return;
  const style = String(formData.get("style") ?? "") || styleDesPlanches(h);
  for (const cle of planchesARefaire(h, await lirePlanches(h.id, style))) await effacerPlanche(h.id, style, cle);
  revalidatePath("/admin/planches");
}

export async function validerPlancheAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const histoire = String(formData.get("histoire") ?? "");
  const style = String(formData.get("style") ?? "") || STYLE_DEFAUT;
  const cle = String(formData.get("cle") ?? "");
  const h = histoireParId(histoire);
  if (!h) return;
  if (cle === "*") {
    for (const k of clesPlanches(h)) await validerPlanche(histoire, style, k.cle, true);
  } else await validerPlanche(histoire, style, cle, formData.get("valide") !== "non");
  revalidatePath("/admin/planches");
}

/**
 * « Redessiner » : trois nouvelles versions de la planche, dessinées en arrière-plan
 * (environ 0,15 $). La planche en service ne bouge pas tant que l'atelier n'a pas
 * choisi une version.
 */
export async function redessinerPlancheAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const histoire = String(formData.get("histoire") ?? "");
  const style = String(formData.get("style") ?? "") || STYLE_DEFAUT;
  const cle = String(formData.get("cle") ?? "");
  const h = histoireParId(histoire);
  if (!h || !cle) return;
  waitUntil(
    dessinerVersions(h, style as IllustrationStyle, cle)
      .then((r) => console.log("[planches] trois versions", h.id, cle, r.dessinees, "dessinées", r.erreurs.join(" | ").slice(0, 300)))
      .catch((e) => console.error("[planches] trois versions", String(e).slice(0, 200))),
  );
  revalidatePath("/admin/planches");
  redirect(`/admin/planches?redessin=${encodeURIComponent(cle)}`);
}

/** Met la planche candidate en service (échange atomique, déjà validée, ancienne gardée de côté). */
export async function utiliserCandidateAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const histoire = String(formData.get("histoire") ?? "");
  const style = String(formData.get("style") ?? "") || STYLE_DEFAUT;
  const cle = String(formData.get("cle") ?? "");
  if (!histoireParId(histoire) || !cle) return;
  await utiliserCandidate(histoire, style, cle, formData.get("sens") === "dos", String(formData.get("version") ?? "candidat"));
  revalidatePath("/admin/planches");
}

/** Remet la planche gardée de côté, en un clic. */
export async function revenirAncienneAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const histoire = String(formData.get("histoire") ?? "");
  const style = String(formData.get("style") ?? "") || STYLE_DEFAUT;
  const cle = String(formData.get("cle") ?? "");
  if (!histoireParId(histoire) || !cle) return;
  await revenirAncienne(histoire, style, cle);
  revalidatePath("/admin/planches");
}

/** L'agent regarde les planches dessinées pas encore vérifiées (payant : environ 0,03 $ par planche). */
export async function verifierPlanchesAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const h = histoireParId(String(formData.get("histoire") ?? ""));
  if (!h) return;
  const style = (String(formData.get("style") ?? "") || STYLE_DEFAUT) as IllustrationStyle;
  waitUntil(
    verifierPlanches(h, style, Date.now() + 250_000, formData.get("toutes") === "oui")
      .then((n) => console.log("[planches] agent :", h.id, n, "vérifiées"))
      .catch((e) => console.error("[planches] agent", String(e).slice(0, 200))),
  );
  revalidatePath("/admin/planches");
}

/**
 * Livre de contrôle (payant, environ 0,05 $ par page) : un vrai livre de l'histoire, fait par la même chaîne
 * que pour un parent, avec une enfant d'essai (Inès, 5 ans, girafe jaune, Maman), quand toutes ses planches
 * sont validées. Il arrive dans la bibliothèque de l'administrateur : on y vérifie l'enfant et le doudou page par page.
 */
export async function livreDeControleAction(formData: FormData): Promise<void> {
  const user = await getCurrentUser();
  if (!user || !estAdmin(user)) return;
  const h = histoireParId(String(formData.get("histoire") ?? ""));
  if (!h) return;
  const style = styleDesPlanches(h);
  const { planchesPretes } = await import("@/lib/planches");
  if (!(await planchesPretes(h, style))) return;
  const { prisma } = await import("@/lib/prisma");
  const { histoireDepuisMaitresse } = await import("@/lib/maitresseGenerateur");
  const { livrer } = await import("@/lib/livraison");
  const child = await prisma.child.create({ data: { userId: user.id, firstName: "Inès", age: 5 } });
  const book = await prisma.book.create({
    data: { userId: user.id, childId: child.id, title: "Histoire en cours…", theme: h.titre, status: "generating", tier: "standard" },
  });
  const r = {
    childFirstName: "Inès",
    childAge: 5,
    mode: "theme",
    themeId: h.themeId,
    longueur: "moyenne",
    style,
    appearance: "a 5-year-old girl with long straight dark brown hair down to the shoulders, brown eyes, light olive skin",
    apercu: false,
    genre: "fille",
    extras: [
      { name: "Zaza", role: "doudou", appearance: "doudou:girafe:jaune" },
      { name: "Maman", role: "maman" },
    ],
  } as import("@/lib/storyPrompt").StoryRequest;
  waitUntil(
    (async () => {
      const story = await histoireDepuisMaitresse(h, r);
      await livrer({ bookId: book.id, req: r, portrait: null, tentative: 1 }, story);
    })().catch(async (e) => {
      console.error("[livre de contrôle]", String(e).slice(0, 200));
      await prisma.book.update({ where: { id: book.id }, data: { status: "failed", errorMessage: String(e).slice(0, 300) } });
    }),
  );
  redirect(`/bibliotheque/${book.id}`);
}

/** Importe des images dessinées sur Dreamina (gratuit) : la liste préparée, ou un bloc collé « clé adresse ». */
export async function importerPlanchesAction(formData: FormData): Promise<void> {
  if (!(await admin())) return;
  const h = histoireParId(String(formData.get("histoire") ?? ""));
  if (!h) return;
  const style = styleDesPlanches(h);
  const bloc = String(formData.get("bloc") ?? "");
  const liste = bloc.trim() ? lireBloc(bloc) : Object.entries(PLANCHES_PREPAREES[h.id] ?? {}).map(([cle, source]) => ({ cle, source }));
  // Les fiches d'abord (comme pour un dessin ici), quatre images à la fois.
  liste.sort((a, b) => Number(b.cle.startsWith("fiche:")) - Number(a.cle.startsWith("fiche:")));
  const resultats: ResultatImport[] = [];
  for (let i = 0; i < liste.length; i += 4) {
    resultats.push(...(await Promise.all(liste.slice(i, i + 4).map((x) => importerPlanche(h, style, x.cle, x.source)))));
  }
  const n = (e: ResultatImport["etat"]) => resultats.filter((r) => r.etat === e).length;
  const erreurs = resultats.filter((r) => r.etat === "erreur");
  const bilan =
    `${n("importee") + n("remplacee")} importée(s), ${n("candidate")} candidate(s) à choisir, ${n("deja")} déjà là` +
    (erreurs.length ? `, ${erreurs.length} erreur(s) : ${erreurs.slice(0, 3).map((e) => `${e.cle} (${e.detail})`).join(" ; ")}` : "");
  revalidatePath("/admin/planches");
  redirect(`/admin/planches?import=${encodeURIComponent(bilan)}#${encodeURIComponent(h.id)}`);
}

/** Importe UNE image déposée dans l'atelier (gratuit). La page envoie les fichiers un par un. */
export async function importerFichierAction(formData: FormData): Promise<ResultatImport> {
  const cle = String(formData.get("cle") ?? "");
  if (!(await admin())) return { cle, etat: "erreur", detail: "réservé aux administrateurs" };
  const h = histoireParId(String(formData.get("histoire") ?? ""));
  const fichier = formData.get("fichier");
  if (!h || !(fichier instanceof File)) return { cle, etat: "erreur", detail: "histoire ou fichier manquant" };
  const r = await importerFichier(h, styleDesPlanches(h), cle, Buffer.from(await fichier.arrayBuffer()));
  revalidatePath("/admin/planches");
  return r;
}
