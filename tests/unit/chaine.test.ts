/**
 * Banc d'essai de la chaîne complète de création d'un livre, SANS RIEN PAYER :
 * l'écriture (Claude via fal) et le dessin (flux via fal) sont remplacés par
 * de faux services qui enregistrent ce qu'on leur demande. On vérifie que la
 * bonne histoire est demandée, que les bons modèles sont donnés à l'autrice,
 * que chaque image reçoit les bonnes références (le portrait validé de
 * l'enfant, les fiches des personnages), et que les règles du code s'appliquent.
 *
 * Chaque bug trouvé par un livre payant doit finir ici, pour ne jamais revenir.
 */

import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import sharp from "sharp";

/* ─── Faux monde ─── */

type Appel = { url: string; corps: Record<string, unknown> };
const monde = vi.hoisted(() => ({
  appels: [] as Appel[],
  images: new Map<string, Buffer>(), // nom → octets JPEG
  noms: new Map<string, string>(), // base64 → nom
  compteur: 0,
  histoireSuivante: null as unknown,
  planches: [] as { histoire: string; style: string; cle: string; url: string; valide: boolean }[],
  enregistre: null as unknown,
  /** L'agent de vérification voit une scène remplacée (la retouche a renvoyé autre chose). */
  sceneRemplacee: false,
  /** Le contrôle court des 7 ans et plus trouve un motif éliminatoire. */
  horsSujet: false,
  alertes: [] as string[],
  /** Ce que l'agent voit sur la fiche de l'enfant, essai après essai ("panne" : pas de réponse). */
  fiches: [] as ("bonne" | "fausse" | "panne")[],
  /** Nombre de peluches que l'agent voit sur la page (l'ours brun clair de l'enfant). */
  peluches: 0,
  statut: null as string | null,
}));

async function fausseImage(nom: string): Promise<string> {
  const n = monde.compteur++;
  // Couleur unique et sombre (pas de « cadre blanc » à retirer).
  const buf = await sharp({ create: { width: 16, height: 16, channels: 3, background: { r: (n * 37) % 120, g: (n * 71) % 120, b: (n * 13) % 120 } } })
    .jpeg()
    .toBuffer();
  monde.images.set(nom, buf);
  monde.noms.set(buf.toString("base64"), nom);
  return `https://faux.test/${encodeURIComponent(nom)}`;
}
/** Le nom d'une image envoyée en référence (data URL). */
const nomDe = (dataUrl: unknown) => monde.noms.get(String(dataUrl).split(",")[1] ?? "") ?? "?";

vi.mock("@/lib/jetonsFal", () => ({
  avecJetonFal: <T,>(f: () => Promise<T>) => f(),
  falFetch: async (url: string, init: { body?: string }) => {
    const corps = JSON.parse(init.body ?? "{}") as Record<string, unknown>;
    monde.appels.push({ url, corps });
    const json = (j: unknown) => new Response(JSON.stringify(j), { status: 200, headers: { "Content-Type": "application/json" } });
    if (url.includes("openrouter/router/vision") && /real photo of a child/.test(String(corps.prompt))) {
      const vu = monde.fiches.shift() ?? "bonne";
      if (vu === "panne") return new Response("{}", { status: 503 });
      const photo = { hair: "dark brown", texture: "curly", length: "short", skin: "tan", glasses: false };
      return json({ output: JSON.stringify({ photo, drawing: vu === "bonne" ? photo : { ...photo, texture: "straight", hair: "blond" } }) });
    }
    if (url.includes("openrouter/router/vision")) {
      return json({ output: JSON.stringify({ hair_page: "black", hair_length_page: "short", hair_reference: "black", hair_length_reference: "short", plush_animal: monde.peluches ? "bear" : "", plush_color: monde.peluches ? "light brown" : "", plush_count: monde.peluches, present: {}, head_twisted: false, frame: false, same_scene: !monde.sceneRemplacee }) });
    }
    if (url.includes("openrouter/router")) {
      const systeme = String(corps.system_prompt ?? "");
      const prompt = String(corps.prompt ?? "");
      if (/éditeur jeunesse exigeant pour Encore une histoire/.test(systeme)) {
        const notes = { voix_haute: 5, ritournelle: 5, structure: 5, enfant_agit: 5, personnalisation: 5, feerique: 5, age: 5, fin: 5, fond: 5 };
        return json({ output: JSON.stringify({ eliminatoire: null, notes, justifications: Object.fromEntries(Object.keys(notes).map((k) => [k, "« cité » : bien."])), total: 40, verdict: "accepte", corrections: [] }) });
      }
      if (/INTERDIT de le livrer/.test(systeme)) return json({ output: JSON.stringify({ eliminatoire: monde.horsSujet ? "hors sujet : l'histoire raconte le Petit Poucet, pas Jack." : null }) });
      if (/Doudou \(saisi par le parent\)/.test(prompt)) return json({ output: JSON.stringify({ fille: false, doudou: { nom: "", son: "son doudou", visuel: "" } }) });
      return json({ output: JSON.stringify(monde.histoireSuivante) });
    }
    // Un dessin : une nouvelle fausse image.
    return json({ images: [{ url: await fausseImage(`dessin-${monde.compteur}`) }] });
  },
}));

vi.mock("@/lib/imageFetch", () => {
  const octets = (url: string) => monde.images.get(decodeURIComponent(url.replace("https://faux.test/", "")));
  return {
    fetchAllWithTimeout: async (url: string, init?: { body?: string }) => {
      // Le modèle de ressemblance (PuLID) : un portrait, comme un dessin.
      if (url.includes("flux-pulid")) {
        monde.appels.push({ url, corps: JSON.parse(init?.body ?? "{}") as Record<string, unknown> });
        const image = await fausseImage(`PULID-${monde.compteur}`);
        return { ok: true, status: 200, bytes: Buffer.from(JSON.stringify({ images: [{ url: image }] })), contentType: "application/json" };
      }
      const b = octets(url);
      return b ? { ok: true, bytes: b, contentType: "image/jpeg" } : { ok: false };
    },
    fetchAsDataUrl: async (url: string | null | undefined) => {
      if (!url) return null;
      if (url.startsWith("data:")) return url;
      const b = octets(url);
      return b ? `data:image/jpeg;base64,${b.toString("base64")}` : null;
    },
    resolveImages: async (urls: unknown[]) => urls,
  };
});

