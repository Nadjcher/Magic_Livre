import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { consoliderFiche, verifierFiche, caracteresMax, PRESENTS_MAX } from "@/lib/ficheHistoire";
import { remplir, type Personnalisation } from "@/lib/histoiresMaitresses";
import { HISTOIRES_UNIVERS } from "@/lib/histoiresUnivers";
import type { Story } from "@/lib/storySchema";

const base: Personnalisation = { prenom: "Léo", fille: false, doudou: "Lapinou", sonDoudou: "son lapin", doudouVisuel: "a soft grey plush rabbit", parent: "Mamie", passages: {} };
const variantes: Personnalisation[] = [
  base,
  { ...base, prenom: "Marie-Charlotte", fille: true, doudou: "", sonDoudou: "sa girafe", parent: "Papi" },
  { ...base, prenom: "Inès", fille: true, doudou: "Gigi", sonDoudou: "sa girafe", parent: "Maman" },
  { ...base, prenom: "Noé", parent: "Papa", doudou: "", sonDoudou: "son doudou" },
];
const PROCHE_LECTURE = { feerique: "Mamie", aventure: "Mamie", manga: "Maman", luxe: "Papa" } as const;

describe("histoires des univers", () => {
  const md = readFileSync("contenu/univers-histoires.md", "utf8").split("\n## ").slice(1);

  HISTOIRES_UNIVERS.forEach((h, n) => {
    it(`« ${h.titre} » : le texte est mot pour mot le texte validé`, () => {
      const lu = [...md[n]!.matchAll(/\*\*Page \d+\.\*\* (.+)/g)].map((m) => m[1]!.trim());
      const p = { ...base, parent: PROCHE_LECTURE[h.univers] };
      expect(h.pages.map((pg) => remplir(pg.texte, p, h))).toEqual(lu);
    });

    for (const v of variantes) {
      it(`« ${h.titre} » pour ${v.prenom} (${v.fille ? "fille" : "garçon"}, ${v.parent}, ${v.doudou || v.sonDoudou}) : rien d'oublié`, () => {
        const story = consoliderFiche({
          titre: remplir(h.titre, v, h),
          pages: h.pages.map((pg) => ({ texte: remplir(pg.texte, v, h), scene_illustration: remplir(pg.scene, { ...v, doudou: v.doudou || "Doudou" }, h), presents: pg.presents?.map((x) => remplir(x, v, h)) })),
          cast: [{ nom: v.doudou || "Doudou", visuel: `PLUSH TOY, never alive: ${v.doudouVisuel}` }, ...h.cast],
        } as Story);
        expect(verifierFiche(story, { age: h.ageMin, prenom: v.prenom }).filter((x) => x.grave)).toEqual([]);
        for (const pg of story.pages) {
          expect(pg.texte).not.toMatch(/[{}[\]|]/);
          expect(pg.texte.length).toBeLessThanOrEqual(caracteresMax(h.ageMin));
        }
        if (v.fille) expect(story.pages.map((pg) => pg.texte).join(" ")).not.toMatch(/(pas tout seul|tout rouge|suis prêt|être venu|énervé|assis à sa fenêtre|monté dessus|se sentit tout petit|Il dénoua|sans le regarder)(?!\p{L})/u);
      });
    }

    it(`« ${h.titre} » : scènes sûres et simples`, () => {
      for (const pg of h.pages) {
        // L'enfant et au plus deux autres, le doudou compris (les images chargées ratent).
        expect((pg.presents ?? []).length + (pg.scene.includes("{doudou}") ? 1 : 0)).toBeLessThanOrEqual(PRESENTS_MAX);
        // Le proche n'est jamais dessiné de face, et il est fourni au dessinateur quand il est sur l'image.
        expect(pg.scene.includes("{parent}")).toBe((pg.presents ?? []).includes("{parent}"));
        if (pg.scene.includes("{parent}")) expect(pg.scene).toContain("face not shown");
        expect(`${pg.texte} ${pg.scene}`).not.toMatch(/\b(gorge|noy|nager|éclairs?|orage|flamme|jetée|lightning|flame|candle|jetty)\b/i);
      }
    });
  });

  it("l'accord suit l'enfant", () => {
    const h = HISTOIRES_UNIVERS[0]!;
    expect(remplir(h.pages[6]!.texte, base, h)).toContain("tout rouge");
    expect(remplir(h.pages[6]!.texte, { ...base, fille: true }, h)).toContain("toute rouge");
  });
});

