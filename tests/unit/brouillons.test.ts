/**
 * Brouillons d'histoires toutes prêtes (src/lib/brouillons) : textes à faire
 * valider par le propriétaire, pas encore proposés aux parents. Chaque brouillon
 * passe ici les mêmes règles gratuites que les histoires validées.
 */
import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { remplir, type HistoireMaitresse } from "@/lib/histoiresMaitresses";
import { caracteresMax, CAST_MAX, PRESENTS_MAX } from "@/lib/ficheHistoire";
import { findProtectedNames } from "@/lib/protectedCharacters";
import { clesPlanches, clePour } from "@/lib/planches";
import { THEMES } from "@/lib/themes";

const dossier = path.resolve(__dirname, "../../src/lib/brouillons");
const fichiers = readdirSync(dossier).filter((f) => f.endsWith(".ts") && f !== "index.ts");

const enfants = [
  { prenom: "Capucine", fille: true, doudou: "Pompon", sonDoudou: "son lapin", doudouVisuel: "", parent: "Maman" as const, passages: {} },
  { prenom: "Noé", fille: false, doudou: "", sonDoudou: "sa girafe", doudouVisuel: "", parent: "Papi" as const, passages: {} },
];

/** Histoires dont le texte et les planches sont validés par le propriétaire. */
const OUVERTES = ["chat-botte"];

describe("brouillons d'histoires", () => {
  it("il y a des brouillons", () => expect(fichiers.length).toBeGreaterThan(0));

  for (const f of fichiers) {
    it(`« ${f} » respecte les règles des histoires toutes prêtes`, async () => {
      const h = ((await import(path.join(dossier, f))) as { histoire: HistoireMaitresse }).histoire;
      const theme = f.replace(/\.ts$/, "");
      expect(h.themeId).toBe(theme);
      expect(h.id).toBe(`maitresse-${theme}`);
      expect(THEMES.some((t) => t.id === theme)).toBe(true);
      // Fermée aux parents tant que le texte et les planches ne sont pas validés par le propriétaire.
      if (!OUVERTES.includes(theme)) expect(h.ouverte).toBe(false);
      expect(h.pages.length).toBeGreaterThanOrEqual(8);
      expect(h.pages.length).toBeLessThanOrEqual(12);
      expect(h.ageMin).toBeLessThanOrEqual(h.ageMax);
      expect(h.cast.length).toBeLessThanOrEqual(CAST_MAX);

      const max = caracteresMax(h.ageMin);
      const tout = [h.titre, h.resume, h.faits, h.ritournelle, ...h.pages.map((p) => p.texte)];
      for (const e of enfants) {
        for (const t of tout) {
          const r = remplir(t, e, h);
          expect(r, `marqueur oublié : ${r}`).not.toMatch(/[{}]|\[\[|\]\]/);
          expect(findProtectedNames(r), r).toEqual([]);
        }
        h.pages.forEach((p, i) => {
          const r = remplir(p.texte, e, h);
          expect(r.length, `page ${i + 1} trop longue (${r.length} > ${max}) : ${r}`).toBeLessThanOrEqual(max);
        });
      }
      expect(h.pages.some((p) => p.texte.includes("{prenom}"))).toBe(true);

      // Passages personnalisés : chaque [[cle]] a sa consigne, et chaque consigne est utilisée.
      const cles = new Set(h.pages.flatMap((p) => [...p.texte.matchAll(/\[\[(\w+)\]\]/g)].map((m) => m[1]!)));
      expect([...cles].sort()).toEqual(Object.keys(h.passages).sort());

      for (const c of h.cast) expect(c.visuel.trim(), `fiche de ${c.nom}`).toMatch(/^[A-Z][A-Z' -]{2,}/);
      for (const [i, p] of h.pages.entries()) {
        expect(p.scene.trim().length, `scène page ${i + 1}`).toBeGreaterThanOrEqual(40);
        expect(p.presents?.length ?? 0, `trop de personnages page ${i + 1}`).toBeLessThanOrEqual(PRESENTS_MAX);
        for (const n of p.presents ?? []) {
          expect(n === "{parent}" || h.cast.some((c) => c.nom === n), `« ${n} » page ${i + 1} n'a pas de fiche`).toBe(true);
        }
      }

      // Une planche par page (deux quand le parent apparaît), couverture comprise.
      const avecParent = [h.couverture, ...h.pages.map((p) => p.scene)].filter((t) => t.includes("{parent}")).length;
      expect(clesPlanches(h).length).toBe(h.pages.length + 1 + avecParent);
      for (let i = -1; i < h.pages.length; i++) expect(clePour(h, i, "femme")).toBeDefined();
    });
  }
});