vi.mock("@/lib/blobStore", () => ({
  blobEnabled: () => false,
  compressImage: async (bytes: Buffer, mime: string) => ({ bytes, mime }),
  putBlob: async () => "",
  isPrivateBlobRef: () => false,
}));

vi.mock("@/lib/budget", async (orig) => ({ ...(await orig<object>()), noterDepense: async () => undefined, budgetDepasse: async () => false }));
vi.mock("@/lib/notifications", () => ({
  alerterAdmin: async (sujet: string) => void monde.alertes.push(sujet),
  notifierRelecture: async () => undefined,
  notifierLivrePret: async () => undefined,
  notifierEchecHistoire: async () => undefined,
}));
vi.mock("@/lib/bookPipeline", () => ({ signer: () => "", lancerIllustrations: async () => undefined }));

vi.mock("@/lib/prisma", async () => {
  const { BIBLIOTHEQUE_DEPART } = await import("@/lib/bibliothequeDepart");
  const exemples = BIBLIOTHEQUE_DEPART.map((e) => ({ ...e, id: `depart:${e.cle}`, source: "depart", actif: true, utilisations: 0 }));
  const sql = (s: TemplateStringsArray | string) => (typeof s === "string" ? s : s.join("?"));
  return {
    prisma: {
      $executeRaw: async () => 0,
      $executeRawUnsafe: async () => 0,
      $transaction: async (x: unknown) => x,
      $queryRaw: async (s: TemplateStringsArray, ...v: unknown[]) => {
        const q = sql(s);
        if (q.includes('FROM "Exemple"')) {
          if (q.includes("ANY")) return exemples.filter((e) => (v[0] as string[]).includes(e.id));
          if (q.includes("type = 'trame'")) return exemples.filter((e) => e.type === "trame" && e.ageMin <= Number(v[0]) && e.ageMax >= Number(v[1]));
          return exemples.filter((e) => e.ageMin - 1 <= Number(v[0]) && e.ageMax + 1 >= Number(v[1]));
        }
        if (q.includes('FROM "Planche"')) return monde.planches.filter((p) => p.histoire === v[0] && p.style === v[1]).map((p) => ({ ...p, deDos: null, verdict: null }));
        return [];
      },
      book: {
        update: async ({ data }: { data: { pages?: unknown; status?: string } }) => {
          if (data.pages) monde.enregistre = data.pages;
          if (data.status) monde.statut = data.status;
          return {};
        },
        findMany: async () => [],
      },
    },
  };
});

/* ─── Les modules réels, chargés après les faux ─── */

let portrait = { base64: "", mime: "image/jpeg" };
let photo = { base64: "", mime: "image/jpeg" };
beforeAll(async () => {
  process.env.FAL_API_KEY = "test";
  process.env.IMAGE_PROVIDER = "fal";
  process.env.FACE_PROVIDER = "none";
  process.env.QA_ILLUSTRATIONS = "off";
  await fausseImage("PORTRAIT VALIDÉ");
  portrait = { base64: monde.images.get("PORTRAIT VALIDÉ")!.toString("base64"), mime: "image/jpeg" };
  await fausseImage("PHOTO DU PARENT");
  photo = { base64: monde.images.get("PHOTO DU PARENT")!.toString("base64"), mime: "image/jpeg" };
});
afterEach(() => {
  monde.appels.length = 0;
  monde.planches.length = 0;
  monde.enregistre = null;
  monde.sceneRemplacee = false;
  monde.horsSujet = false;
  monde.alertes.length = 0;
  monde.fiches.length = 0;
  monde.peluches = 0;
  monde.statut = null;
});

const ecritures = () => monde.appels.filter((a) => a.url.includes("openrouter/router") && !a.url.includes("vision") && !/éditeur jeunesse exigeant|INTERDIT de le livrer/.test(String(a.corps.system_prompt)));
const dessins = () => monde.appels.filter((a) => !a.url.includes("openrouter"));
const refs = (a: Appel) => ((a.corps.image_urls as string[] | undefined) ?? []).map(nomDe);

/** Une histoire écrite « par l'IA », valide, en français. */
function histoire(titre: string, prenom: string, cast: { nom: string; visuel: string }[], pages: { texte: string; scene: string; presents: string[] }[]) {
  return {
    plan: { objet_cle: "x", compagnon: "x", ritournelle: "x", emotion_depart: "x", emotion_arrivee: "x", cases: [], accroche_suite: "x" },
    titre,
    personnages: `${prenom} (hero): a red t-shirt, blue jeans. ${cast.map((c) => `${c.nom}: ${c.visuel}`).join(". ")}`,
    cast,
    // Au moins 4 pages (règle du livre), et des scènes assez détaillées pour le vérificateur.
    pages: [...pages, ...Array.from({ length: Math.max(0, 4 - pages.length) }, () => ({ texte: `${prenom} rentre à la maison en souriant.`, scene: "", presents: [] }))].map((p) => ({
      texte: p.texte,
      scene_illustration: `${p.scene || `${prenom} walks home smiling`}, in a soft storybook setting with warm evening light, medium shot.`,
      presents: p.presents,
    })),
    resume: "Résumé de l'histoire.",
    fils: "La suite reste ouverte.",
    faits: "Rien.",
    suites: ["Une suite drôle.", "Une suite aventure.", "Une suite tendre."],
  };
}

/** L'histoire écrite, ou l'erreur telle quelle (le test échoue avec le vrai message). */
function histoireDe(r: { ok: true; story: unknown } | { ok: false; message: string }): never {
  if (!r.ok) throw new Error(r.message);
  return r.story as never;
}

/** Comme le site : une histoire écrite par l'IA est relue avant d'être livrée. */
async function relire(story: never, req: unknown): Promise<never> {
  const { relireHistoire } = await import("@/lib/storyGenerator");
  return (await relireHistoire(story, req as never)) as never;
}

