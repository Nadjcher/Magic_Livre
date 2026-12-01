/**
 * Essai de livre (administrateur) : portrait + couverture + 4 pages par le vrai chemin du site, avec la photo
 * d'exemple, puis le jugement du vérificateur. Payant (~0,50 $), lancé seulement par le bouton.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { estAdmin } from "@/lib/rateLimit";
import { enCours as essaiEnCours, lireEssai } from "@/lib/essaiLivre";
import { lancerEssaiAction } from "@/app/actions/essai";

export const metadata: Metadata = { title: "Essai de livre", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export const maxDuration = 300;

function Grille({ titre, images }: { titre: string; images: { nom: string; src: string | null | undefined }[] }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl">{titre}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((x) => (
          <figure key={x.nom} className="space-y-1">
            <figcaption className="text-sm text-magique-texteClair">{x.nom}</figcaption>
            {x.src ? (
              <a href={x.src} target="_blank" rel="noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.src} alt={x.nom} className="w-full rounded-lg" />
              </a>
            ) : (
              <div className="flex aspect-square items-center justify-center rounded-lg bg-white/[0.05] text-sm">pas d'image</div>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

export default async function EssaiPage() {
  const user = await getCurrentUser();
  if (!user || !estAdmin(user.email)) notFound();
  const e = await lireEssai();
  const enCours = essaiEnCours(e);
  const cout = e && e.avant !== undefined && e.apres !== undefined ? Math.max(0, e.apres - e.avant) : null;
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {enCours && <meta httpEquiv="refresh" content="20" />}
      <header className="space-y-2">
        <h1 className="text-3xl">Essai de livre</h1>
        <p className="text-magique-texteClair">
          Le portrait, la couverture et 4 pages des Trois Petits Cochons, dessinés exactement comme pour un parent (avec la photo
          d'exemple du site), puis jugés par le vérificateur, qui fait refaire les images fautives. Coût : environ 0,50 $.
        </p>
      </header>
      <div className="flex flex-wrap gap-3">
        <form action={lancerEssaiAction}>
          <input type="hidden" name="mode" value="complet" />
          <button className="btn-primaire" disabled={enCours}>
            {enCours ? "Essai en cours…" : "Essai complet : une vraie histoire + couverture et 3 pages (environ 0,80 $, 1 $ au plus)"}
          </button>
        </form>
        <form action={lancerEssaiAction}>
          <input type="hidden" name="mode" value="images" />
          <button className="btn-secondaire" disabled={enCours}>
            Essai des images seules, texte fixe de 4 pages (environ 0,50 $)
          </button>
        </form>
      </div>
      {e && (
        <p className="carte text-base">
          {e.statut === "ecriture" && "Écriture de l'histoire par l'autrice du site (1 à 3 minutes). La page se recharge toute seule."}
          {e.statut === "relecture" && "La relectrice note l'histoire et la fait réécrire si besoin (1 à 3 minutes). La page se recharge toute seule."}
          {e.statut === "dessin" && "Dessin du portrait et des pages en cours (2 à 3 minutes). La page se recharge toute seule."}
          {e.statut === "controle" && "Le vérificateur juge les images et fait refaire les fautives (2 à 4 minutes). La page se recharge toute seule."}
          {e.statut === "fini" && `Terminé. Coût réel de l'essai : ${cout?.toFixed(2) ?? "?"} $.`}
          {e.statut === "erreur" && `L'essai s'est arrêté : ${e.erreur}. Coût : ${cout?.toFixed(2) ?? "?"} $.`}
          {!["fini", "erreur"].includes(e.statut) && !enCours && " (Cet essai semble bloqué : vous pouvez en relancer un.)"}
        </p>
      )}
      {e?.texte && (
        <section className="carte space-y-3">
          <h2 className="text-2xl">{e.texte.titre}</h2>
          {e.texte.qualite && (
            <div className="space-y-1 text-sm">
              <p>
                <strong>La relectrice :</strong> {e.texte.qualite.total ?? "?"}/{e.texte.qualite.max ?? "?"}
                {e.texte.qualite.accepte ? " — acceptée" : " — refusée"}
                {e.texte.qualite.eliminatoire ? ` (motif : ${e.texte.qualite.eliminatoire})` : ""}
                {e.texte.qualite.reecrit ? " — réécrite après relecture" : ""}
              </p>
              {Object.entries(e.texte.qualite.notes ?? {}).map(([k, n]) => (
                <p key={k} className="text-magique-texteClair">
                  {k} : {n}/5 — {e.texte?.qualite?.justifications?.[k] ?? ""}
                </p>
              ))}
            </div>
          )}
          <ol className="list-decimal space-y-2 pl-6">
            {e.texte.pages.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </section>
      )}
      {e?.bilan && (
        <section className="carte space-y-2">
          <h2 className="text-xl">Ce que le vérificateur a dit</h2>
          <p className="whitespace-pre-wrap text-sm">{e.bilan}</p>
        </section>
      )}
      {e?.avantControle && (
        <Grille
          titre="Avant le vérificateur (premier dessin)"
          images={[
            { nom: "Portrait", src: e.avantControle.portrait },
            { nom: "Fiche du héros", src: e.avantControle.fiche },
            { nom: "Couverture", src: e.avantControle.couverture },
            ...e.avantControle.pages.map((src, i) => ({ nom: `Page ${i + 1}`, src })),
          ]}
        />
      )}
      {e?.apresControle && (
        <Grille
          titre="Après le vérificateur (ce que le parent recevrait)"
          images={[{ nom: "Couverture", src: e.apresControle.couverture }, ...e.apresControle.pages.map((src, i) => ({ nom: `Page ${i + 1}`, src }))]}
        />
      )}
    </div>
  );
}
