/**
 * Conservation des données (RGPD) : durées limitées et suppression automatique.
 * Ces durées sont aussi affichées dans la politique de confidentialité
 * (une seule source : DUREES_CONSERVATION).
 *
 * La purge tourne chaque nuit (/api/cron/purge). Les images des livres effacés
 * sont aussi supprimées du stockage (Vercel Blob).
 */

import "server-only";
import { del } from "@vercel/blob";
import { prisma } from "./prisma";
import { getAppUrl } from "./appUrl";
import { emailAvecBouton } from "./mailer";
import { reserver } from "./idempotence";
import { storySchema } from "./storySchema";
import { migrateBookImagesToBlob } from "./bookImages";
import { getStripe } from "./stripe";

export const DUREES_CONSERVATION: { donnee: string; duree: string }[] = [
  { donnee: "Photo de l'enfant", duree: "Jamais conservée : utilisée le temps de dessiner le héros, puis oubliée." },
  { donnee: "Compte, enfants (prénom, âge) et livres", duree: "Tant que le compte est utilisé. Après 2 ans sans connexion, le compte est supprimé (un email vous prévient 30 jours avant)." },
  { donnee: "Portrait dessiné du héros (d'après la photo) et ses traits", duree: "Tant que l'enfant est dans votre compte ; effacé avec lui ou avec le compte. La photo elle-même n'est jamais conservée." },
  { donnee: "Fiche de l'enfant pour les histoires (doudou, goûts, proches)", duree: "Tant que l'enfant est dans votre compte ; effacée avec lui, avec le compte, ou dès que vous videz la fiche." },
  { donnee: "Histoire relue par notre équipe (prénoms masqués)", duree: "30 jours dans la file de relecture, puis elle n'y apparaît plus." },
  { donnee: "Livre que vous supprimez", duree: "Effacé définitivement sous 30 jours, avec ses illustrations." },
  { donnee: "Livre dont la création a échoué", duree: "Effacé sous 30 jours." },
  { donnee: "Commandes et factures", duree: "10 ans, obligation comptable (article L123-22 du Code de commerce), même si vous supprimez votre compte. Le contenu du livre n'y est pas conservé." },
  { donnee: "Email laissé sur la liste d'attente (sans compte)", duree: "6 mois." },
  { donnee: "Historique des emails d'information envoyés", duree: "12 mois." },
  { donnee: "Désinscription des emails", duree: "3 ans, pour ne plus vous écrire (recommandation de la CNIL)." },
  { donnee: "Liens de confirmation et de réinitialisation", duree: "1 à 24 heures, puis effacés." },
];

const MOIS_INACTIVITE = 24;
const JOURS_PREAVIS = 30;

/* ─── Dernière activité d'un compte ─── */

let colonnePrete: Promise<void> | null = null;
function assurerColonne(): Promise<void> {
  colonnePrete ??= prisma
    .$executeRawUnsafe(`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "lastSeenAt" TIMESTAMPTZ`)
    .then(() => undefined)
    .catch((e) => {
      colonnePrete = null;
      throw e;
    });
  return colonnePrete;
}

/** Note l'activité d'un compte (au plus une écriture par jour). */
export async function noterActivite(userId: string): Promise<void> {
  try {
    await assurerColonne();
    await prisma.$executeRaw`
      UPDATE "User" SET "lastSeenAt" = NOW()
      WHERE id = ${userId} AND ("lastSeenAt" IS NULL OR "lastSeenAt" < NOW() - INTERVAL '1 day')`;
  } catch {
    /* best-effort */
  }
}

/* ─── Images des livres dans le stockage ─── */

