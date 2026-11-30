import { describe, it, expect } from "vitest";
import { parseStory, storySchema } from "@/lib/storySchema";

function histoireValide(pages = 8) {
  return {
    titre: "Le voyage de Sami",
    pages: Array.from({ length: pages }, (_, i) => ({
      texte: `Page ${i + 1} : Sami avance.`,
      scene_illustration: "Sami marche sur un chemin fleuri.",
    })),
  };
}

describe("validation JSON de l'histoire", () => {
  it("valide une histoire bien formée", () => {
    const res = storySchema.safeParse(histoireValide(10));
    expect(res.success).toBe(true);
  });

  it("refuse moins de 4 pages", () => {
    expect(storySchema.safeParse(histoireValide(3)).success).toBe(false);
    expect(storySchema.safeParse(histoireValide(4)).success).toBe(true);
  });

  it("accepte 20 à 22 pages (livres longs) et refuse plus de 24 pages", () => {
    expect(storySchema.safeParse(histoireValide(20)).success).toBe(true);
    expect(storySchema.safeParse(histoireValide(22)).success).toBe(true);
    expect(storySchema.safeParse(histoireValide(25)).success).toBe(false);
  });

  it("parse du JSON brut valide", () => {
    const raw = JSON.stringify(histoireValide(8));
    const res = parseStory(raw);
    expect(res.ok).toBe(true);
  });

  it("parse du JSON entouré de balises de code", () => {
    const raw = "```json\n" + JSON.stringify(histoireValide(9)) + "\n```";
    const res = parseStory(raw);
    expect(res.ok).toBe(true);
  });

  it("parse du JSON entouré de texte", () => {
    const raw = "Voici l'histoire :\n" + JSON.stringify(histoireValide(8)) + "\nMerci !";
    const res = parseStory(raw);
    expect(res.ok).toBe(true);
  });

  it("échoue proprement sur un JSON invalide", () => {
    const res = parseStory("ceci n'est pas du json");
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.message).toBeTruthy();
  });

  it("échoue proprement sur une structure incorrecte", () => {
    const res = parseStory(JSON.stringify({ titre: "x" }));
    expect(res.ok).toBe(false);
  });
});

import { texteEnAnglais } from "@/lib/storyGenerator";
describe("langue du livre", () => {
  const page = (t: string) => ({ texte: t, scene_illustration: "s" });
  it("détecte un texte anglais", () => {
    expect(texteEnAnglais({ titre: "The ball", pages: [page("The big players throw their ball far away and he runs back to his friends.")] } as never)).toBe(true);
  });
  it("accepte un texte français", () => {
    expect(texteEnAnglais({ titre: "Le ballon", pages: [page("Kamil prend son ballon et il court dans le jardin avec son ami.")] } as never)).toBe(false);
  });
});