describe("planches des univers", () => {
  it("chaque histoire est dessinée dans le style de son univers", async () => {
    const { styleDesPlanches } = await import("@/lib/histoiresMaitresses");
    const { universParId } = await import("@/lib/univers");
    for (const h of HISTOIRES_UNIVERS) expect(styleDesPlanches(h)).toBe(universParId(h.univers)!.style);
    expect(styleDesPlanches({})).toBe("anim3d");
  });

  it("une planche par page (deux quand le proche est dessiné), couverture comprise", async () => {
    vi.mock("@/lib/prisma", () => ({ prisma: {} }));
    const { clesPlanches } = await import("@/lib/planches");
    for (const h of HISTOIRES_UNIVERS) {
      const avecProche = h.pages.filter((p) => p.scene.includes("{parent}")).length;
      expect(clesPlanches(h).length).toBe(21 + avecProche);
    }
  });

  it("un livre d'univers part des planches seulement dans le style de l'univers", async () => {
    const { construireLivre } = await import("@/lib/maitresseGenerateur");
    const h = HISTOIRES_UNIVERS.find((x) => x.univers === "manga")!;
    expect(construireLivre(h, base, { style: "manga", age: 6 }).planches?.histoire).toBe(h.id);
    expect(construireLivre(h, base, { style: "anim3d", age: 6 }).planches).toBeUndefined();
    expect(construireLivre(h, base, { age: 6 }).planches).toBeUndefined();
  });
});

describe("planches à refaire", () => {
  it("une nouvelle version de fiche (Hana) remet à dessiner ses pages non validées, et les pages signalées", async () => {
    vi.mock("@/lib/prisma", () => ({ prisma: {} }));
    const { cleFiche, planchesARefaire, clesPlanches } = await import("@/lib/planches");
    const h = HISTOIRES_UNIVERS.find((x) => x.univers === "manga")!;
    expect(cleFiche(h, "Hana")).toBe("fiche:Hana:v2");
    expect(cleFiche(h, "Maître Bambou")).toBe("fiche:Maître Bambou");
    const ligne = (verdict: string | null, valide = false) => ({ url: "x", valide, deDos: null, verdict });
    const m = new Map(clesPlanches(h).map((k) => [k.cle, ligne("")]));
    m.set("fiche:Hana", ligne(null)); // l'ancienne fiche, pas la v2
    m.set("fiche:Maître Bambou", ligne(null));
    m.set("fiche:enfant", ligne(null));
    m.set("fiche:Doudou", ligne(null));
    m.set("p3", ligne("hair colour")); // page de Maître Bambou, signalée
    m.set("p11", ligne("", true)); // validée : jamais remise à dessiner
    const r = planchesARefaire(h, m);
    expect(r).toContain("p3");
    expect(r).toContain("p1");
    expect(r).toContain("p13");
    expect(r).not.toContain("p11");
    expect(r).not.toContain("p2");
    expect(r).not.toContain("p17");
  });
});

describe("fiche des personnages d'une planche", () => {
  const fiche = async (cle: string) => {
    const { clesPlanches, fichePlanche, persoNeutre } = await import("@/lib/planches");
    const { construireLivre } = await import("@/lib/maitresseGenerateur");
    const h = HISTOIRES_UNIVERS.find((x) => x.id === "univers-aventure-phare")!;
    const k = clesPlanches(h).find((x) => x.cle === cle)!;
    const l = consoliderFiche(construireLivre(h, persoNeutre(k.variante ?? "homme", h), { style: "aventure", age: 4 }));
    return fichePlanche(h, l, k, k.index >= 0 ? l.pages[k.index]!.presents ?? [] : []);
  };
  it("ne nomme que les personnages présents sur la planche", async () => {
    const p20 = await fiche("p20");
    expect(p20).toContain("Capucine:");
    expect(p20).toContain("Jules:");
    expect(p20).not.toContain("Gustave:");
    expect(p20).not.toContain("cuddly toy");
    expect(p20).not.toContain("Papa: an ADULT");
  });
  it("garde le doudou et le parent quand ils sont dans la scène", async () => {
    expect(await fiche("p11")).toContain("cuddly toy");
    expect(await fiche("p7:homme")).toContain("Papa: an ADULT man");
    expect(await fiche("p7:femme")).toContain("Maman: an ADULT woman");
    expect(await fiche("p7:homme")).not.toContain("{parent}");
  });
});

describe("version de toutes les fiches", () => {
  it("le Phare redessine ses fiches avec les nouvelles consignes, et ses planches non validées", async () => {
    const { cleFiche, cleFicheEnfant, planchesARefaire } = await import("@/lib/planches");
    const h = HISTOIRES_UNIVERS.find((x) => x.id === "univers-aventure-phare")!;
    expect(cleFicheEnfant(h)).toBe("fiche:enfant:v2");
    expect(cleFiche(h, "Doudou")).toBe("fiche:Doudou:v2");
    const ligne = (valide: boolean) => ({ url: "x", valide, deDos: null, verdict: null });
    const m = new Map([["fiche:enfant", ligne(true)], ["fiche:Doudou", ligne(true)], ["couverture", ligne(true)], ["p1", ligne(false)]]);
    expect(planchesARefaire(h, m)).toEqual(["p1"]);
  });
  it("une fiche de personnage se dessine sur fond uni", async () => {
    const { buildIllustrationPrompt } = await import("@/lib/style_config");
    const p = buildIllustrationPrompt({ style: "aventure", scene: "Character model sheet of Gustave: an old man." } as never);
    expect(p).toContain("Plain soft light background");
    expect(p).not.toContain("Full-bleed scenery");
  });
});
