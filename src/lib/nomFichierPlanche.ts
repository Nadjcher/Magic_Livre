/**
 * Retrouve la clé d'une planche d'après le nom d'un fichier image.
 *
 * Le nom peut être la clé (« p1-homme.png ») ou le titre de l'image sur
 * Dreamina (« peur-du-noir v2 p1 homme.png ») : on cherche « couverture »
 * ou « pN », suivi éventuellement de « homme » ou « femme ».
 * Les images de groupe et les fiches des personnages ne sont jamais rangées.
 */
export function cleDepuisNomFichier(nom: string, cles: ReadonlySet<string>): { cle: string } | { erreur: string } {
  const base = nom.replace(/\.[a-z0-9]+$/i, "").toLowerCase();
  const mots = base.split(/[^a-z0-9]+/).filter(Boolean);
  if (mots.includes("groupe") || mots.includes("fiche")) return { erreur: "image de groupe ou fiche : non importée" };
  const i = mots.findIndex((m) => m === "couverture" || /^p\d+$/.test(m));
  if (i === -1) return { erreur: "nom sans « couverture » ni « p1 », « p2 »…" };
  const suite = mots[i + 1];
  const page = mots[i] ?? "";
  const cle = suite === "homme" || suite === "femme" ? `${page}:${suite}` : page;
  if (!cles.has(cle)) return { erreur: `« ${cle} » n'est pas une page de cette histoire` };
  return { cle };
}
