"use client";

/**
 * Import par fichiers (gratuit) : on dépose les images téléchargées de Dreamina,
 * chacune est rangée d'après son nom (« p1 homme », « couverture »…), puis
 * envoyée une par une (une image trop lourde est d'abord réduite ici).
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { importerFichierAction } from "@/app/actions/planches";
import { cleDepuisNomFichier } from "@/lib/nomFichierPlanche";

type Ligne = { fichier: File; cle?: string; probleme?: string; resultat?: string };

const ETATS: Record<string, string> = {
  importee: "importée",
  remplacee: "remplacée (l'ancienne est gardée de côté)",
  candidate: "candidate à choisir (la planche validée reste en place)",
  deja: "déjà importée",
};

/** Garde le fichier tel quel s'il est léger, sinon le réduit (2048 px, JPEG de haute qualité). */
async function preparer(f: File): Promise<Blob> {
  if (f.size <= 3_500_000) return f;
  const img = await createImageBitmap(f);
  const k = Math.min(1, 2048 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error("image illisible"))), "image/jpeg", 0.95));
}

export default function ImportFichiersPlanches({ histoire, cles }: { histoire: string; cles: string[] }) {
  const router = useRouter();
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [enCours, setEnCours] = useState(false);

  const choisir = (files: FileList | null) => {
    const connues = new Set(cles);
    const vues = new Set<string>();
    setLignes(
      [...(files ?? [])].map((fichier) => {
        const r = cleDepuisNomFichier(fichier.name, connues);
        if ("erreur" in r) return { fichier, probleme: r.erreur };
        if (vues.has(r.cle)) return { fichier, cle: r.cle, probleme: "deux fichiers pour la même page" };
        vues.add(r.cle);
        return { fichier, cle: r.cle };
      }),
    );
  };

  const envoyer = async () => {
    setEnCours(true);
    const suite = [...lignes];
    for (const [i, l] of suite.entries()) {
      if (!l.cle || l.probleme) continue;
      let texte: string;
      try {
        const fd = new FormData();
        fd.set("histoire", histoire);
        fd.set("cle", l.cle);
        fd.set("fichier", await preparer(l.fichier), l.fichier.name);
        const r = await importerFichierAction(fd);
        texte = r.etat === "erreur" ? `erreur : ${r.detail ?? "inconnue"}` : (ETATS[r.etat] ?? r.etat);
      } catch (e) {
        texte = `erreur : ${e instanceof Error ? e.message : "envoi impossible"}`;
      }
      suite[i] = { ...l, resultat: texte };
      setLignes([...suite]);
    }
    setEnCours(false);
    router.refresh();
  };

  const prets = lignes.filter((l) => l.cle && !l.probleme).length;
  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs text-magique-texteClair">
        Ou déposez les images téléchargées de Dreamina. Le nom de chaque fichier dit sa page : le titre Dreamina (« peur-du-noir v2 p1 homme.png ») ou
        simplement « couverture.png », « p2.png », « p1-homme.png ». Les images de groupe et les fiches sont ignorées.
      </p>
      <input type="file" accept="image/*" multiple disabled={enCours} onChange={(e) => choisir(e.target.files)} className="text-sm" />
      {lignes.length > 0 && (
        <>
          <ul className="space-y-1 text-xs">
            {lignes.map((l, i) => (
              <li key={i} className={l.probleme || l.resultat?.startsWith("erreur") ? "text-red-700" : ""}>
                {l.fichier.name} → {l.cle ?? "?"}
                {l.probleme ? ` : ${l.probleme}` : l.resultat ? ` : ${l.resultat}` : ""}
              </li>
            ))}
          </ul>
          <button type="button" className="btn-secondaire" disabled={enCours || prets === 0} onClick={envoyer}>
            {enCours ? "Import en cours…" : `Importer ces ${prets} images`}
          </button>
        </>
      )}
    </div>
  );
}
