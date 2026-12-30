import { describe, expect, it } from "vitest";
import { adresseAcceptee, clesImportables, lireBloc } from "@/lib/importPlanches";
import { histoire as chatBotte } from "@/lib/brouillons/chat-botte";
import { PLANCHES_PREPAREES } from "@/lib/planchesPreparees";
import { histoireParId } from "@/lib/planches";

describe("Import des planches dessinées sur Dreamina", () => {
  it("n'accepte que les images Dreamina en https (jamais une adresse interne)", () => {
    expect(adresseAcceptee("https://p16-dreamina-sign-sg.ibyteimg.com/tos/abc.png?x=1")).toBe(true);
    expect(adresseAcceptee("http://p16-dreamina-sign-sg.ibyteimg.com/abc.png")).toBe(false);
    expect(adresseAcceptee("https://169.254.169.254/latest")).toBe(false);
    expect(adresseAcceptee("https://ibyteimg.com.exemple.fr/a.png")).toBe(false);
    expect(adresseAcceptee("pas une adresse")).toBe(false);
  });

  it("lit un bloc collé « clé adresse », une ligne par image", () => {
    expect(lireBloc("couverture https://a.ibyteimg.com/1.png\n\n# note\np1\thttps://a.ibyteimg.com/2.png\nseule")).toEqual([
      { cle: "couverture", source: "https://a.ibyteimg.com/1.png" },
      { cle: "p1", source: "https://a.ibyteimg.com/2.png" },
    ]);
  });

  it("connaît les planches et les fiches du Chat botté", () => {
    const { pages, fiches } = clesImportables(chatBotte);
    expect(pages.has("couverture")).toBe(true);
    expect(fiches.has("fiche:enfant")).toBe(true);
    expect(fiches.has("fiche:Chat")).toBe(true);
  });

  it("la liste préparée ne contient que des histoires, des clés et des adresses valables", () => {
    for (const [id, images] of Object.entries(PLANCHES_PREPAREES)) {
      const h = histoireParId(id);
      expect(h, id).toBeDefined();
      const { pages, fiches } = clesImportables(h!);
      for (const [cle, url] of Object.entries(images)) {
        expect(pages.has(cle) || fiches.has(cle), `${id} ${cle}`).toBe(true);
        expect(adresseAcceptee(url), `${id} ${cle}`).toBe(true);
      }
    }
  });
});

describe("Les images préparées", () => {
  // Les fiches sont déjà dans l'atelier : la liste finale du 30 déc. ne contient que les planches.
  it.each(Object.keys(PLANCHES_PREPAREES))("couvrent toutes les planches de %s, et rien d'inconnu", (id) => {
    const { pages, fiches } = clesImportables(histoireParId(id)!);
    const prep = PLANCHES_PREPAREES[id] ?? {};
    for (const cle of pages) expect(prep[cle], `${id} ${cle}`).toBeTruthy();
    for (const cle of Object.keys(prep)) expect(pages.has(cle) || fiches.has(cle), `${id} ${cle}`).toBe(true);
  });
});