const reqBase = { childFirstName: "Kamil", childAge: 6, longueur: "moyenne" as const, style: "anim3d" as const, parent: "Papa", genre: "garcon" as const };

/* ─── Les scénarios ─── */

describe("Jack et le haricot magique (classique écrit par l'IA)", () => {
  it("l'autrice reçoit Jack, jamais la trame du Petit Poucet ; chaque page reçoit le portrait validé", async () => {
    const { generateStory, relireHistoire } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    const { illustrateStory } = await import("@/lib/storyGenerator");
    const geant = { nom: "Bougon", visuel: "GIANT: a huge clumsy but kind giant with a curly brown beard, patched green coat" };
    monde.histoireSuivante = histoire("Kamil et le haricot géant", "Kamil", [geant], [
      { texte: "Kamil échange la vache contre trois haricots qui brillent.", scene: "Kamil holds three glowing beans in a farmyard, medium shot.", presents: [] },
      { texte: "Au matin, une tige immense monte jusqu'aux nuages. Kamil grimpe.", scene: "Kamil climbs a giant beanstalk above the clouds, wide shot.", presents: [] },
      { texte: "Dans le château, Bougon le géant ronfle. Kamil avance sur la pointe des pieds.", scene: "Kamil tiptoes past Bougon sleeping in a cloud castle.", presents: ["Bougon"] },
      { texte: "Bougon se réveille et sourit : Kamil devient son ami.", scene: "Bougon smiles at Kamil, close-up.", presents: ["Bougon"] },
    ]);
    // Héros validé ET vraie photo (elle accompagne désormais le héros validé).
    const req = { ...reqBase, mode: "theme" as const, themeId: "haricot-magique", herosId: "h1", photo };
    const r = await generateStory(req, { illustrer: false, relire: false });
    expect(r.ok).toBe(true);
    const demande = ecritures().map((a) => String(a.corps.prompt)).join("\n");
    expect(demande).toContain("Jack et le haricot magique");
    expect(demande).not.toContain("TRAME IMPOSÉE");
    expect(demande).not.toMatch(/Poucet/);

    const relue = await relireHistoire(histoireDe(r), req);
    // La relectrice connaît la demande du parent : elle peut refuser une histoire hors sujet.
    const relecture = monde.appels.find((x) => /éditeur jeunesse exigeant/.test(String(x.corps.system_prompt)))!;
    expect(String(relecture.corps.system_prompt)).toContain("HORS SUJET (motif éliminatoire)");
    expect(String(relecture.corps.prompt)).toContain("LA DEMANDE DU PARENT : le thème « Jack et le haricot magique »");
    await livrer({ bookId: "b1", req, portrait, tentative: 1 }, relue);
    const enregistree = monde.enregistre as { titre: string; pages: { scene_illustration: string }[] };
    // Grand classique : le nom du conte reste dans le titre (l'IA avait écrit « Kamil et le haricot géant »).
    expect(enregistree.titre).toBe("Kamil dans « Jack et le haricot magique »");
    for (const p of enregistree.pages) expect(p.scene_illustration).toContain("ONLY these characters are visible");

    monde.appels.length = 0;
    const { story } = await illustrateStory(enregistree as never, req, portrait, { controle: false });
    const d = dessins();
    const ficheHeros = d.find((a) => String(a.corps.prompt).includes("Character model sheet of the hero"))!;
    expect(refs(ficheHeros)).toEqual(["PORTRAIT VALIDÉ"]);
    const pages = d.filter((a) => !String(a.corps.prompt).includes("Character model sheet"));
    expect(pages.length).toBe(5); // couverture + 4 pages
    // La vraie photo porte la ressemblance de chaque page ; la fiche du héros, sa tenue.
    for (const a of pages) expect(refs(a)).toContain("PHOTO DU PARENT");
    // La page avec le géant reçoit aussi sa fiche.
    const ficheGeant = d.find((a) => String(a.corps.prompt).includes("Character model sheet of Bougon"))!;
    expect(ficheGeant).toBeTruthy();
    expect(story.pages.every((p) => p.imageUrl)).toBe(true);
  });
});

