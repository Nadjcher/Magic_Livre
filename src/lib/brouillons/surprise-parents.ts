import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-surprise-parents",
  themeId: "surprise-parents",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "Un bocal de soleil pour {parent}",
  ritournelle: "« Hop là, dans le bocal ! »",
  resume:
    "Ce matin, le ciel est tout gris, et {parent} soupire : « Il me faudrait un petit bout de soleil. » Alors {prenom} a une idée. Avec un vieux bocal et {doudou}, {il} part en secret attraper du soleil… Hop là, dans le bocal !",
  faits:
    "{prenom} a rempli un bocal de soleil pour {parent} : la lumière d'un pissenlit, le ronron chaud de Moustache, le chat, et la chanson du merle. Quand {parent} a ouvert le bocal, la cuisine s'est remplie de soleil. Le bocal brille encore un peu, la nuit, sur la table de nuit {de_prenom}.",
  tenueHeros: "a red-and-white striped jumper, blue dungarees, red sneakers",
  reglesImage:
    "A cosy family house with a small garden on a grey cloudy day: a soft grey sky outside, but warm and cosy inside; the kitchen with a wooden table and a window. " +
    "THE JAR: an old glass jam jar with a metal lid, always the same. Each thing caught inside becomes a little floating light: a golden spark (the dandelion), a soft orange glow (the purr), tiny blue sparkles (the blackbird's song). " +
    "Once finished, the jar has a red ribbon tied around it and a child's simple crayon drawing on the paper lid (no letters). " +
    "When the parent opens it, warm golden sunlight, sparkles and a small rainbow fill the kitchen. " +
    "Moustache is always the same plump grey-and-white cat, a real cat, never a plush toy. Faces always clearly lit.",
  cast: [
    {
      nom: "Moustache",
      visuel:
        "CAT: a plump fluffy grey-and-white house cat with long white whiskers, a pink nose and sleepy green eyes; a real cat on four legs, never a plush toy.",
    },
    {
      nom: "Merle",
      visuel:
        "BLACKBIRD: a small glossy black blackbird with a bright orange-yellow beak and a yellow ring around the eye; a real bird, small and lively.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a small garden under a soft grey sky, {prenom} stands in a three-quarter view facing the viewer with a proud secret smile, holding up an old glass jam jar tied with a red ribbon, glowing from inside with warm golden light and tiny sparkles, and {doudou} held in the other arm (the ONLY plush toy); the golden glow lights {prenom}'s face; a calm soft grey-blue sky with one ray of sun breaking through in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce matin-là, le ciel était tout gris. {parent} soupira devant la fenêtre : « Pas un rayon de soleil… Il m'en faudrait un petit bout, rien qu'un. »",
      scene:
        "A cosy kitchen on a grey cloudy morning: {parent} (seen from behind, face not shown) stands at the window looking at the grey sky, a cup in hand; {prenom} sits at the wooden kitchen table with {doudou}, watching thoughtfully; soft indoor light.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{prenom} eut une idée. {Il} prit un vieux bocal vide et chuchota à {doudou} : « Chut ! On va attraper du soleil pour {parent}. C'est une surprise ! »",
      scene:
        "In the hallway: {prenom} holds an old empty glass jam jar in one hand and whispers into the ear of {doudou}, held in the other arm, with mischievous eyes; a coat rack and the garden door behind; no other characters.",
      presents: [],
    },
    {
      texte:
        "Dans le jardin, un pissenlit brillait comme un tout petit soleil. {prenom} tendit le bocal : « Hop là, dans le bocal ! » Pfuit ! Une étincelle dorée sauta dedans.",
      scene:
        "In the small garden under a soft grey sky: {prenom} crouches by a bright yellow dandelion and holds out the open glass jar; a golden spark of light jumps from the dandelion into the jar; {doudou} held in {prenom}'s other arm; wonder on {prenom}'s face, lit by the golden spark.",
      presents: [],
    },
    {
      texte:
        "Sur le radiateur, Moustache le chat ronronnait, tout chaud. Rrron, rrron… Trop gros pour le bocal ! Alors {prenom} attrapa juste le ronron : « Hop là, dans le bocal ! »",
      scene:
        "In the living room: Moustache, a plump grey-and-white cat, sleeps curled up on a cushion on top of a white radiator, purring; {prenom} holds the glass jar close to the cat's round tummy, and a soft orange glow floats from the cat into the jar, joining the golden spark; {doudou} sits on the floor right next to {prenom}; cosy light.",
      presents: ["Moustache"],
    },
    {
      texte:
        "Sur la barrière, un merle chantait. Mais dès que {prenom} approchait… frrt ! il s'envolait. Une fois, deux fois, trois fois ! Ce merle-là était bien trop rapide.",
      scene:
        "The garden under a grey sky: the Merle, a small black blackbird with an orange beak, flutters away from the top of the small white fence; {prenom} tiptoes toward it with the glass jar, missing it once more, with a funny frustrated face; {doudou} in {prenom}'s other arm.",
      presents: ["Merle"],
    },
    {
      texte:
        "Alors {prenom} posa des miettes et ne bougea plus, comme une statue. Le merle revint et chanta : tirelou, tirelou ! « Hop là, dans le bocal ! »",
      scene:
        "The garden: {prenom} stands perfectly still like a statue, holding the open glass jar; on the fence, the Merle, the black blackbird with an orange beak, pecks a few crumbs and sings, tiny blue sparkles flowing from its beak into the jar; {doudou} sits on the grass right next to {prenom}.",
      presents: ["Merle"],
    },
    {
      texte:
        "{prenom} ferma le bocal, l'entoura d'un ruban rouge et dessina sur le couvercle [[dessin]]. Puis {il} le cacha sous son lit. Chut !",
      scene:
        "In a child's bedroom: {prenom} slides the closed glass jar, tied with a red ribbon and with a crayon drawing on the paper lid (no letters), under the bed, a finger on the lips; the jar glows softly with golden, orange and blue lights; {doudou} on the bed right next to {prenom}; no other characters.",
      presents: [],
    },
    {
      texte:
        "Le soir, {prenom} tendit le bocal à {parent}. « Surprise ! C'est pour toi. » {parent} le regarda : « Un bocal… vide ? » {prenom} pouffa : « Ouvre-le ! »",
      scene:
        "The kitchen in the evening: {prenom} holds out the glass jar tied with a red ribbon to {parent} (seen from behind, face not shown), giggling, {doudou} in the other arm; the jar looks plain and empty for now; warm lamplight.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} ouvrit le couvercle. POUF ! Une lumière dorée dansa dans la cuisine. Ça ronronnait tout chaud, ça chantait tirelou… et au plafond brilla un arc-en-ciel !",
      scene:
        "The kitchen bursts with sunshine: {parent} (seen from behind, face not shown) holds the open jar; warm golden light, floating golden, orange and blue sparkles fill the room and a small rainbow shines on the ceiling; {prenom} jumps with joy, holding {doudou}, face lit in gold.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} serra {prenom} dans ses bras, si fort que {doudou} fit pouic ! « C'est le plus beau cadeau du monde. » {prenom} sourit : « Je sais. »",
      scene:
        "In the sunny golden kitchen: {parent} (seen from behind, face not shown) kneels and hugs {prenom} tightly; {prenom}, eyes closed with happiness, holds {doudou} squeezed between them; golden sparkles and a small rainbow on the wall; warm light.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au lit, le bocal brillait encore un peu, comme une veilleuse. {parent} chuchota : « Merci pour le soleil. » Et {prenom} s'endormit, {doudou} contre sa joue.",
      scene:
        "A cosy bedroom at night: {prenom} falls asleep in bed with {doudou} against the cheek; on the bedside table, the glass jar with the red ribbon glows softly like a little night light; {parent}'s hand (only the hand) tucks in the duvet; calm and warm.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    dessin: {
      consigne:
        "Quelques mots : le dessin que l'enfant fait pour son proche sur le couvercle du bocal, simple, tendre et un peu drôle, lié à ce que l'enfant aime. Commence par « un grand ».",
      defaut: "un grand soleil avec des moustaches de chat",
      motsMax: 10,
    },
  },
};
