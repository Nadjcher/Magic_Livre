"use server";

/**
 * Server Actions : création et suppression de livres.
 *
 * La création applique l'ensemble des règles non négociables :
 *  - consentement parental obligatoire ;
 *  - validation de la saisie (Zod) ;
 *  - refus des personnages protégés et filtre de contenu sur l'entrée ;
 *  - limite quotidienne par utilisateur ;
 *  - génération serveur + filtre de contenu sur la sortie.
 */

import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { aUnApercuNonAchete, plafondGratuitAtteint, noterLivreGratuit } from "@/lib/apercu";
import { lireFiche } from "@/lib/ficheEnfant";
import { lirePhoto } from "@/lib/photo";
import { herosValide, lireHeros, lireHerosParId, refHeros, validerHeros } from "@/lib/heros";
import { waitUntil } from "@vercel/functions";
import { getCurrentUser, hasParentalConsent } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { childSchema, createBookSchema, checkUserText, extraSchema } from "@/lib/validation";
import { env } from "@/lib/env";
import { findFormat, formatsPourAge } from "@/lib/bookFormats";
import { checkDailyBookLimit, estAdmin } from "@/lib/rateLimit";
import { generateStory } from "@/lib/storyGenerator";
import { lancerRelecture, livrer } from "@/lib/livraison";
import { describeChildFromPhoto } from "@/lib/illustration";
import { HISTOIRES_INVENTEES, findThemeById, reserveClub, themeOuvert } from "@/lib/themes";
import { getAbonnement, inclureLivre } from "@/lib/subscription";
import type { LongueurKey } from "@/lib/validation";
import { STYLE_DEFAUT, styleOuvert, stylesPourAge, type IllustrationStyle } from "@/lib/style_config";
import { livreInclusClub, maitressePour } from "@/lib/histoiresMaitresses";
import { VENTE_EXTRAS } from "@/lib/products";
import type { Story } from "@/lib/storySchema";
import { histoireDepuisMaitresse } from "@/lib/maitresseGenerateur";

export interface CreateBookResult {
  ok: boolean;
  message: string;
  /** Identifiant du livre créé (même en cas d'échec de génération). */
  bookId?: string;
}

type Photo = { base64: string; mime: string };

/**
 * Lit une photo envoyée en data URL et la RÉ-ENCODE côté serveur : on vérifie
 * que c'est une vraie image (pas seulement son type déclaré), on la limite à
 * 1 024 px et on supprime TOUTES ses métadonnées (EXIF : position GPS, date,
 * appareil). La photo n'est jamais enregistrée.
 */

type ExtraInput = { name: string; role: string; appearance?: string; photo?: Photo };

