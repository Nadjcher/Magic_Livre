import { describe, expect, it } from "vitest";
import { renderPrintPdf, PAGES_FICHIER } from "@/lib/printBook";

/** Une histoire de n pages, sans images (le livre imprimé garde sa mise en page). */
function histoire(n: number) {
  return {
    titre: "Léo et les Trois Petits Cochons",
    pages: Array.from({ length: n }, (_, i) => ({ texte: `Page ${i + 1} : Léo aide les trois petits cochons.`, scene_illustration: "A meadow." })),
  } as never;
}
const nbPages = (pdf: Buffer) => (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

describe("Le livre imprimé avec des histoires de 20 pages et plus", () => {
  it("20 et 22 pages d'histoire tiennent dans le livre, qui garde toujours le même nombre de pages", async () => {
    for (const n of [20, 22]) {
      const pdf = await renderPrintPdf(histoire(n), "Léo", { couverture: null, pages: Array(n).fill(null), personnages: [] });
      expect(nbPages(pdf)).toBe(PAGES_FICHIER);
    }
  }, 60_000);
});

describe("Le nombre de pages annoncé aux parents", () => {
  it("est celui du fichier envoyé à l'imprimeur", async () => {
    const { PAGES_INTERIEURES } = await import("@/lib/printBook");
    const { PAGES_IMPRIME } = await import("@/lib/products");
    expect(PAGES_IMPRIME).toBe(PAGES_INTERIEURES);
  });
});
