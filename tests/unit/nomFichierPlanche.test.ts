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
