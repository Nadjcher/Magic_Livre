import { describe, it, expect } from "vitest";
import {
  buildIllustrationPrompt,
  ILLUSTRATION_STYLES,
} from "@/lib/style_config";
import { consigneStylePour } from "@/lib/bibleVisuelle";

describe("construction du prompt d'illustration", () => {
  it("inclut la fiche du style choisi (bible visuelle)", () => {
    const p = buildIllustrationPrompt({ style: "manga", scene: "un renard court" });
    expect(p).toContain(consigneStylePour("manga"));
    expect(p.toLowerCase()).toContain("scene: un renard court");
  });

  it("intègre le nom du héros et l'apparence quand ils sont fournis", () => {
    const p = buildIllustrationPrompt({
      style: "aventure",
      scene: "sur la plage",
      heroName: "Sami",
      appearance: "cheveux bruns, yeux verts",
    });
    expect(p).toContain("Sami");
    expect(p).toContain("cheveux bruns, yeux verts");
  });

  it("ajoute toujours le socle de sécurité enfant", () => {
    const p = buildIllustrationPrompt({ style: "feerique", scene: "une forêt" });
    expect(p).toContain("no text");
    expect(p).toContain("FORBIDDEN");
    expect(p).toContain("anything frightening");
  });

  it("construit une fiche personnage cohérente et la réutilise", () => {
    const p = buildIllustrationPrompt({
      style: "feerique",
      scene: "dans la forêt",
      heroName: "Lila",
      appearance: "renarde orange",
    });
    expect(p).toContain("Lila");
    expect(p).toContain("renarde orange");
    // Seule à l'image : aucune règle sur les autres personnages, le doudou ou les parents (les nommer les ferait apparaître).
    expect(p).not.toContain("NEVER MIX TWO CHARACTERS");
    expect(p).not.toMatch(/cuddly toy|The parent/);
    // Avec un autre personnage, la règle revient ; avec le doudou, celle du doudou.
    const avec = buildIllustrationPrompt({ style: "feerique", scene: "Lila hugs Pompon the plush rabbit next to Bubu", heroName: "Lila", castRefs: [{ name: "Bubu" }] });
    expect(avec).toContain("NEVER MIX TWO CHARACTERS");
    expect(avec).toContain("ONE single cuddly toy");
  });

  it("propose le catalogue de styles attendu", () => {
    expect(Object.keys(ILLUSTRATION_STYLES).sort()).toEqual([
      "anim3d",
      "aquarelle",
      "aventure",
      "bd",
      "classique",
      "crayon",
      "feerique",
      "luxe",
      "maison",
      "manga",
      "papier",
      "pastel",
      "pixel",
      "realiste",
    ]);
  });

  it("le style « Luxe » existe pour son univers, mais n'est pas proposé seul dans le formulaire", async () => {
    const { stylesPourAge } = await import("@/lib/style_config");
    const { UNIVERS } = await import("@/lib/univers");
    expect(ILLUSTRATION_STYLES.luxe.universSeulement).toBe(true);
    expect(stylesPourAge(8)).not.toContain("luxe");
    expect(UNIVERS.map((u) => u.style)).toEqual(["feerique", "aventure", "manga", "luxe"]);
  });

  it("chaque style a un libellé, une description et un prompt non vides", () => {
    for (const style of Object.values(ILLUSTRATION_STYLES)) {
      expect(style.label.length).toBeGreaterThan(0);
      expect(style.description.length).toBeGreaterThan(0);
      expect(style.prompt.length).toBeGreaterThan(0);
    }
  });
});
