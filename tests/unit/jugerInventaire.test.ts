import { describe, expect, it } from "vitest";
import { jugerInventaire } from "@/lib/controleIllustrations";

const heros = { nom: "Léo" };
const pompon = { nom: "Pompon", description: "PLUSH TOY, never alive: a soft plush light grey rabbit with long pink ears" };
const poucet = { nom: "Poucet", description: "HUMAN BOY: a tiny cheerful fairy-tale boy the size of a toy figurine, red knitted bonnet" };
const bon = {
  hero: { count: 1, hair_same_color_as_reference: true, face_and_outfit_match_reference: true },
  characters: [
    { name: "Pompon", count: 1, species_seen: "grey rabbit", same_design_as_reference: true, size: "small", animal_ears_or_animal_head: true },
    { name: "Poucet", count: 1, species_seen: "boy", same_design_as_reference: true, top_reaches: "below knee", animal_ears_or_animal_head: false },
  ],
  page_hair: "chestnut",
  heights: [{ who: "tiny boy in red bonnet", fraction: 0.2 }],
  plush_toys: [{ animal: "rabbit", color: "grey" }],
  other_humans: [],
  explicit_rule_violations: [],
  unexpected_characters: [],
  letters_or_text: false,
  blank_unpainted_area: false,
  style_consistent: true,
  frightening: false,
};

describe("jugerInventaire", () => {
  it("une image conforme passe", () => {
    expect(jugerInventaire(bon, heros, [pompon, poucet])).toEqual([]);
  });
  it("Poucet remplacé par un 2e lapin (page 8) : refusé", () => {
    const f = jugerInventaire(
      { ...bon, plush_toys: [{ animal: "rabbit" }, { animal: "rabbit" }], characters: [bon.characters[0]!, { name: "Poucet", count: 1, species_seen: "rabbit", same_design_as_reference: false, top_reaches: "knee to chest", animal_ears_or_animal_head: true }] },
      heros,
      [pompon, poucet],
    ).join(" ");
    expect(f).toContain("Only ONE plush toy");
    expect(f).toContain("Poucet is a human");
    expect(f).toContain("Poucet must be TINY");
  });
  it("le doudou devenu ours : refusé avec l'espèce", () => {
    const f = jugerInventaire({ ...bon, plush_toys: [{ animal: "bear", color: "brown" }], characters: [{ ...bon.characters[0]!, species_seen: "rabbit" }, bon.characters[1]!] }, heros, [pompon, poucet]).join(" ");
    expect(f).toContain("must be the plush rabbit of its reference sheet, not a bear");
  });
  it("Poucet à hauteur de poitrine d'un Léo accroupi : refusé ; sous la poitrine : accepté", () => {
    const grand = { ...bon, hero: { ...bon.hero, pose: "crouching" }, characters: [bon.characters[0]!, { ...bon.characters[1]!, top_reaches: "chest or higher" }] };
    expect(jugerInventaire(grand, heros, [pompon, poucet]).join(" ")).toContain("must be TINY");
    const bien = { ...bon, hero: { ...bon.hero, pose: "crouching" }, characters: [bon.characters[0]!, { ...bon.characters[1]!, top_reaches: "knee to chest" }] };
    expect(jugerInventaire(bien, heros, [pompon, poucet])).toEqual([]);
  });
  it("cheveux vus à l'aveugle d'une autre couleur que la fiche : refusé", () => {
    const f = jugerInventaire({ ...bon, page_hair: "black", hero: { ...bon.hero, hair_reference: "blond", hair_seen: "blond" } }, heros, [pompon, poucet]).join(" ");
    expect(f).toContain("hair color");
  });
  it("Poucet mesuré à la moitié de la taille de Léo : refusé", () => {
    const f = jugerInventaire({ ...bon, heights: [{ who: "boy in red bonnet", fraction: 0.5 }] }, heros, [pompon, poucet]).join(" ");
    expect(f).toContain("must be TINY");
  });
  it("le parent dessiné comme un enfant en pyjama : refusé", () => {
    const f = jugerInventaire({ ...bon, other_humans: [{ adult_or_child: "child", dressed_like_hero: true }] }, heros, [pompon], "Papa sits on the bed").join(" ");
    expect(f).toContain("parent must be an ADULT");
  });
  it("cheveux d'une autre couleur, personnage absent, héros en double", () => {
    const f = jugerInventaire({ ...bon, hero: { count: 2, hair_reference: "blond", hair_seen: "dark brown" }, characters: [bon.characters[0]!] }, heros, [pompon, poucet]).join(" ");
    expect(f).toContain("only ONCE");
    expect(f).toContain("hair color");
    expect(f).toContain("Poucet is missing");
  });
});