export async function createBook(formData: FormData): Promise<CreateBookResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: "Vous devez être connecté." };

  // Règle non négociable : pas de création sans consentement parental. Il peut
  // être donné dans le formulaire lui-même (case cochée), enregistré avec sa date
  // et la version des CGU.
  if (!hasParentalConsent(user)) {
    if (formData.get("consent") !== "on") {
      return {
        ok: false,
        message: "Cochez la case de consentement parental pour créer le livre.",
      };
    }
    await prisma.user.update({
      where: { id: user.id },
      data: { parentalConsentAt: new Date(), termsVersion: env.termsVersion() },
    });
  }

  // Nouvel enfant saisi directement dans le formulaire (prénom + âge).
  if (String(formData.get("childId") ?? "") === "nouveau") {
    const nouveau = childSchema.safeParse({
      firstName: String(formData.get("newChildName") ?? ""),
      age: Number(formData.get("newChildAge")),
    });
    if (!nouveau.success) return { ok: false, message: nouveau.error.issues[0]?.message ?? "Prénom ou âge invalide." };
    const verif = checkUserText(nouveau.data.firstName);
    if (!verif.ok) return { ok: false, message: verif.message };
    const deja = await prisma.child.findFirst({
      where: { userId: user.id, firstName: nouveau.data.firstName, age: nouveau.data.age },
      select: { id: true },
    });
    const enfant = deja ?? (await prisma.child.create({ data: { userId: user.id, firstName: nouveau.data.firstName, age: nouveau.data.age }, select: { id: true } }));
    formData.set("childId", enfant.id);
  }

  const parsed = createBookSchema.safeParse({
    childId: String(formData.get("childId") ?? ""),
    mode: String(formData.get("mode") ?? ""),
    themeId: formData.get("themeId") ? String(formData.get("themeId")) : undefined,
    prompt: formData.get("prompt") ? String(formData.get("prompt")) : undefined,
    longueur: String(formData.get("longueur") ?? ""),
    format: formData.get("format") ? String(formData.get("format")) : undefined,
    style: formData.get("style") ? String(formData.get("style")) : undefined,
    appearance: formData.get("appearance")
      ? String(formData.get("appearance"))
      : undefined,
  });

  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Saisie invalide." };
  }
  const input = parsed.data;

  // Vérifie l'aventure libre (personnages protégés + filtre de contenu).
  if (input.mode === "libre" && input.prompt) {
    const check = checkUserText(input.prompt);
    if (!check.ok) return { ok: false, message: check.message };
  }

  // Détermine l'apparence du héros : description saisie, ou extraite d'une photo
  // optionnelle via vision (la photo n'est NI stockée NI mise dans le livre).
  const appearance = input.appearance ?? "";
  if (appearance.length > 0) {
    const check = checkUserText(appearance);
    if (!check.ok) return { ok: false, message: check.message };
  }
  // Photo de référence : utilisée uniquement pour dessiner un héros ressemblant,
  // envoyée au modèle d'image au moment de la génération, puis JAMAIS stockée.
  const photoRef = await lirePhoto(formData.get("photo"));

  // Autres personnages (famille, doudou, animal) : jusqu'à 3.
  const extras: ExtraInput[] = [];
  for (let i = 0; i < 3; i++) {
    const nom = String(formData.get(`extra_${i}_name`) ?? "").trim();
    if (!nom) continue;
    const e = extraSchema.safeParse({
      name: nom,
      role: String(formData.get(`extra_${i}_role`) ?? ""),
      appearance: String(formData.get(`extra_${i}_appearance`) ?? "").trim() || undefined,
    });
    if (!e.success) return { ok: false, message: e.error.issues[0]?.message ?? "Personnage invalide." };
    for (const t of [e.data.name, e.data.appearance].filter((x): x is string => Boolean(x))) {
      const check = checkUserText(t);
      if (!check.ok) return { ok: false, message: check.message };
    }
    extras.push({ ...e.data, photo: await lirePhoto(formData.get(`extra_${i}_photo`)) });
  }


  // Le mot du parent (dédicace) et les mots de l'enfant (ses réponses aux trois questions) : facultatifs,
  // courts, passés au même filtre que le reste de la saisie.
  const court = (cle: string, max: number) => String(formData.get(cle) ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  const dedicaceTexte = court("dedicace", 280);
  const dedicaceSignature = court("signature", 40);
  const motsEnfant = { compagnon: court("mot_compagnon", 80), peur: court("mot_peur", 80), rire: court("mot_rire", 80) };
  for (const t of [dedicaceTexte, dedicaceSignature, motsEnfant.compagnon, motsEnfant.peur, motsEnfant.rire].filter(Boolean)) {
    const check = checkUserText(t);
    if (!check.ok) return { ok: false, message: check.message };
  }
  const aDesMots = Boolean(motsEnfant.compagnon || motsEnfant.peur || motsEnfant.rire);

  // Vérifie que l'enfant appartient bien à l'utilisateur.
  const child = await prisma.child.findFirst({
    where: { id: input.childId, userId: user.id },
  });
  if (!child) return { ok: false, message: "Enfant introuvable." };

  // Toutes les histoires se font dans tous les styles (une histoire toute prête en 3D part de ses planches).
  if (!input.style) input.style = STYLE_DEFAUT;
  // Seuls les thèmes qui ont une histoire validée sont proposés (les administrateurs peuvent tout tester).
  const { histoiresPretes } = await import("@/lib/planches");
  if (input.mode === "theme" && !themeOuvert(input.themeId, child.age, await histoiresPretes()) && !estAdmin(user)) {
    return { ok: false, message: HISTOIRES_INVENTEES ? "Cette histoire arrive bientôt. Choisissez-en une autre, ou racontez votre idée." : "Cette histoire arrive bientôt. Choisissez-en une autre." };
  }
  if (input.mode === "libre" && !HISTOIRES_INVENTEES && !estAdmin(user)) {
    return { ok: false, message: "Pour l'instant, nous proposons seulement nos histoires toutes prêtes. Choisissez-en une." };
  }
  // Une histoire toute prête ne se fabrique qu'avec TOUTES ses planches validées (sinon ses images ne
  // pourraient pas être faites : le livre serait retenu). Le parent est prévenu avant, l'atelier aussi.
  const prete = input.mode === "theme" ? maitressePour(input.themeId, child.age) : null;
  // Le texte d'une histoire toute prête s'accorde (il/elle) : on ne devine jamais, le parent le dit.
  if (prete && formData.get("genre") !== "fille" && formData.get("genre") !== "garcon") {
    return { ok: false, message: `Indiquez si ${child.firstName} est une fille ou un garçon (étape « Le héros ») : le texte de cette histoire s'accorde avec.` };
  }
  // Ses planches (en 3D) ne servent qu'en 3D : dans un autre style, ses images sont dessinées pour ce livre.
  if (prete && input.style === STYLE_DEFAUT && !estAdmin(user)) {
    const { planchesPretes } = await import("@/lib/planches");
    if (!(await planchesPretes(prete, STYLE_DEFAUT))) {
      const { alerterAdmin } = await import("@/lib/notifications");
      await alerterAdmin(
        "une histoire toute prête est demandée mais ses planches ne sont pas toutes validées",
        `« ${prete.id} » : validez ses planches dans l'atelier (/admin/planches). En attendant, les parents ne peuvent pas la créer.`,
      ).catch(() => undefined);
      return { ok: false, message: "Cette histoire est en cours de préparation. Choisissez-en une autre, ou racontez votre idée." };
    }
  }
  // Seuls les styles validés au test d'entrée sont proposés (les administrateurs peuvent tout tester).
  if (!styleOuvert(input.style) && !estAdmin(user)) {
    return { ok: false, message: "Ce style arrive bientôt. Choisissez-en un autre." };
  }
  // Le style de dessin doit convenir à l'âge (pas de manga pour un tout-petit).
  if (!stylesPourAge(child.age).includes(input.style as IllustrationStyle)) {
    return { ok: false, message: "Ce style de dessin n'est pas proposé pour cet âge. Choisissez-en un autre." };
  }
  // Héros validé par le parent (« Est-ce bien votre enfant ? »), ou déjà validé
  // pour cet enfant et ce style : les pages sont dessinées avec lui, sans photo.
  let herosRetenu: { id: string; traits: string } | null = null;
  const herosId = String(formData.get("herosId") ?? "");
  if (herosId) {
    const h = await lireHeros(herosId, user.id);
    if (h && h.style === input.style) {
      const traits = String(formData.get("herosTraits") ?? h.traits).replace(/\s+/g, " ").trim().slice(0, 240);
      if (traits) {
        const check = checkUserText(traits);
        if (!check.ok) return { ok: false, message: check.message };
      }
      await validerHeros(h.id, user.id, child.id, traits);
      herosRetenu = { id: h.id, traits };
    }
  }
  if (!herosRetenu && !photoRef) {
    const h = await herosValide(child.id, input.style);
    if (h) herosRetenu = { id: h.id, traits: h.traits };
  }


  // Le type de livre doit convenir à l'âge de l'enfant.
  if (!formatsPourAge(child.age).some((f) => f.id === input.format)) {
    const f = findFormat(input.format);
    return {
      ok: false,
      message: `« ${f?.label ?? "Ce format"} » est prévu pour les ${f?.ageMin}–${f?.ageMax} ans. Choisissez un autre type de livre.`,
    };
  }

  // Anti-abus : tant que l'adresse email n'est pas confirmée, un seul livre
  // (sinon, des comptes jetables pourraient générer des livres en masse).
  if (!user.emailVerified && !estAdmin(user)) {
    const deja = await prisma.book.count({ where: { userId: user.id } });
    if (deja >= 1) {
      return {
        ok: false,
        message:
          "Confirmez votre adresse email pour créer d'autres livres : cliquez sur le lien reçu par email (ou renvoyez-le depuis « Mon compte »).",
      };
    }
  }

  // Abonnement Club : grands classiques réservés, livres inclus, premium (Club+).
  const abonnement = await getAbonnement(user.id);

  // Limite quotidienne pour contrôler les coûts (sauf livres inclus dans le Club,
  // déjà plafonnés par le quota mensuel : un membre peut recevoir sa sélection d'un coup).
  // Livre gratuit (ni Club, ni admin) : un aperçu, dans la limite du plafond du jour.
  // Le Club comprend les histoires toutes prêtes (écrites et dessinées une fois pour toutes : peu
  // coûteuses à fabriquer). Un livre sur mesure (idée libre, thème écrit par l'IA, grand classique)
  // n'est pas compris : même pour un membre, il se lit gratuitement puis s'achète à l'unité.
  const inclusClub = livreInclusClub(abonnement, input.mode, input.themeId, child.age);
  const gratuit = !inclusClub && !estAdmin(user);
  if (!inclusClub) {
    const limit = await checkDailyBookLimit(user.id, user);
    if (!limit.allowed) return { ok: false, message: limit.message };
  }
  if (gratuit && (await plafondGratuitAtteint())) {
    return {
      ok: false,
      message:
        "Victimes de notre succès : tous les livres gratuits du jour sont partis ! Revenez demain matin : de nouveaux livres gratuits vous attendent.",
    };
  }
  if (input.mode === "theme" && reserveClub(findThemeById(input.themeId)) && !abonnement.actif && !estAdmin(user)) {
    return { ok: false, message: "Les grands classiques revisités sont réservés aux membres du Club." };
  }

  // Détermine un thème lisible pour l'affichage.
  const theme =
    input.mode === "theme"
      ? findThemeById(input.themeId)?.titre ?? "Histoire personnalisée"
      : "Aventure personnalisée";

  // Édition choisie : premium = illustrations haut de gamme + prix supérieur.
  // (L'édition premium n'est plus proposée tant que son coût n'est pas mesuré : VENTE_EXTRAS.)
  // Tant que l'édition premium n'est pas vendue, aucun livre ne passe en premium, abonnement Club+ compris
  // (sinon chaque essai coûte presque deux fois plus cher en dessins).
  const premium = VENTE_EXTRAS && (abonnement.premium || formData.get("premium") === "on" || formData.get("premium") === "true");

  // Un seul livre gratuit par compte, tant qu'il n'est pas acheté.
  // (Un membre du Club y est soumis aussi pour un livre sur mesure, qui n'est pas compris dans son abonnement.)
  const seraApercu = !estAdmin(user) && !inclusClub;
  if (seraApercu && (await aUnApercuNonAchete(user.id))) {
    return {
      ok: false,
      message:
        "Vous avez déjà votre livre gratuit. Pour en créer un nouveau, gardez d'abord celui-ci (PDF ou livre relié).",
    };
  }

  // Crée le livre en statut « generating ».
  const book = await prisma.book.create({
    data: {
      userId: user.id,
      childId: child.id,
      title: "Histoire en cours…",
      theme,
      status: "generating",
      tier: premium ? "premium" : "standard",
    },
  });
  const inclus = inclusClub ? await inclureLivre(user.id, book.id, abonnement) : false;
  const apercu = !inclus && !estAdmin(user);
  if (apercu) await noterLivreGratuit(book.id);

  // La génération (1 à 3 minutes) tourne EN ARRIÈRE-PLAN sur le serveur : on
  // répond tout de suite avec l'identifiant du livre. Fermer l'onglet, changer
  // d'application ou perdre le réseau n'interrompt donc plus la création ; la
  // page du livre se met à jour toute seule quand il est prêt.
  waitUntil(
    genererEtEnregistrer(book.id, {
      childFirstName: child.firstName,
      childAge: child.age,
      mode: input.mode,
      themeId: input.themeId,
      prompt: input.prompt,
      longueur: input.longueur as LongueurKey,
      style: input.style as IllustrationStyle,
      appearance,
      // La vraie photo accompagne aussi un héros validé : c'est elle qui donne la ressemblance
      // sur chaque page (le portrait dessiné n'est qu'une copie). Jamais enregistrée.
      photo: photoRef,
      herosId: herosRetenu?.id,
      premium,
      apercu,
      format: input.format,
      extras,
      childId: child.id,
      fiche: await lireFiche(child.id),
      genre: formData.get("genre") === "fille" ? "fille" : formData.get("genre") === "garcon" ? "garcon" : undefined,
      // Les mots de l'enfant n'entrent que dans une histoire écrite pour lui (une histoire toute prête ne change pas).
      motsEnfant: aDesMots && !prete ? motsEnfant : undefined,
    }, {
      ...(dedicaceTexte ? { dedicace: { texte: dedicaceTexte, ...(dedicaceSignature ? { signature: dedicaceSignature } : {}) } } : {}),
      ...(aDesMots && !prete ? { imaginePar: child.firstName } : {}),
    }),
  );

  revalidatePath("/bibliotheque");
  return {
    ok: true,
    message: inclus
      ? "La création a commencé. Ce livre est inclus dans votre abonnement."
      : "La création de votre livre a commencé.",
    bookId: book.id,
  };
}

