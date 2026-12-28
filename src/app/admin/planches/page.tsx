/**
 * Atelier des planches : chaque histoire toute prête est dessinée une fois
 * (enfant et doudou neutres), validée ici, puis seuls l'enfant et le doudou
 * sont retouchés pour chaque livre.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { estAdmin } from "@/lib/rateLimit";
import { HISTOIRES_MAITRESSES, styleDesPlanches } from "@/lib/histoiresMaitresses";
import { HISTOIRES_UNIVERS } from "@/lib/histoiresUnivers";
import { universParId } from "@/lib/univers";
import { findThemeById } from "@/lib/themes";
import { derniersLivres, etatPlanches, lirePlanches, planchesARefaire, statsRefaites } from "@/lib/planches";
import { aImporter } from "@/lib/importPlanches";
import { PLANCHES_PREPAREES } from "@/lib/planchesPreparees";
import ImportFichiersPlanches from "@/components/ImportFichiersPlanches";
import { importerPlanchesAction, livreDeControleAction, dessinerPlanchesAction, redessinerPlancheAction, remettreADessinerAction, revenirAncienneAction, utiliserCandidateAction, validerPlancheAction, verifierPlanchesAction } from "@/app/actions/planches";

export const metadata: Metadata = { title: "Planches", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
// Le dessin des planches tourne en arrière-plan depuis cette page (jusqu'à 5 minutes).
export const maxDuration = 300;

export default async function PlanchesPage(props: { searchParams: Promise<{ redessin?: string; import?: string }> }) {
  const { redessin, import: bilanImport } = await props.searchParams;
  const user = await getCurrentUser();
  if (!user || !estAdmin(user)) notFound();
  // Chaque histoire a ses planches dans un seul style : la 3D, ou celui de son univers.
  const histoires = await Promise.all(
    [...HISTOIRES_MAITRESSES, ...HISTOIRES_UNIVERS].map(async (h) => {
      const style = styleDesPlanches(h);
      const aRefaire = planchesARefaire(h, await lirePlanches(h.id, style));
      return { h, style, aRefaire, etat: await etatPlanches(h, style), stats: await statsRefaites(h.id, style), livres: await derniersLivres(h.id), preparees: await aImporter(h, style, PLANCHES_PREPAREES[h.id] ?? {}) };
    }),
  );

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      {/* Confirmation visible après « Oui, effacer et redessiner » */}
      {redessin && (
        <p role="status" className="rounded-2xl border-2 border-emerald-300 bg-emerald-900/40 p-4 text-base font-semibold">
          ✓ C'est parti : trois nouvelles versions de {redessin === "couverture" ? "la couverture" : `la planche « ${redessin} »`} sont en cours de
          dessin. La planche actuelle reste en service. Rechargez cette page dans 2 à 3 minutes : les trois versions s'affichent en haut de
          l'histoire, regardez-les en grand et choisissez la meilleure.
        </p>
      )}
      {bilanImport && (
        <p role="status" className="rounded-2xl border-2 border-emerald-300 bg-emerald-900/40 p-4 text-base font-semibold">
          Import des images Dreamina : {bilanImport}. Regardez chaque planche en grand avant de la valider.
        </p>
      )}
      <header className="space-y-2">
        <h1 className="text-3xl">Planches des histoires</h1>
        <p className="text-magique-texteClair">
          Chaque page est dessinée une seule fois, avec un enfant et un doudou « neutres ». Une fois toutes les planches
          validées, chaque livre ne retouche plus que l'enfant et son doudou (environ 0,05 $ par page). Tant qu'il manque une
          planche validée, les livres de cette histoire sont dessinés comme avant.
        </p>
      </header>

      {histoires.map(({ h, style, aRefaire, etat, stats, livres, preparees }) => (
        <section key={h.id} id={h.id} className="carte space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl">
                {h.univers ? `Univers ${universParId(h.univers)?.nom} (pas encore proposé aux parents)` : findThemeById(h.themeId)?.titre ?? h.themeId} — <span className="italic">{h.titre.replace(" {de_prenom}", "").replace("{prenom}", "…")}</span>
              </h2>
              <p className="text-sm text-magique-texteClair">
                {etat.dessinees}/{etat.total} dessinées · {etat.validees}/{etat.total} validées
                {etat.validees === etat.total ? " · prêtes : les livres utilisent les planches" : ""}
                {stats.livres > 0 ? ` · ${stats.livres} livre${stats.livres > 1 ? "s" : ""} fait${stats.livres > 1 ? "s" : ""} avec ces planches` : ""}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {preparees > 0 && (
                <form action={importerPlanchesAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <button className="btn-primaire">Importer les {preparees} images préparées sur Dreamina (gratuit)</button>
                </form>
              )}
              {h.univers && !etat.planches.some((p) => p.cle === "couverture" && p.url) && (
                <form action={dessinerPlanchesAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <input type="hidden" name="style" value={style} />
                  <input type="hidden" name="couverture" value="oui" />
                  <button className="btn-secondaire">Essai du style : la couverture seule (~{h.premium ? "0,35" : "0,20"} $)</button>
                </form>
              )}
              {etat.total > 0 && etat.validees === etat.total && (
                <form action={livreDeControleAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <button className="btn-secondaire">Livre de contrôle : Inès, girafe, Maman (~{(h.pages.length * 0.05 + 0.05).toFixed(2)} $)</button>
                </form>
              )}
              {aRefaire.length > 0 && (
                <form action={remettreADessinerAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <input type="hidden" name="style" value={style} />
                  <button className="btn-secondaire" title={aRefaire.join(", ")}>
                    Remettre à dessiner les {aRefaire.length} planches à refaire (gratuit)
                  </button>
                </form>
              )}
              {etat.dessinees < etat.total && (
                <form action={dessinerPlanchesAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <input type="hidden" name="style" value={style} />
                  <button className="btn-primaire">
                    Dessiner les {etat.total - etat.dessinees} planches manquantes (~{((etat.total - etat.dessinees) * (h.premium ? 0.085 : 0.05) + 0.15).toFixed(2)} $)
                  </button>
                </form>
              )}
              {etat.planches.some((p) => p.url && p.verdict === null) && (
                <form action={verifierPlanchesAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <input type="hidden" name="style" value={style} />
                  <button className="btn-secondaire">
                    Faire vérifier par l'agent ({etat.planches.filter((p) => p.url && p.verdict === null).length} planches, ~
                    {(etat.planches.filter((p) => p.url && p.verdict === null).length * 0.03).toFixed(2)} $)
                  </button>
                </form>
              )}
              {etat.dessinees === etat.total && etat.validees < etat.total && (
                <form action={validerPlancheAction}>
                  <input type="hidden" name="histoire" value={h.id} />
                  <input type="hidden" name="style" value={style} />
                  <input type="hidden" name="cle" value="*" />
                  <button className="btn-secondaire">Tout valider</button>
                </form>
              )}
            </div>
          </div>
          <details className="text-sm">
            <summary className="cursor-pointer">Importer des images dessinées sur Dreamina (gratuit)</summary>
            <form action={importerPlanchesAction} className="mt-2 space-y-2">
              <input type="hidden" name="histoire" value={h.id} />
              <p className="text-xs text-magique-texteClair">
                Une ligne par image : la clé, un espace, puis l'adresse de l'image Dreamina. Clés de cette histoire :{" "}
                {etat.planches.map((p) => p.cle).join(", ")}. Une planche déjà validée n'est pas remplacée : la nouvelle image devient une candidate, à choisir.
              </p>
              <textarea name="bloc" rows={4} className="champ w-full font-mono text-xs" placeholder="couverture https://…" />
              <button className="btn-secondaire">Importer ces images</button>
            </form>
            <ImportFichiersPlanches histoire={h.id} cles={etat.planches.map((p) => p.cle)} />
          </details>
          <p className="text-xs text-magique-texteClair">
            Une planche refaite par plus de 20 % des parents s'affiche en rouge : c'est elle qu'il faut redessiner. Le dessin se fait en arrière-plan (3 à 5 minutes) : rechargez la page. S'il en manque encore, relancez.
          </p>
          {etat.planches
            .filter((p) => p.versions.length > 0)
            .map((p) => (
              <div key={`ver-${p.cle}`} className="space-y-3 rounded-2xl border-2 border-or-clair p-4">
                <h3 className="text-xl">
                  Choisir {p.index === -1 ? "la couverture" : `la page ${p.index + 1}`}
                  {p.variante ? ` (parent ${p.variante})` : ""} : {p.versions.length} version{p.versions.length > 1 ? "s" : ""} proposée{p.versions.length > 1 ? "s" : ""}
                </h3>
                <p className="text-sm text-magique-texteClair">
                  Ouvrez chaque image en grand (clic). Celle que vous choisissez remplace la planche en service, déjà validée ; l'ancienne est
                  gardée de côté. Si aucune ne vous plaît, ne choisissez rien : la planche actuelle reste.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <figure className="space-y-1">
                    <figcaption className="text-sm text-magique-texteClair">En service aujourd'hui</figcaption>
                    {p.url ? (
                      <a href={`/api/admin/planche?h=${encodeURIComponent(h.id)}&s=${style}&c=${encodeURIComponent(p.cle)}&g=1`} target="_blank" rel="noreferrer">
                        <img src={`/api/admin/planche?h=${encodeURIComponent(h.id)}&s=${style}&c=${encodeURIComponent(p.cle)}`} alt="Planche en service" className="w-full rounded-lg" />
                      </a>
                    ) : (
                      <p className="text-sm">aucune</p>
                    )}
                  </figure>
                  {p.versions.map((v, i) => {
                    const src = `/api/admin/planche?h=${encodeURIComponent(h.id)}&s=${style}&c=${encodeURIComponent(`${p.cle}:${v}`)}`;
                    return (
                      <figure key={v} className="space-y-2">
                        <figcaption className="text-sm text-magique-texteClair">Version {i + 1}</figcaption>
                        <a href={`${src}&g=1`} target="_blank" rel="noreferrer">
                          <img src={src} alt={`Version ${i + 1}`} className="w-full rounded-lg" />
                        </a>
                        <form action={utiliserCandidateAction} className="space-y-2">
                          <input type="hidden" name="histoire" value={h.id} />
                          <input type="hidden" name="style" value={style} />
                          <input type="hidden" name="cle" value={p.cle} />
                          <input type="hidden" name="version" value={v} />
                          <label className="block text-xs">
                            L'enfant est vu{" "}
                            <select name="sens" defaultValue={p.deDos ? "dos" : "face"} className="champ inline-block w-auto">
                              <option value="face">de face</option>
                              <option value="dos">de dos</option>
                            </select>
                          </label>
                          <button className="btn-primaire w-full">Choisir la version {i + 1}</button>
                        </form>
                      </figure>
                    );
                  })}
                </div>
              </div>
            ))}
          {etat.planches
            .filter((p) => p.candidat)
            .map((p) => (
              <div key={`cand-${p.cle}`} className="space-y-3 rounded-2xl border-2 border-or-clair p-4">
                <h3 className="text-xl">
                  Candidate pour {p.index === -1 ? "la couverture" : `la page ${p.index + 1}`}
                  {p.variante ? ` (parent ${p.variante})` : ""}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <figure className="space-y-1">
                    <figcaption className="text-sm text-magique-texteClair">En service aujourd'hui ({p.deDosEffectif ? "enfant de dos" : "enfant de face"})</figcaption>
                    {p.url ? <img src={`/api/admin/planche?h=${encodeURIComponent(h.id)}&s=${style}&c=${encodeURIComponent(p.cle)}`} alt="Planche en service" className="w-full rounded-lg" /> : null}
                  </figure>
                  <figure className="space-y-1">
                    <figcaption className="text-sm text-magique-texteClair">Candidate</figcaption>
                    <img src={`/api/admin/planche?h=${encodeURIComponent(h.id)}&s=${style}&c=${encodeURIComponent(`${p.cle}:candidat`)}`} alt="Planche candidate" className="w-full rounded-lg" />
                  </figure>
                </div>
                <form action={utiliserCandidateAction} className="flex flex-wrap items-center gap-3">
                  <input type="hidden" name="histoire" value={h.id} />
                  <input type="hidden" name="style" value={style} />
                  <input type="hidden" name="cle" value={p.cle} />
                  <label className="text-sm">
                    Sur la candidate, l'enfant est vu{" "}
                    <select name="sens" defaultValue="face" className="champ inline-block w-auto">
                      <option value="face">de face</option>
                      <option value="dos">de dos</option>
                    </select>
                  </label>
                  <button className="btn-primaire">Utiliser cette candidate</button>
                </form>
                <p className="text-xs text-magique-texteClair">
                  L'échange se fait en une seule fois, déjà validé : aucun livre ne retombe sur l'ancien dessin. L'ancienne planche est gardée de côté.
                </p>
              </div>
            ))}
          {etat.planches
            .filter((p) => p.ancienne)
            .map((p) => (
              <form key={`anc-${p.cle}`} action={revenirAncienneAction} className="flex flex-wrap items-center gap-3 text-sm">
                <input type="hidden" name="histoire" value={h.id} />
                <input type="hidden" name="style" value={style} />
                <input type="hidden" name="cle" value={p.cle} />
                <span>Ancienne planche gardée pour {p.index === -1 ? "la couverture" : `la page ${p.index + 1}`}.</span>
                <button className="rounded-full border border-magique-trait px-3 py-1 text-xs">Revenir à l'ancienne</button>
              </form>
            ))}
          {livres.length > 0 && (
            <details className="text-sm">
              <summary className="cursor-pointer">Livres faits avec ces planches (48 dernières heures) : {livres.length}</summary>
              <ul className="mt-2 space-y-1 text-magique-texteClair">
                {livres.map((l) => (
                  <li key={l.id}>
                    {new Date(l.creeLe).toLocaleString("fr-FR", { timeZone: "Europe/Paris" })} · {l.status} · {l.id}
                  </li>
                ))}
              </ul>
            </details>
          )}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {etat.planches.map((p) => (
              <figure key={p.cle} className={`space-y-2 rounded-xl p-2 ${p.valide ? "bg-emerald-900/30" : "bg-white/[0.05]"}`}>
                {p.url ? (
                  <img
                    src={`/api/admin/planche?h=${encodeURIComponent(h.id)}&s=${style}&c=${encodeURIComponent(p.cle)}`}
                    alt={p.cle}
                    className="aspect-square w-full rounded-lg object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-white/[0.04] text-sm text-magique-texteClair">
                    pas encore dessinée
                  </div>
                )}
                <figcaption className="text-xs">
                  <strong>{p.index === -1 ? "Couverture" : `Page ${p.index + 1}`}</strong>
                  {p.variante ? ` · parent ${p.variante}` : ""}
                  {!p.enfant && !p.doudou ? " · reprise telle quelle" : ""}
                  {p.url && p.verdict === "" ? <span className="block text-emerald-300">Agent : rien à signaler</span> : null}
                  {p.url && p.verdict ? <span className="block text-rose-300">Agent : {p.verdict}</span> : null}
                  {p.url && p.verdict === null ? <span className="block text-magique-texteClair">Agent : pas encore vérifiée</span> : null}
                  {stats.parCle.get(p.cle) ? (
                    <span className={`block ${stats.livres && (stats.parCle.get(p.cle) ?? 0) / stats.livres >= 0.2 ? "text-rose-300" : "text-magique-texteClair"}`}>
                      Refaite par les parents : {stats.parCle.get(p.cle)} livre{(stats.parCle.get(p.cle) ?? 0) > 1 ? "s" : ""}
                      {stats.livres ? ` (${Math.round(((stats.parCle.get(p.cle) ?? 0) / stats.livres) * 100)} %)` : ""}
                    </span>
                  ) : null}
                </figcaption>
                {p.url && (
                  <div className="flex flex-wrap gap-2">
                    <form action={validerPlancheAction}>
                      <input type="hidden" name="histoire" value={h.id} />
                      <input type="hidden" name="style" value={style} />
                      <input type="hidden" name="cle" value={p.cle} />
                      <input type="hidden" name="valide" value={p.valide ? "non" : "oui"} />
                      <button className="rounded-full border border-magique-trait px-3 py-1 text-xs">{p.valide ? "✓ Validée" : "Valider"}</button>
                    </form>
                    {/* Redessiner se confirme : un toucher par erreur ne doit pas dépenser. */}
                    <details className="text-xs">
                      <summary className="cursor-pointer list-none rounded-full border border-magique-trait px-3 py-1">Redessiner…</summary>
                      <form action={redessinerPlancheAction} className="mt-2 space-y-2 rounded-xl border-2 border-rose-300 bg-rose-950/40 p-3">
                        <input type="hidden" name="histoire" value={h.id} />
                        <input type="hidden" name="style" value={style} />
                        <input type="hidden" name="cle" value={p.cle} />
                        <p className="text-sm text-white">
                          Trois nouvelles versions sont dessinées (environ {h.premium ? "0,25" : "0,15"} $). Cette planche reste en service jusqu'à ce que vous en choisissiez une.
                        </p>
                        <button className="w-full rounded-full bg-rose-300 px-3 py-2 text-sm font-bold text-nuit">Oui, dessiner trois versions</button>
                      </form>
                    </details>
                  </div>
                )}
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