describe("ressemblance : boucles et teint", () => {
  it("des boucles devenues raides, ou un teint nettement différent, ne sont plus le même enfant", async () => {
    const { texturesDifferentes, teintsDifferents } = await import("@/lib/controleIllustrations");
    expect(texturesDifferentes("curly", "straight")).toBe(true);
    expect(texturesDifferentes("curly", "wavy")).toBe(false); // un cran : toléré
    expect(texturesDifferentes("", "straight")).toBe(false); // pas de réponse : on ne conclut rien
    expect(teintsDifferents("brown", "light")).toBe(true);
    expect(teintsDifferents("light", "medium")).toBe(false); // la lumière de la scène
    expect(teintsDifferents("light", "very light")).toBe(false);
  });
});

describe("ressemblance de la fiche et couleur du doudou", () => {
  it("écarts entre la photo et la fiche dessinée", async () => {
    const { ecartsFiche } = await import("@/lib/controleIllustrations");
    const photo = { hair: "dark brown", texture: "curly", length: "short", skin: "tan", glasses: true };
    expect(ecartsFiche({ photo, drawing: photo })).toEqual([]);
    expect(ecartsFiche({ photo, drawing: { ...photo, texture: "straight" } }).join(" ")).toContain("curly");
    expect(ecartsFiche({ photo, drawing: { ...photo, hair: "blond" } }).length).toBe(1);
    expect(ecartsFiche({ photo, drawing: { ...photo, skin: "very light" } }).length).toBe(1);
    expect(ecartsFiche({ photo, drawing: { ...photo, glasses: false } }).join(" ")).toContain("glasses");
    // Un cran d'écart (lumière, coiffure du jour) : toléré.
    expect(ecartsFiche({ photo, drawing: { ...photo, texture: "wavy", hair: "chestnut", skin: "medium" } })).toEqual([]);
  });
  it("le doudou garde sa couleur ; les voisins clairs sont tolérés", async () => {
    const { couleursDifferentes } = await import("@/lib/controleIllustrations");
    expect(couleursDifferentes("PLUSH TOY: a soft plush grey rabbit", "brown")).toBe(true);
    expect(couleursDifferentes("a soft light-brown plush teddy bear", "beige")).toBe(false);
    expect(couleursDifferentes("a plain soft white plush rabbit", "cream")).toBe(false);
    expect(couleursDifferentes("a plain soft white plush rabbit", "dark brown")).toBe(true);
    expect(couleursDifferentes("a plush toy", "pink")).toBe(false); // couleur attendue inconnue : on ne conclut rien
    // La couleur attendue est la PREMIÈRE citée dans la fiche, pas un détail (museau crème, yeux noirs, queue blanche).
    const ours = "a soft light-brown plush teddy bear with round ears, a cream muzzle and small black eyes";
    expect(couleursDifferentes(ours, "brown")).toBe(false);
    expect(couleursDifferentes(ours, "light brown")).toBe(false);
    expect(couleursDifferentes(ours, "grey")).toBe(true);
    const lapin = "PLUSH RABBIT: soft grey fur, pink inner ears, white tail";
    expect(couleursDifferentes(lapin, "grey")).toBe(false);
    expect(couleursDifferentes(lapin, "grey and white")).toBe(false);
    expect(couleursDifferentes(lapin, "brown")).toBe(true);
  });
});

describe("Le nombre et les yeux (vus sur une vraie image : quatre cochons au lieu de trois, des yeux qui fixent)", () => {
  const cochons = { nom: "Les cochons", description: "THREE PIGLETS: three small pink piglets standing on two legs; never more than three." };
  const avec = (individus: number, yeux: string[] = []) =>
    ({ ...bon, characters: [{ name: "Les cochons", count: 1, individuals: individus, species_seen: "piglets", same_design_as_reference: true }], plush_toys: [], heights: [], eye_problems: yeux }) as never;

  it("un groupe annoncé « trois » doit compter exactement trois individus", async () => {
    const { nombreAttendu } = await import("@/lib/controleIllustrations");
    expect(nombreAttendu(cochons.description)).toBe(3);
    expect(nombreAttendu("BEAR: a brown bear cub with two round ears")).toBe(1);
    expect(nombreAttendu("TWINS: two little girls with red bows")).toBe(2);
    expect(jugerInventaire(avec(4), heros, [cochons]).join(" ")).toContain("Exactly 3 Les cochons (seen: 4)");
    expect(jugerInventaire(avec(3), heros, [cochons]).join(" ")).not.toContain("Exactly 3");
  });

  it("des yeux qui ne vont pas (regard fixe, yeux qui ne regardent pas au même endroit) font refaire l'image", () => {
    const f = jugerInventaire(avec(3, ["Léo: eyes bulging and staring, not looking in the same direction"]), heros, [cochons]);
    expect(f.join(" ")).toContain("Fix the eyes");
    expect(jugerInventaire(avec(3, []), heros, [cochons]).join(" ")).not.toContain("Fix the eyes");
  });
});