/** Toutes les références d'images stockées chez nous dans le contenu d'un livre. */
function referencesImages(pages: unknown): string[] {
  const refs = new Set<string>();
  const parcourir = (v: unknown) => {
    if (typeof v === "string") {
      if (v.startsWith("vblob:")) refs.add(v.slice("vblob:".length));
      else if (/^https:\/\/[^/]+\.blob\.vercel-storage\.com\//.test(v)) refs.add(v);
    } else if (Array.isArray(v)) v.forEach(parcourir);
    else if (v && typeof v === "object") Object.values(v).forEach(parcourir);
  };
  parcourir(pages);
  return [...refs];
}

/** Supprime du stockage les images de ces livres (best-effort). */
export async function supprimerImages(livres: { pages: unknown }[]): Promise<number> {
  // Les planches des histoires toutes prêtes sont partagées entre les livres : jamais supprimées ici.
  const planches = new Set(
    (await prisma.$queryRaw<{ url: string }[]>`SELECT url FROM "Planche"`.catch(() => [])).map((p) => (p.url.startsWith("vblob:") ? p.url.slice("vblob:".length) : p.url)),
  );
  const refs = livres.flatMap((l) => referencesImages(l.pages)).filter((r) => !planches.has(r));
  let n = 0;
  for (let i = 0; i < refs.length; i += 100) {
    try {
      await del(refs.slice(i, i + 100));
      n += Math.min(100, refs.length - i);
    } catch (e) {
      console.error("[conservation] suppression d'images :", String(e).slice(0, 160));
    }
  }
  return n;
}

/**
 * Commandes payées : gardées 10 ans (obligation comptable), même quand le compte est supprimé.
 * Seul ce qui sert à la comptabilité est gardé (montant, produit, date, référence Stripe, email) ;
 * le contenu du livre et les enfants sont effacés avec le compte.
 */
async function archiverCommandes(userId: string): Promise<void> {
  await prisma.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "CommandeArchivee" (id TEXT PRIMARY KEY, "stripeSessionId" TEXT, sku TEXT NOT NULL, amount INT NOT NULL, currency TEXT NOT NULL, "commandeLe" TIMESTAMPTZ NOT NULL, email TEXT, "archiveeLe" TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  );
  await prisma.$executeRaw`
    INSERT INTO "CommandeArchivee" (id, "stripeSessionId", sku, amount, currency, "commandeLe", email)
    SELECT o.id, o."stripeSessionId", o.sku, o.amount, o.currency, o."createdAt", u.email
    FROM "Order" o JOIN "User" u ON u.id = o."userId"
    WHERE o."userId" = ${userId} AND o.status = 'paid'
    ON CONFLICT (id) DO NOTHING`;
}

/** Un abonnement au Club encore actif est résilié chez Stripe avant d'effacer le compte (sinon il serait encore prélevé). */
async function resilierClub(userId: string): Promise<void> {
  const subs = await prisma.$queryRaw<{ id: string | null }[]>`
    SELECT "stripeSubscriptionId" AS id FROM "Subscription"
    WHERE "userId" = ${userId} AND status NOT IN ('canceled', 'incomplete_expired')`.catch(() => []);
  for (const s of subs) if (s.id) await getStripe().subscriptions.cancel(s.id);
}

/** Supprime un compte et toutes ses données, images comprises (les commandes payées sont archivées). */
export async function supprimerCompte(userId: string): Promise<void> {
  await resilierClub(userId);
  await archiverCommandes(userId);
  const livres = await prisma.book.findMany({ where: { userId }, select: { pages: true } });
  // Portraits dessinés des héros (supprimés avec le compte, images comprises).
  const heros = await prisma.$queryRaw<{ portrait: string }[]>`SELECT portrait FROM "Heros" WHERE "userId" = ${userId}`.catch(() => []);
  await prisma.user.delete({ where: { id: userId } });
  await supprimerImages([...livres, ...heros.map((h) => ({ pages: h.portrait }))]);
}

/* ─── Purge quotidienne ─── */

export async function purger(): Promise<Record<string, number>> {
  const bilan: Record<string, number> = {};
  const compter = async (nom: string, f: () => Promise<number>) => {
    try {
      bilan[nom] = await f();
    } catch (e) {
      bilan[nom] = -1;
      console.error(`[conservation] ${nom} :`, String(e).slice(0, 200));
    }
  };

  // Anciens livres dont les images sont encore dans la base (jusqu'à 10 Mo chacun) :
  // déplacées vers le stockage, 5 par nuit. Accélère leur ouverture et leurs PDF.
  await compter("livresAlleges", async () => {
    const lourds = await prisma.$queryRaw<{ id: string }[]>`
      SELECT id FROM "Book" WHERE "deletedAt" IS NULL AND octet_length(pages::text) > 500000 LIMIT 5`;
    for (const { id } of lourds) {
      const b = await prisma.book.findUnique({ where: { id }, select: { pages: true } });
      const st = storySchema.safeParse(b?.pages);
      if (st.success) await migrateBookImagesToBlob(id, st.data);
    }
    return lourds.length;
  });

  await compter("jetonsExpires", async () => (await prisma.verificationToken.deleteMany({ where: { expires: { lt: new Date() } } })).count);

  // Livres supprimés depuis 30 jours, ou dont la création a échoué depuis 30 jours.
  await compter("livresEffaces", async () => {
    const limite = new Date(Date.now() - 30 * 86400_000);
    const cibles = await prisma.book.findMany({
      where: {
        OR: [{ deletedAt: { lt: limite } }, { status: "failed", createdAt: { lt: limite } }],
      },
      select: { id: true, pages: true, orders: { where: { status: "paid" }, select: { id: true }, take: 1 } },
      take: 200,
    });
    const sansCommande = cibles.filter((b) => b.orders.length === 0);
    const avecCommande = cibles.filter((b) => b.orders.length > 0 && b.pages !== null);
    await supprimerImages(cibles);
    if (sansCommande.length) await prisma.book.deleteMany({ where: { id: { in: sansCommande.map((b) => b.id) } } });
    // Livre payé puis supprimé : on garde la commande (comptabilité) mais plus le contenu.
    for (const b of avecCommande) {
      await prisma.$executeRaw`UPDATE "Book" SET pages = NULL, title = 'Livre supprimé' WHERE id = ${b.id}`;
    }
    return cibles.length;
  });

  await compter("listeAttente", async () =>
    prisma.$executeRaw`
      DELETE FROM "Waitlist" w
      WHERE w."createdAt" < NOW() - INTERVAL '6 months'
        AND NOT EXISTS (SELECT 1 FROM "User" u WHERE lower(u.email) = lower(w.email))`.catch(() => 0),
  );
  await compter("historiqueEmails", async () => prisma.$executeRaw`DELETE FROM "EnvoiCampagne" WHERE "envoyeLe" < NOW() - INTERVAL '12 months'`.catch(() => 0));
  await compter("desinscriptions", async () => prisma.$executeRaw`DELETE FROM "Desinscrit" WHERE "le" < NOW() - INTERVAL '3 years'`.catch(() => 0));
  await compter("jetonsTraitement", async () => prisma.$executeRaw`DELETE FROM "Traitement" WHERE "creeLe" < NOW() - INTERVAL '90 days'`.catch(() => 0));
  // File de relecture (qualité) : une histoire livrée la quitte après 30 jours.
  await compter("fileRelecture", async () =>
    prisma.$executeRaw`
      UPDATE "Book" SET pages = jsonb_set(pages::jsonb, '{qualite,aRevoir}', 'false'::jsonb)
      WHERE pages->'qualite'->>'aRevoir' = 'true' AND "errorMessage" IS DISTINCT FROM '__en_relecture__'
        AND "createdAt" < NOW() - INTERVAL '30 days'`.catch(() => 0),
  );
  await compter("demandesAvis", async () => prisma.$executeRaw`DELETE FROM "ReviewRequest" WHERE "sentAt" < NOW() - INTERVAL '12 months'`.catch(() => 0));

  // Comptes inactifs : préavis à 23 mois, suppression 30 jours après le préavis.
  await assurerColonne();
  await compter("preavisInactivite", async () => {
    const cibles = await prisma.$queryRaw<{ id: string; email: string }[]>`
      SELECT id, email FROM "User"
      WHERE COALESCE("lastSeenAt", "createdAt") < NOW() - make_interval(months => ${MOIS_INACTIVITE}) + make_interval(days => ${JOURS_PREAVIS})
      LIMIT 50`;
    let n = 0;
    for (const u of cibles) {
      if (!(await reserver(`preavis-inactivite:${u.id}`))) continue;
      await emailAvecBouton(
        u.email,
        "Votre compte Encore une histoire sera supprimé dans 30 jours",
        "On garde la bibliothèque de votre enfant ?",
        "Vous ne vous êtes pas connecté(e) depuis près de 2 ans. Pour protéger vos données, votre compte et vos livres seront supprimés dans 30 jours. Pour les garder, il suffit de vous reconnecter.",
        `${getAppUrl()}/connexion`,
        "Garder mon compte",
      );
      n++;
    }
    return n;
  });
  await compter("comptesInactifsSupprimes", async () => {
    const cibles = await prisma.$queryRaw<{ id: string }[]>`
      SELECT u.id FROM "User" u
      JOIN "Traitement" t ON t.cle = 'preavis-inactivite:' || u.id
      WHERE COALESCE(u."lastSeenAt", u."createdAt") < NOW() - make_interval(months => ${MOIS_INACTIVITE})
        AND t."creeLe" < NOW() - make_interval(days => ${JOURS_PREAVIS})
      LIMIT 20`;
    for (const u of cibles) await supprimerCompte(u.id);
    return cibles.length;
  });
  // Un compte revenu après le préavis : on efface le préavis (il en recevra un nouveau dans 2 ans).
  await compter("preavisAnnules", async () =>
    prisma.$executeRaw`
      DELETE FROM "Traitement" t USING "User" u
      WHERE t.cle = 'preavis-inactivite:' || u.id
        AND COALESCE(u."lastSeenAt", u."createdAt") > t."creeLe"`.catch(() => 0),
  );

  return bilan;
}
