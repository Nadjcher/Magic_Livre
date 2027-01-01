import { describe, expect, it } from "vitest";
import { cleDepuisNomFichier } from "@/lib/nomFichierPlanche";

const CLES = new Set(["couverture", "couverture:homme", "couverture:femme", "p1:homme", "p1:femme", "p2", "p4", "p7:homme", "p10:homme", "p13:femme"]);
const cle = (nom: string) => cleDepuisNomFichier(nom, CLES);

describe("Nom de fichier → page", () => {
  it.each([
    ["peur-du-noir v2 couverture.png", "couverture"],
    ["peur-du-noir v2 p1 homme.png", "p1:homme"],
    ["peur-du-noir v3 p2 sans lampe.jpeg", "p2"],
    ["lutins v3 p10 homme retouche.png", "p10:homme"],
    ["anniversaire v3 p7 homme sans couronne.webp", "p7:homme"],
    ["tour v4 p4 journal.png", "p4"],
    ["tour v4 p13 femme ticket.png", "p13:femme"],
    ["rentree v2 couverture femme.png", "couverture:femme"],
    ["p1-femme.PNG", "p1:femme"],
    ["p1_homme.png", "p1:homme"],
  ])("%s → %s", (nom, attendu) => expect(cle(nom)).toEqual({ cle: attendu }));

  it("ignore les images de groupe et les fiches", () => {
    expect(cle("peur-du-noir GROUPE tailles.png")).toHaveProperty("erreur");
    expect(cle("boucle fiche Petit Ours.png")).toHaveProperty("erreur");
  });

  it("refuse un nom sans page, ou une page qui n'existe pas", () => {
    expect(cle("dreamina-2026-12-24.png")).toHaveProperty("erreur");
    expect(cle("p1.png")).toHaveProperty("erreur");
    expect(cle("p3.png")).toHaveProperty("erreur");
  });
});

describe("Adresses acceptées pour l'import", () => {
  it("accepte Dreamina et le dossier import-dreamina du site, rien d'autre", async () => {
    const { adresseAcceptee } = await import("@/lib/importPlanches");
    expect(adresseAcceptee("https://p16-dreamina-sign-sg.ibyteimg.com/x.png")).toBe(true);
    expect(adresseAcceptee("https://www.encoreunehistoire.fr/import-dreamina/rentree/p1.jpg")).toBe(true);
    expect(adresseAcceptee("https://www.encoreunehistoire.fr/api/health")).toBe(false);
    expect(adresseAcceptee("http://www.encoreunehistoire.fr/import-dreamina/rentree/p1.jpg")).toBe(false);
    expect(adresseAcceptee("https://exemple.com/import-dreamina/p1.jpg")).toBe(false);
  });
});

describe("Images préparées : les 97 planches de la liste", () => {
  it("chaque adresse du site existe dans public/ et chaque clé est une page de l'histoire", async () => {
    const { existsSync } = await import("node:fs");
    const { PLANCHES_PREPAREES } = await import("@/lib/planchesPreparees");
    const { HISTOIRES_MAITRESSES } = await import("@/lib/histoiresMaitresses");
    const { clesImportables } = await import("@/lib/importPlanches");
    let n = 0;
    for (const [id, liste] of Object.entries(PLANCHES_PREPAREES)) {
      const h = HISTOIRES_MAITRESSES.find((x) => x.id === id);
      if (!h) continue;
      const cles = clesImportables(h).pages;
      for (const [cle, url] of Object.entries(liste)) {
        if (!url.includes("/import-dreamina/")) continue;
        n++;
        expect(cles.has(cle), `${id} ${cle}`).toBe(true);
        expect(existsSync(`public${new URL(url).pathname}`), url).toBe(true);
      }
    }
    expect(n).toBe(97);
  });
});

describe("Une histoire toute prête s'ouvre quand toutes ses planches sont validées", () => {
  it("La peur du noir : fermée, puis ouverte si elle est dans les histoires prêtes (et seulement à son âge)", async () => {
    const { themeOuvert } = await import("@/lib/themes");
    expect(themeOuvert("peur-du-noir", 5)).toBe(false);
    expect(themeOuvert("peur-du-noir", 5, new Set(["maitresse-peur-du-noir"]))).toBe(true);
    expect(themeOuvert("peur-du-noir", 11, new Set(["maitresse-peur-du-noir"]))).toBe(false);
    expect(themeOuvert("rentree", 5, new Set(["maitresse-peur-du-noir"]))).toBe(false);
  });
});

describe("Les trois nouveaux contes (1er janv. 2027)", () => {
  it("sont branchés, couverture + 10 pages, Papa/Maman seulement pages 1 et 10, et cachés aux parents", async () => {
    const { HISTOIRES_MAITRESSES } = await import("@/lib/histoiresMaitresses");
    const { clesImportables } = await import("@/lib/importPlanches");
    const { themeOuvert } = await import("@/lib/themes");
    for (const id of ["maitresse-chaperon-rouge", "maitresse-trois-petits-cochons", "maitresse-haricot-magique"]) {
      const h = HISTOIRES_MAITRESSES.find((x) => x.id === id)!;
      expect(h, id).toBeTruthy();
      expect(h.pages).toHaveLength(10);
      expect(h.cachee).toBe(true);
      expect(Object.keys(h.passages)).toEqual([]);
      expect([...clesImportables(h).pages].sort()).toEqual(
        ["couverture", "p1:homme", "p1:femme", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9", "p10:homme", "p10:femme"].sort(),
      );
      // Même si toutes ses planches étaient validées, elle reste cachée (histoiresPretes l'écarte).
      expect(themeOuvert(h.themeId, 6)).toBe(false);
    }
  });
});
