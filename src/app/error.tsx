"use client";

/**
 * Page d'erreur conviviale (remplace le « Application error » brut de Next).
 *
 * Cas fréquent : la page était ouverte avant une mise à jour du site ; ses
 * boutons appellent alors une version du serveur qui n'existe plus (« Server
 * Action unavailable »). Seul un rechargement complet répare : « Réessayer »
 * recharge donc la page au lieu de rejouer la même version périmée.
 */
export default function Error({ error }: { error: Error & { digest?: string }; reset: () => void }) {
  const miseAJour = /server action/i.test(error?.message ?? "");
  return (
    <div className="mx-auto max-w-lg space-y-4 py-20 text-center">
      <h1 className="font-serif text-3xl">{miseAJour ? "Le site vient d'être mis à jour ✦" : "Oups, un petit pépin ✦"}</h1>
      <p className="text-magique-texteClair">
        {miseAJour
          ? "Rechargez la page pour continuer avec la nouvelle version. Rien n'a été dépensé."
          : "Une erreur est survenue de notre côté. Réessayez dans un instant — vos données sont en sécurité."}
      </p>
      <button onClick={() => window.location.reload()} className="btn-primaire">
        {miseAJour ? "Recharger la page" : "Réessayer"}
      </button>
    </div>
  );
}