describe("Le Petit Poucet (histoire toute prête, planches validées)", () => {
  it("aucune phrase écrite par l'IA, le nouveau titre, et chaque retouche reçoit le portrait validé", async () => {
    const { maitressePour } = await import("@/lib/histoiresMaitresses");
    const { histoireDepuisMaitresse } = await import("@/lib/maitresseGenerateur");
    const { clesPlanches } = await import("@/lib/planches");
    const { illustrateStory } = await import("@/lib/storyGenerator");
    const h = maitressePour("petit-poucet", 6)!;
    for (const k of clesPlanches(h)) monde.planches.push({ histoire: h.id, style: "anim3d", cle: k.cle, url: await fausseImage(`planche ${k.cle}`), valide: true });

    const req = { ...reqBase, mode: "theme" as const, themeId: "petit-poucet", herosId: "h1", photo };
    const story = await histoireDepuisMaitresse(h, req);
    expect(story.titre).toBe("Kamil au pays du Petit Poucet");
    expect(ecritures().filter((a) => !/Doudou \(saisi/.test(String(a.corps.prompt))).length).toBe(0);

    monde.appels.length = 0;
    const { story: illustre } = await illustrateStory(story, req, portrait, { controle: false });
    const retouches = dessins().filter((a) => String(a.corps.prompt).startsWith("Image 1 is a finished, approved book page"));
    expect(retouches.length).toBeGreaterThan(0);
    for (const a of retouches) {
      const r = refs(a);
      expect(r[0]).toMatch(/^planche /); // on part toujours de la planche validée
      const prompt = String(a.corps.prompt);
      // Enfant de face : son vrai visage, d'après la vraie photo, sans changer l'expression de la planche.
      // Vraiment de dos (page 8) : seulement ses cheveux, d'après la photo aussi.
      if (prompt.includes("the big child")) expect(r).toContain("PHOTO DU PARENT");
      if (prompt.includes("the big child") && !prompt.includes("FROM BEHIND")) expect(prompt).toContain("KEEP the facial expression");
    }
    // Seule la page 8 a l'enfant de dos (le parent de dos de la page 1 ne compte pas).
    expect(retouches.filter((a) => String(a.corps.prompt).includes("FROM BEHIND")).length).toBe(1);
    expect(illustre.couvertureUrl).toBeTruthy();
  });
});

describe("L'agent fait refaire une page retouchée", () => {
  it("scène remplacée (Kamil debout à la place de la page) : refaite depuis la planche, avec le vrai visage", async () => {
    const { maitressePour } = await import("@/lib/histoiresMaitresses");
    const { histoireDepuisMaitresse } = await import("@/lib/maitresseGenerateur");
    const { clesPlanches, controlerRetouches } = await import("@/lib/planches");
    const { illustrateStory } = await import("@/lib/storyGenerator");
    const h = maitressePour("petit-poucet", 6)!;
    for (const k of clesPlanches(h)) monde.planches.push({ histoire: h.id, style: "anim3d", cle: k.cle, url: await fausseImage(`planche ${k.cle}`), valide: true });
    const req = { ...reqBase, mode: "theme" as const, themeId: "petit-poucet" };
    const { story } = await illustrateStory(await histoireDepuisMaitresse(h, req), req, portrait, { controle: false });
    monde.appels.length = 0;
    monde.sceneRemplacee = true;
    const { story: controle } = await controlerRetouches(story, Date.now() + 60_000, portrait, photo);
    const vision = monde.appels.find((a) => a.url.includes("vision"))!;
    expect(String(vision.corps.prompt)).toContain('"same_scene"');
    const refaites = dessins().filter((a) => String(a.corps.prompt).includes("keep EXACTLY the scene of the original page"));
    expect(refaites.length).toBeGreaterThan(0);
    for (const a of refaites) {
      expect(refs(a)[0]).toMatch(/^planche /);
      expect(refs(a)).toContain("PHOTO DU PARENT");
    }
    expect(controle.controleImages?.refaites).toBe(refaites.length);
    // Ici l'agent refuse aussi la page refaite : le livre est retenu pour l'atelier, jamais envoyé tel quel.
    expect(controle.imagesARevoir?.length).toBe(refaites.length);

    // Quand la page refaite est bonne, le livre part normalement (page 1 : l'enfant et son ours).
    monde.appels.length = 0;
    monde.peluches = 1;
    let vus = 0;
    Object.defineProperty(monde, "sceneRemplacee", { configurable: true, get: () => vus++ === 0 });
    const { story: repare } = await controlerRetouches({ ...story, planches: { ...story.planches!, retouchees: [0] } }, Date.now() + 60_000, portrait, photo);
    Object.defineProperty(monde, "sceneRemplacee", { configurable: true, writable: true, value: false });
    expect(repare.controleImages?.refaites).toBe(1);
    expect(repare.imagesARevoir).toBeUndefined();
  });
});

describe("Idée libre avec maman en photo", () => {
  it("maman a sa fiche et son visage ; ni foule ni plus de deux personnages par image", async () => {
    const { generateStory, illustrateStory } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    const maman = { nom: "Sarah", visuel: "HUMAN WOMAN: a smiling woman with long curly black hair, green sweater" };
    const chat = { nom: "Moka", visuel: "CAT: a small grey cat" };
    const fee = { nom: "Lili", visuel: "FAIRY: a tiny fairy with a green dress" };
    monde.histoireSuivante = histoire("Kamil et la cabane des nuages", "Kamil", [maman, chat, fee], [
      { texte: "Kamil et Sarah construisent une cabane dans les nuages.", scene: "Kamil and Sarah build a cloud hut.", presents: ["Sarah"] },
      { texte: "Moka le chat et Lili la fée arrivent, avec Sarah.", scene: "Kamil, Sarah, Moka and Lili sit in the hut.", presents: ["Sarah", "Moka", "Lili"] },
    ]);
    const req = {
      ...reqBase,
      mode: "libre" as const,
      prompt: "Kamil construit une cabane dans les nuages avec sa maman.",
      extras: [{ name: "Sarah", role: "maman", appearance: "long curly black hair, brown eyes" }],
    };
    const r = await generateStory(req, { illustrer: false, relire: false });
    const demande = ecritures().map((a) => String(a.corps.prompt)).join("\n");
    expect(demande).toContain("AUTRES PERSONNAGES RÉELS");
    expect(demande).toContain("HUMAN WOMAN");
    await livrer({ bookId: "b2", req, portrait, tentative: 1 }, await relire(histoireDe(r), req));
    const enregistree = monde.enregistre as { pages: { presents?: string[]; scene_illustration: string }[] };
    expect(enregistree.pages[1]!.presents!.length).toBeLessThanOrEqual(2);
    expect(enregistree.pages[1]!.scene_illustration).toContain("no crowd");

    monde.appels.length = 0;
    await illustrateStory(enregistree as never, req, portrait, { controle: false });
    const d = dessins();
    expect(d.some((a) => String(a.corps.prompt).includes("Character model sheet of Sarah"))).toBe(true);
    // La règle de dessin laisse voir le visage d'un proche qui a sa fiche.
    expect(d.some((a) => String(a.corps.prompt).includes("a character WITH a reference sheet (mother, father, sister, grandparent…) is drawn fully, face visible"))).toBe(true);
  });
});

describe("La fiche de l'enfant est comparée à sa photo avant de dessiner les pages", () => {
  const dessinerFiche = () => {
    const corrections: (string | undefined)[] = [];
    const dessiner = async (correction?: string) => {
      corrections.push(correction);
      return { imageUrl: "data:image/jpeg;base64,xx", base64: portrait.base64, mime: "image/jpeg" };
    };
    return { corrections, dessiner };
  };
  it("fiche ressemblante : un seul dessin ; boucles devenues raides : un second dessin avec la correction", async () => {
    const { ficheHerosVerifiee } = await import("@/lib/storyGenerator");
    process.env.QA_ILLUSTRATIONS = "";
    try {
      let f = dessinerFiche();
      monde.fiches.push("bonne");
      expect((await ficheHerosVerifiee(f.dessiner, photo)).ecart).toBeUndefined();
      expect(f.corrections.length).toBe(1);

      f = dessinerFiche();
      monde.fiches.push("fausse", "bonne");
      expect((await ficheHerosVerifiee(f.dessiner, photo)).ecart).toBeUndefined();
      expect(f.corrections.length).toBe(2);
      expect(f.corrections[1]).toContain("curly");
    } finally {
      process.env.QA_ILLUSTRATIONS = "off";
    }
  });
  it("toujours fausse, ou comparaison en panne : l'écart est noté et la porte de qualité retient le livre", async () => {
    const { ficheHerosVerifiee } = await import("@/lib/storyGenerator");
    const { porteQualite } = await import("@/lib/porteQualite");
    process.env.QA_ILLUSTRATIONS = "";
    try {
      let f = dessinerFiche();
      monde.fiches.push("fausse", "fausse");
      const fausse = await ficheHerosVerifiee(f.dessiner, photo);
      expect(fausse.ecart).toContain("curly");
      f = dessinerFiche();
      // Une panne passagère ne retient pas un livre : second essai. Deux pannes de suite : l'écart est noté.
      monde.fiches.push("panne", "bonne");
      expect((await ficheHerosVerifiee(f.dessiner, photo)).ecart).toBeUndefined();
      f = dessinerFiche();
      monde.fiches.push("panne", "panne");
      expect((await ficheHerosVerifiee(f.dessiner, photo)).ecart).toContain("n'a pas pu");
      const livre = { titre: "t", couvertureUrl: "c", pages: [{ texte: "a", scene_illustration: "b", imageUrl: "i" }], controleImages: { verifiees: 2, refaites: 0 }, ficheEcart: fausse.ecart };
      expect(porteQualite(livre as never, { pagesApercu: 3, imagesAttendues: true, controleAttendu: true }).ok).toBe(false);
    } finally {
      process.env.QA_ILLUSTRATIONS = "off";
    }
  });
});

describe("Les mots de l'enfant et le mot du parent", () => {
  it("les réponses de l'enfant sont données à l'autrice ; la dédicace et « imaginée par » suivent le livre", async () => {
    const { generateStory } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    monde.histoireSuivante = histoire("Kamil et Biscotte", "Kamil", [{ nom: "Biscotte", visuel: "DRAGON: a small orange dragon with a round belly" }], [
      { texte: "Kamil rencontre Biscotte, un dragon qui a peur du noir sous le lit.", scene: "Kamil meets Biscotte the small orange dragon in his bedroom", presents: ["Biscotte"] },
    ]);
    const req = {
      ...reqBase,
      mode: "libre" as const,
      prompt: "Kamil et son dragon chassent le noir sous le lit.",
      motsEnfant: { compagnon: "un dragon qui s'appelle Biscotte", peur: "du noir sous le lit", rire: "quand papa fait le singe" },
    };
    const r = await generateStory(req, { illustrer: false, relire: false });
    const demande = ecritures().map((a) => String(a.corps.prompt)).join("\n");
    expect(demande).toContain("LES MOTS DE KAMIL");
    expect(demande).toContain("un dragon qui s'appelle Biscotte");
    expect(demande).toContain("du noir sous le lit");
    expect(demande).toContain("quand papa fait le singe");
    const complement = { dedicace: { texte: "Pour Kamil, qui n'a peur de rien.", signature: "Papa et Maman" }, imaginePar: "Kamil" };
    await livrer({ bookId: "b-mots", req, portrait, complement, tentative: 1 }, await relire(histoireDe(r), req));
    const enregistre = monde.enregistre as { dedicace?: { texte: string; signature?: string }; imaginePar?: string };
    expect(enregistre.dedicace).toEqual(complement.dedicace);
    expect(enregistre.imaginePar).toBe("Kamil");
  });
  it("le livre numérique déjà payé est déduit du livre relié", async () => {
    const { prixImprimeApresDeduction } = await import("@/lib/products");
    expect(prixImprimeApresDeduction(3990, 699)).toBe(3291);
    expect(prixImprimeApresDeduction(3990, 990)).toBe(3000);
    expect(prixImprimeApresDeduction(3990, 0)).toBe(3990);
    expect(prixImprimeApresDeduction(3990, 99999)).toBe(100);
  });
});

describe("Une histoire écrite par l'IA ne part jamais sans relecture", () => {
  it("relecture en panne : l'histoire est retenue dans l'atelier, aucune image n'est dessinée", async () => {
    const { generateStory } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    monde.histoireSuivante = histoire("Kamil et le nuage", "Kamil", [], [
      { texte: "Kamil regarde un nuage qui descend dans le jardin.", scene: "Kamil watches a soft cloud landing in the garden", presents: [] },
    ]);
    const req = { ...reqBase, mode: "libre" as const, prompt: "Kamil et un nuage qui descend dans le jardin." };
    const r = await generateStory(req, { illustrer: false, relire: false });
    monde.appels.length = 0;
    await livrer({ bookId: "b-non-relu", req, portrait, tentative: 1 }, histoireDe(r)); // pas de relecture
    expect(monde.statut).toBe("draft");
    expect(monde.alertes.join(" ")).toContain("relecture");
    expect(dessins().length).toBe(0);
  });
});

describe("Histoires des 7 ans et plus", () => {
  it("un contrôle court connaît la demande du parent ; hors sujet : l'histoire est éliminée (elle sera réécrite), sinon elle part", async () => {
    const { generateStory, relireHistoire } = await import("@/lib/storyGenerator");
    monde.histoireSuivante = histoire("Kamil et le haricot géant", "Kamil", [], [
      { texte: "Kamil plante un haricot qui brille dans le jardin de sa grand-mère.", scene: "Kamil plants a glowing bean in the garden", presents: [] },
    ]);
    const req = { ...reqBase, childAge: 9, mode: "theme" as const, themeId: "haricot-magique" };
    const r = await generateStory(req, { illustrer: false, relire: false });
    const bonne = await relireHistoire(histoireDe(r), req);
    const controle = monde.appels.find((x) => /INTERDIT de le livrer/.test(String(x.corps.system_prompt)))!;
    expect(String(controle.corps.prompt)).toContain("LA DEMANDE DU PARENT : le thème « Jack et le haricot magique »");
    expect(bonne.qualite?.accepte).toBe(true);
    expect(bonne.qualite?.eliminatoire ?? null).toBeNull();

    monde.horsSujet = true;
    const mauvaise = await relireHistoire(histoireDe(r), req);
    expect(mauvaise.qualite?.accepte).toBe(false);
    expect(mauvaise.qualite?.eliminatoire).toContain("hors sujet");
  });
});

describe("Le style choisi par le parent", () => {
  it("toutes les images sont demandées dans ce style, y compris pour un grand classique comme Jack", async () => {
    const { generateStory, illustrateStory } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    const { consigneStylePour } = await import("@/lib/bibleVisuelle");
    for (const style of ["aquarelle", "bd"] as const) {
      monde.appels.length = 0;
      monde.histoireSuivante = histoire("Kamil et le haricot géant", "Kamil", [], [
        { texte: "Kamil plante un haricot qui brille.", scene: "Kamil plants a glowing bean in the garden", presents: [] },
      ]);
      const req = { ...reqBase, style, mode: "theme" as const, themeId: "haricot-magique", photo };
      const r = await generateStory(req, { illustrer: false, relire: false });
      await livrer({ bookId: `s-${style}`, req, portrait, tentative: 1 }, await relire(histoireDe(r), req));
      monde.appels.length = 0;
      const { story } = await illustrateStory(monde.enregistre as never, req, portrait, { controle: false });
      expect(story.style).toBe(style);
      const d = dessins();
      expect(d.length).toBe(6); // fiche du héros + couverture + 4 pages
      for (const a of d) expect(String(a.corps.prompt)).toContain(consigneStylePour(style).slice(0, 80));
    }
  });
});

describe("Jusqu'à trois proches avec leur photo", () => {
  it("chacun a sa fiche dessinée d'après SA photo ; au plus deux à côté de l'enfant par image ; aucune photo gardée en file d'attente", async () => {
    const { generateStory, illustrateStory } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    const proches = [
      { nom: "Sarah", role: "maman", visuel: "HUMAN WOMAN: a smiling woman with long curly black hair, green sweater" },
      { nom: "Karim", role: "papa", visuel: "HUMAN MAN: a tall man with a short beard, blue shirt" },
      { nom: "Lina", role: "sœur", visuel: "HUMAN GIRL: a little girl with two braids, yellow dress" },
    ];
    const photos: Record<string, { base64: string; mime: string }> = {};
    for (const p of proches) {
      await fausseImage(`PHOTO DE ${p.nom}`);
      photos[p.nom] = { base64: monde.images.get(`PHOTO DE ${p.nom}`)!.toString("base64"), mime: "image/jpeg" };
    }
    monde.histoireSuivante = histoire("Kamil et le pique-nique des étoiles", "Kamil", proches.map(({ nom, visuel }) => ({ nom, visuel })), [
      { texte: "Kamil prépare le panier avec Sarah.", scene: "Kamil and Sarah pack a picnic basket", presents: ["Sarah"] },
      { texte: "Karim porte Lina sur ses épaules, Kamil court devant.", scene: "Kamil runs ahead of Karim carrying Lina", presents: ["Karim", "Lina"] },
      { texte: "Toute la famille regarde les étoiles : Kamil, Sarah, Karim et Lina.", scene: "Kamil, Sarah, Karim and Lina watch the stars", presents: ["Sarah", "Karim", "Lina"] },
    ]);
    const req = {
      ...reqBase,
      mode: "libre" as const,
      prompt: "Kamil part en pique-nique sous les étoiles avec sa famille.",
      photo,
      extras: proches.map((p) => ({ name: p.nom, role: p.role, appearance: "décrit depuis la photo", photo: photos[p.nom] })),
    };
    const r = await generateStory(req, { illustrer: false, relire: false });
    await livrer({ bookId: "b5", req, portrait, tentative: 1 }, await relire(histoireDe(r), req));
    const enregistree = monde.enregistre as { pages: { presents?: string[] }[] };
    for (const p of enregistree.pages) expect((p.presents ?? []).length).toBeLessThanOrEqual(2);
    // Rien de ce qui est enregistré dans le livre ne contient une photo.
    expect(JSON.stringify(enregistree)).not.toContain(photos.Sarah!.base64);

    monde.appels.length = 0;
    await illustrateStory(enregistree as never, req, portrait, { controle: false });
    for (const p of proches) {
      const fiche = dessins().find((a) => String(a.corps.prompt).includes(`Character model sheet of ${p.nom}`))!;
      expect(refs(fiche)).toEqual([`PHOTO DE ${p.nom}`]);
      expect(String(fiche.corps.prompt)).toContain(`is a real photo of ${p.nom}`);
    }

    // Livre mis en file d'attente (crédit de dessin épuisé) : aucune photo n'est conservée.
    const { mettreEnAttente } = await import("@/lib/attenteIllustrations");
    const ecrit: string[] = [];
    const { prisma } = await import("@/lib/prisma");
    (prisma as unknown as { $executeRaw: unknown }).$executeRaw = async (_s: TemplateStringsArray, ...v: unknown[]) => {
      ecrit.push(JSON.stringify(v));
      return 0;
    };
    await mettreEnAttente("b5", req, enregistree as never);
    const garde = ecrit.join(" ");
    expect(garde).toContain("Sarah");
    for (const b of [photo.base64, ...Object.values(photos).map((x) => x.base64)]) expect(garde).not.toContain(b);
  });
});

describe("Personnages maison", () => {
  it("un dragon maison validé est repris tel quel ; un dragon rouge demandé garde son propre dessin", async () => {
    const { generateStory, illustrateStory } = await import("@/lib/storyGenerator");
    const { livrer } = await import("@/lib/livraison");
    const { PERSONNAGES_MAISON, HISTOIRE_MAISON } = await import("@/lib/personnagesMaison");
    const dragonMaison = PERSONNAGES_MAISON.find((p) => p.id === "dragon")!;
    const remplir = async () => monde.planches.push({ histoire: HISTOIRE_MAISON, style: "anim3d", cle: "dragon", url: await fausseImage("DRAGON MAISON"), valide: true });

    // 1. L'histoire choisit le dragon maison.
    await remplir();
    monde.histoireSuivante = histoire("Kamil et le dragon", "Kamil", [{ nom: "Pistache", visuel: dragonMaison.visuel }], [
      { texte: "Kamil trouve Pistache, un petit dragon, dans le jardin.", scene: "Kamil meets Pistache in the garden.", presents: ["Pistache"] },
    ]);
    const req = { ...reqBase, mode: "libre" as const, prompt: "Kamil trouve un bébé dragon dans le jardin." };
    let r = await generateStory(req, { illustrer: false, relire: false });
    expect(ecritures().map((a) => String(a.corps.prompt)).join("\n")).toContain("PERSONNAGES DE LA MAISON");
    await livrer({ bookId: "b3", req, portrait, tentative: 1 }, await relire(histoireDe(r), req));
    const avecMaison = monde.enregistre as { cast: { maison?: string }[] };
    expect(avecMaison.cast[0]!.maison).toBe("dragon");
    monde.appels.length = 0;
    await illustrateStory(avecMaison as never, req, portrait, { controle: false });
    expect(dessins().some((a) => String(a.corps.prompt).includes("Character model sheet of Pistache"))).toBe(false);
    expect(dessins().filter((a) => !String(a.corps.prompt).includes("Character model sheet")).some((a) => refs(a).includes("DRAGON MAISON"))).toBe(true);

    // 2. Le parent voulait un dragon rouge : pas le dragon maison.
    monde.appels.length = 0;
    monde.planches.length = 0;
    await remplir();
    monde.histoireSuivante = histoire("Kamil et le dragon rouge", "Kamil", [{ nom: "Braise", visuel: "DRAGON: a big red dragon with golden wings" }], [
      { texte: "Kamil rencontre Braise, un grand dragon rouge.", scene: "Kamil meets Braise.", presents: ["Braise"] },
    ]);
    r = await generateStory({ ...req, prompt: "Kamil et un dragon rouge" }, { illustrer: false, relire: false });
    await livrer({ bookId: "b4", req, portrait, tentative: 1 }, await relire(histoireDe(r), req));
    expect((monde.enregistre as { cast: { maison?: string }[] }).cast[0]!.maison).toBeUndefined();
  });
});

describe("Le formulaire s'ouvre sur l'histoire demandée", () => {
  it("Jack depuis le catalogue reste Jack (jamais remplacé par le Petit Poucet)", async () => {
    const { themeDeDepart, HISTOIRES_INVENTEES } = await import("@/lib/themes");
    if (HISTOIRES_INVENTEES) {
      expect(themeDeDepart("haricot-magique").theme.id).toBe("haricot-magique");
      expect(themeDeDepart("haricot-magique").indispo).toBeNull();
    } else {
      // Histoires inventées fermées : Jack (écrit par l'IA) n'est pas remplacé en silence, on dit qu'il arrive.
      expect(themeDeDepart("haricot-magique").indispo).toBeTruthy();
    }
    // Un thème pas encore disponible : on le dit.
    const noel = themeDeDepart("noel");
    expect(noel.theme.id).not.toBe("noel");
    expect(noel.indispo).toBeTruthy();
  });
});

describe("Dessiner plusieurs fois, et choisir", () => {
  it("le parent reçoit trois portraits différents, tous d'après sa photo", async () => {
    const { dessinerPortrait } = await import("@/lib/heros");
    const r = await dessinerPortrait(photo, "short curly dark brown hair, brown eyes, tan skin", "anim3d", 3);
    if ("erreur" in r) throw new Error(r.erreur);
    expect(r.portraits).toHaveLength(3);
    const d = dessins();
    expect(d).toHaveLength(3);
    for (const a of d) expect(refs(a)).toContain("PHOTO DU PARENT");
  });

  it("« Redessiner » une planche : trois versions proposées, la planche en service n'est jamais touchée", async () => {
    const { maitressePour } = await import("@/lib/histoiresMaitresses");
    const { clesPlanches, dessinerVersions } = await import("@/lib/planches");
    const h = maitressePour("petit-poucet", 6)!;
    monde.planches.push({ histoire: h.id, style: "anim3d", cle: "fiche:enfant", url: await fausseImage("FICHE NEUTRE"), valide: true });
    for (const k of clesPlanches(h)) monde.planches.push({ histoire: h.id, style: "anim3d", cle: k.cle, url: await fausseImage(`planche ${k.cle}`), valide: true });
    const cle = clesPlanches(h).find((k) => k.index === 8)!.cle;
    // Les valeurs de chaque écriture en base, dans l'ordre.
    const sql: unknown[][] = [];
    const { prisma } = await import("@/lib/prisma");
    (prisma as unknown as { $executeRaw: unknown }).$executeRaw = async (_s: TemplateStringsArray, ...v: unknown[]) => {
      sql.push(v);
      return 0;
    };

    const r = await dessinerVersions(h, "anim3d", cle);
    expect(r).toEqual({ dessinees: 3, erreurs: [] });
    const d = dessins();
    expect(d).toHaveLength(3);
    for (const a of d) expect(refs(a)).toContain("FICHE NEUTRE");
    // Écritures : les anciennes versions effacées, puis candidat1..3 ; jamais la clé en service elle-même.
    const cles = sql.flatMap((v) => v.filter((x): x is string => typeof x === "string" && x.startsWith(cle)));
    expect(cles).not.toContain(cle);
    expect(cles.filter((c) => /:candidat[123]$/.test(c)).sort()).toEqual([`${cle}:candidat1`, `${cle}:candidat2`, `${cle}:candidat3`]);
  });
});

describe("La ressemblance allumée : la photo elle-même est transformée", () => {
  it("les trois portraits viennent de la photo transformée (Kontext), dans le style du livre, sans redessiner un nouvel enfant", async () => {
    process.env.FACE_PROVIDER = "fal";
    try {
      const { dessinerPortrait } = await import("@/lib/heros");
      const r = await dessinerPortrait(photo, "cheveux bruns", "anim3d", 3, "a young boy, short messy dark brown hair");
      if ("erreur" in r) throw new Error(r.erreur);
      expect(r.portraits).toHaveLength(3);
      const kontext = monde.appels.filter((a) => a.url.includes("flux-pro/kontext"));
      expect(kontext).toHaveLength(3);
      for (const a of kontext) {
        expect(String(a.corps.image_url)).toContain(photo.base64.slice(0, 40)); // la vraie photo, transformée
        expect(String(a.corps.prompt)).toContain("Transform this photo into a 3D animated film style");
        expect(String(a.corps.prompt)).toContain("Keep exactly the same child");
      }
      expect(new Set(kontext.map((a) => a.corps.seed)).size).toBe(3);
      // Ni PuLID ni le dessinateur des pages : un seul appel par portrait.
      expect(monde.appels.filter((a) => !a.url.includes("flux-pro/kontext") && !a.url.includes("openrouter"))).toHaveLength(0);
    } finally {
      process.env.FACE_PROVIDER = "none";
    }
  });
});

describe("Toutes les histoires dans tous les styles", () => {
  it("le Petit Poucet en aquarelle : même texte, pas de planches 3D, chaque image dessinée en aquarelle pour ce livre", async () => {
    const { maitressePour } = await import("@/lib/histoiresMaitresses");
    const { histoireDepuisMaitresse } = await import("@/lib/maitresseGenerateur");
    const { clesPlanches } = await import("@/lib/planches");
    const { illustrateStory } = await import("@/lib/storyGenerator");
    const h = maitressePour("petit-poucet", 6)!;
    // Les planches 3D existent et sont validées : elles ne doivent pas servir à un livre en aquarelle.
    for (const k of clesPlanches(h)) monde.planches.push({ histoire: h.id, style: "anim3d", cle: k.cle, url: await fausseImage(`planche ${k.cle}`), valide: true });
    const req = { ...reqBase, style: "aquarelle" as const, mode: "theme" as const, themeId: "petit-poucet" };
    const story = await histoireDepuisMaitresse(h, req);
    const en3d = await histoireDepuisMaitresse(h, { ...req, style: "anim3d" as const });
    expect(story.planches).toBeUndefined();
    expect(en3d.planches).toBeTruthy();
    expect(story.pages.map((p) => p.texte)).toEqual(en3d.pages.map((p) => p.texte));

    monde.appels.length = 0;
    const { story: illustre } = await illustrateStory(story, req, portrait, { controle: false });
    const d = dessins();
    expect(d.some((a) => String(a.corps.prompt).startsWith("Image 1 is a finished, approved book page"))).toBe(false);
    const pages = d.filter((a) => !String(a.corps.prompt).includes("Character model sheet"));
    expect(pages.length).toBeGreaterThan(5);
    const { FICHES_STYLE } = await import("@/lib/bibleVisuelle");
    for (const a of pages) expect(String(a.corps.prompt)).toContain(FICHES_STYLE.aquarelle!.technique);
    expect(illustre.style).toBe("aquarelle");
    expect(illustre.pages.every((p) => p.imageUrl)).toBe(true);
  });
});

describe("Le Petit Poucet ne remplace jamais l'histoire choisie", () => {
  it("pour CHAQUE histoire du catalogue et pour une idée libre, l'autrice reçoit cette histoire-là, jamais le Poucet", async () => {
    const { generateStory } = await import("@/lib/storyGenerator");
    // (Teste l'autrice elle-même, même quand ces thèmes ne sont pas proposés aux parents.)
    const { THEMES, aMaitresse } = await import("@/lib/themes");
    const essais = [
      ...THEMES.filter((t) => t.id !== "petit-poucet" && !aMaitresse(t.id)).map((t) => ({ nom: t.titre, req: { ...reqBase, mode: "theme" as const, themeId: t.id } })),
      { nom: "idée libre", req: { ...reqBase, mode: "libre" as const, prompt: "Kamil part sur la Lune avec son chien pour cueillir des étoiles." } },
    ];
    expect(essais.length).toBeGreaterThan(20);
    const fautifs: string[] = [];
    for (const e of essais) {
      monde.appels.length = 0;
      monde.histoireSuivante = histoire(`Kamil et ${e.nom}`, "Kamil", [], [{ texte: "Kamil part à l'aventure.", scene: "Kamil walks in a meadow.", presents: [] }]);
      await generateStory(e.req as never, { illustrer: false, relire: false });
      const demande = ecritures().map((a) => `${String(a.corps.system_prompt ?? "")}\n${String(a.corps.prompt)}`).join("\n");
      if (/Poucet|TRAME IMPOSÉE/.test(demande)) fautifs.push(`${e.nom} : le Poucet est dans la demande`);
      if (e.req.mode === "theme" && !demande.includes(e.nom)) fautifs.push(`${e.nom} : le titre choisi n'est pas dans la demande`);
      if (e.req.mode === "libre" && !demande.includes("cueillir des étoiles")) fautifs.push("idée libre : l'idée du parent n'est pas dans la demande");
    }
    expect(fautifs).toEqual([]);
  });
});

describe("Un grand classique reste ce conte-là", () => {
  it("la demande exige le conte fidèlement ; un titre qui l'a perdu reprend le nom du conte", async () => {
    const { findThemeById, titreDuClassique } = await import("@/lib/themes");
    const brief = findThemeById("trois-petits-cochons")!.brief;
    expect(brief).toContain("FIDÈLEMENT");
    expect(brief).toContain("jamais une autre histoire inspirée de lui");
    expect(titreDuClassique("La maison de cubes de Kamil", "Kamil", "trois-petits-cochons")).toBe("Kamil et les Trois Petits Cochons");
    expect(titreDuClassique("Kamil et les trois petits cochons courageux", "Kamil", "trois-petits-cochons")).toBe("Kamil et les trois petits cochons courageux");
    expect(titreDuClassique("Lina et la cape rouge", "Lina", "chaperon-rouge")).toBe("Lina et le Petit Chaperon rouge");
    // Hors des grands classiques, le titre de l'histoire n'est pas touché.
    expect(titreDuClassique("La fusée de Kamil", "Kamil", "espace")).toBe("La fusée de Kamil");
  });
});