describe("Tout nombre écrit dans la scène est compté (toutes les histoires)", () => {
  it("trois bols annoncés, deux vus : refaite ; le bon nombre : rien ; un « a few » ne compte pas", () => {
    const v = (counts: unknown[]) => ({ ...bon, characters: [], plush_toys: [], heights: [], scene_counts: counts }) as never;
    expect(jugerInventaire(v([{ what: "bowls", stated: 3, seen: 2 }]), heros, []).join(" ")).toContain("Exactly 3 bowls as the scene says (seen: 2)");
    expect(jugerInventaire(v([{ what: "bowls", stated: 3, seen: 3 }]), heros, []).join(" ")).not.toContain("Exactly");
    expect(jugerInventaire(v([{ what: "pebbles", seen: 6 }]), heros, []).join(" ")).not.toContain("Exactly");
  });
});

describe("Vus en premier, à l'aveugle : le texte et le nombre d'enfants (examen du vérificateur)", () => {
  const v = (x: object) => ({ ...bon, characters: [], plush_toys: [], heights: [], ...x }) as never;
  it("un mot écrit dans l'image, ou deux enfants quand un seul est prévu : refaite", () => {
    expect(jugerInventaire(v({ text_seen: ["LÉO"] }), heros, []).join(" ")).toContain("No letters or text anywhere (seen: LÉO)");
    expect(jugerInventaire(v({ children_seen: 2 }), heros, []).join(" ")).toContain("Draw Léo only ONCE");
  });
  it("une petite fille de l'histoire à côté du héros n'est pas un double ; une image propre passe", () => {
    const boucle = { nom: "Boucle d'or", description: "HUMAN GIRL: a little girl with golden curls" };
    expect(jugerInventaire(v({ children_seen: 2, characters: [{ name: "Boucle d'or", count: 1, species_seen: "girl", same_design_as_reference: true }] }), heros, [boucle]).join(" ")).not.toContain("only ONCE");
    expect(jugerInventaire(v({ children_seen: 1, text_seen: [] }), heros, [])).toEqual([]);
  });
});

describe("Le visage jugé seul, et les groupes rappelés sur chaque image (essai du 1er déc.)", () => {
  it("un autre enfant sur la page (visage différent) fait refaire l'image ; « légèrement différent » passe", () => {
    const v = (face: string) => ({ ...bon, hero: { ...bon.hero, same_child_face: face }, characters: [], plush_toys: [], heights: [] }) as never;
    expect(jugerInventaire(v("different child"), heros, []).join(" ")).toContain("FACE must be exactly the face of the reference");
    expect(jugerInventaire(v("slightly different"), heros, []).join(" ")).not.toContain("FACE must be");
    expect(jugerInventaire(v("same"), heros, []).join(" ")).not.toContain("FACE must be");
  });
  it("un groupe de trois est rappelé « exactement trois » dans la fiche et dans la scène de chaque image", async () => {
    const { fichePersonnages, cadrerScenes } = await import("@/lib/ficheHistoire");
    const cochons = { nom: "Les cochons", visuel: "THREE PIGLETS: three small pink piglets" };
    const story = { titre: "x", personnages: "Léo (hero): a yellow t-shirt. Les cochons: THREE PIGLETS: three small pink piglets.", cast: [cochons], pages: Array.from({ length: 4 }, () => ({ texte: "t", scene_illustration: "Léo and the piglets in a meadow", presents: ["Les cochons"] })) };
    expect(fichePersonnages(story as never, ["Les cochons"])).toContain("EXACTLY 3 of them");
    expect(cadrerScenes(story as never).pages[0]!.scene_illustration).toContain("Les cochons (exactly 3 of them, count them)");
  });
});