type GenerationInput = Omit<Parameters<typeof generateStory>[0], "appearance" | "extras"> & {
  appearance: string;
  extras: ExtraInput[];
};

/** Sujet de la photo, pour la description d'apparence. */
function sujetPhoto(role: string): string {
  if (role === "doudou") return "plush toy";
  if (role === "animal de compagnie") return "pet animal";
  if (["maman", "papa", "mamie", "papi"].includes(role)) return "adult person";
  return "child";
}

/**
 * Génère le livre puis enregistre le résultat (« ready » ou « failed »).
 * Ne jette jamais : toute erreur inattendue marque le livre « failed » pour que
 * l'utilisateur ne reste pas bloqué devant un livre « en cours » éternel.
 */
async function genererEtEnregistrer(bookId: string, req: GenerationInput, complement: Partial<Story> = {}): Promise<void> {
  try {
    // Héros validé : son portrait sert d'ancre à toutes les pages, ses traits sont imposés.
    const heros = req.herosId ? await lireHerosParId(req.herosId) : null;
    const portraitHeros = heros ? await refHeros(heros) : null;
    let appearance = heros?.traits || req.appearance;
    // Photo sans description : on décrit le visage (vision) pour renforcer la
    // ressemblance. Best-effort. La photo n'est jamais stockée.
    if (req.photo && appearance.length === 0) {
      appearance = await describeChildFromPhoto(req.photo);
    }

    // Apparence des autres personnages : décrite depuis leur photo (jamais stockée).
    const extras = await Promise.all(
      req.extras.map(async (e) => ({
        name: e.name,
        role: e.role,
        appearance:
          e.appearance ?? (e.photo ? await describeChildFromPhoto(e.photo, sujetPhoto(e.role)) : undefined),
        // La vraie photo suit jusqu'au dessin de sa fiche (ressemblance) ; jamais enregistrée.
        photo: e.photo ?? undefined,
      })),
    );

    // Étape 1 : le texte (enregistré tout de suite, le livre reste « en cours »).
    const reqGeneration = {
      ...req,
      appearance: appearance.length > 0 ? appearance : undefined,
      extras: extras.map((e) => ({ ...e, appearance: e.appearance || undefined })),
    };
    // Histoire maîtresse (écrite et validée une fois pour toutes) : on la personnalise
    // sans la réécrire, et elle part directement à l'illustration (pas de relecture).
    const maitresse = req.mode === "theme" ? maitressePour(req.themeId, req.childAge) : null;
    if (maitresse) {
      const story = await histoireDepuisMaitresse(maitresse, reqGeneration);
      await livrer({ bookId, req: reqGeneration, portrait: portraitHeros ?? null, complement, tentative: 1 }, story);
      return;
    }

    const result = await generateStory(reqGeneration, { illustrer: false, relire: false });

    if (!result.ok) {
      await prisma.book.update({
        where: { id: bookId },
        data: { status: "failed", errorMessage: result.message },
      });
      return;
    }

    // Étape 2 : livraison (illustrations dans une nouvelle exécution), ou nouvelle
    // génération / relecture humaine si la relecture a trouvé un motif éliminatoire.
    await lancerRelecture(
      { bookId, req: { ...reqGeneration, extras: reqGeneration.extras }, portrait: portraitHeros ?? result.portrait ?? null, complement, tentative: 1 },
      result.story,
    );
  } catch (e) {
    console.error("[livre] génération interrompue", bookId, String(e).slice(0, 300));
    await prisma.book
      .update({
        where: { id: bookId },
        data: {
          status: "failed",
          errorMessage: "La création a été interrompue. Supprimez ce livre et réessayez.",
        },
      })
      .catch(() => undefined);
  }
}

export async function deleteBook(bookId: string): Promise<{ ok: boolean; message: string }> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: "Vous devez être connecté." };

  const book = await prisma.book.findFirst({
    where: { id: bookId, userId: user.id, deletedAt: null },
  });
  if (!book) return { ok: false, message: "Livre introuvable." };

  // Suppression logique.
  await prisma.book.update({
    where: { id: bookId },
    data: { deletedAt: new Date() },
  });

  revalidatePath("/bibliotheque");
  return { ok: true, message: "Livre supprimé." };
}
