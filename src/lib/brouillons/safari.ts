import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-safari",
  themeId: "safari",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "{prenom} et le bébé éléphant",
  ritournelle: "« Trompe en l'air, et… POUET ! »",
  resume:
    "Ce soir, {parent} fabrique des jumelles en carton. {prenom} regarde dedans… et le tapis du salon devient la savane ! Dans l'herbe haute, un bébé éléphant a perdu sa maman, et sa trompe ne fait qu'un tout petit pouic. Avec {doudou}, {prenom} va lui apprendre à crier très fort.",
  faits:
    "Les jumelles en carton {de_prenom} mènent à la savane. {prenom} a appris à Tipou, le bébé éléphant, à barrir : « Trompe en l'air, et… POUET ! ». Une girafe a montré le grand point d'eau. Tipou a arrosé {prenom} pour dire merci.",
  tenueHeros: "soft sky-blue pyjamas with small white stars, felt slippers",
  reglesImage:
    "THE BINOCULARS: homemade binoculars made of two plain brown cardboard tubes taped together with blue tape, on a string around the child's neck; no letters, no logo. " +
    "THE LIVING ROOM: a cosy living room with a round orange rug and a green sofa, warm lamplight. " +
    "THE SAVANNA: tall golden grass, flat-topped acacia trees like umbrellas, a big round sun, a big blue water hole with smooth rocks; bright warm daylight. " +
    "Every animal is a real living animal, never a plush toy; the child's cuddly toy is the ONLY plush toy. Elephants have NO tusks. " +
    "Nothing scary: no lions, no predators, no hunters, no cars or jeeps, no other people in the savanna. No letters or numbers anywhere.",
  cast: [
    {
      nom: "Tipou",
      visuel:
        "ELEPHANT CALF: a real living baby elephant about twice the hero's height, soft grey skin, big floppy ears with pink insides, a short wiggly trunk, a little tuft of hair on top of his head, no tusks; cheerful and clumsy.",
    },
    {
      nom: "Maman Éléphant",
      visuel:
        "ELEPHANT: a big gentle grey mother elephant, kind eyes, large rounded ears, a long trunk, no tusks; calm and loving.",
    },
    {
      nom: "Girafe",
      visuel:
        "GIRAFFE: a tall friendly real giraffe with orange-brown patches, long eyelashes and two small round horns; kind and helpful.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands in tall golden savanna grass facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), homemade cardboard binoculars hanging on a string around the neck; beside {prenom}, Tipou, a baby elephant about twice the hero's height with big floppy ears and no tusks, raises his trunk joyfully; flat-topped acacia trees and a big round sun on the horizon; calm clear sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir, {parent} fabriqua des jumelles avec deux rouleaux en carton. {prenom} regarda dedans, {doudou} sous le bras. Le tapis devint tout jaune… et l'herbe se mit à pousser !",
      scene:
        "A cosy living room in the evening in warm lamplight: {prenom} sits on a round orange rug, {doudou} tucked under one arm, looking through homemade binoculars (two plain brown cardboard tubes taped together); {parent} (seen from behind, face not shown) kneels beside; magic: the rug turns golden and tall blades of grass sprout from it; no letters anywhere.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Ouh là ! De l'herbe haute, un grand soleil, des arbres plats comme des parapluies… C'était la savane ! Et dans l'herbe, quelqu'un pleurait tout bas : « Pouic… pouic… »",
      scene:
        "The savanna in bright warm daylight: {prenom} stands in tall golden grass up to the waist, {doudou} held in one arm, the cardboard binoculars hanging around the neck, looking around in wonder; flat-topped acacia trees like umbrellas, a big round sun; a patch of grass moves nearby where a little sound comes from; no other characters visible.",
      presents: [],
    },
    {
      texte:
        "C'était un bébé éléphant, grand comme une armoire. « Je m'appelle Tipou. J'ai perdu ma maman. » Une grosse larme roula le long de sa trompe. Plic !",
      scene:
        "In the tall golden grass: Tipou, a baby elephant about twice the hero's height, sits on his bottom crying, one big tear rolling down his trunk; {prenom} stands in front of him looking up kindly, {doudou} in the arms; acacia trees behind; sunny day.",
      presents: ["Tipou"],
    },
    {
      texte:
        "« Appelle ta maman ! » dit {prenom}. Tipou leva sa trompe et souffla de toutes ses forces : « Pouic ! » Rien qu'un tout petit pouic de rien du tout. Personne ne répondit.",
      scene:
        "In the savanna: Tipou, the baby elephant, raises his trunk and blows with puffed cheeks, but only a tiny wisp of air comes out, and he looks cross-eyed at the tip of his trunk; {prenom} leans forward hopefully, {doudou} in one arm; wide empty golden savanna; sunny.",
      presents: ["Tipou"],
    },
    {
      texte:
        "Alors {prenom} posa {doudou} dans l'herbe. {Il} leva le bras comme une trompe, gonfla ses joues et cria : « Trompe en l'air, et… POUET ! » Tipou éclata de rire.",
      scene:
        "In the savanna: {prenom} stands with one arm raised high like an elephant's trunk, cheeks puffed, shouting joyfully; {doudou} sits in the grass right next to {prenom}; Tipou, the baby elephant, has fallen on his bottom laughing; sunny.",
      presents: ["Tipou"],
    },
    {
      texte:
        "Tipou essaya à son tour : « Trompe en l'air, et… POUET ! » Ça, c'était un vrai pouet ! Tout là-haut, une girafe se pencha. « Ta maman ? Elle est au grand point d'eau ! »",
      scene:
        "In the savanna: Tipou, the baby elephant, trumpets proudly with his trunk up; {prenom} cheers beside him, {doudou} in one arm; a tall friendly giraffe, Girafe, leans her long neck down over an acacia tree and turns her head toward the horizon; sunny.",
      presents: ["Tipou", "Girafe"],
    },
    {
      texte:
        "{prenom} grimpa sur le dos de Tipou, {doudou} dans les bras. Pouf, pouf, pouf ! Au grand point d'eau, il y avait beaucoup d'éléphants. Mais laquelle était sa maman ?",
      scene:
        "{prenom} rides on the back of Tipou, the baby elephant, holding {doudou} in both arms, arriving at a big blue water hole; in the background several big grey elephants drink and splash, all looking alike; golden afternoon light.",
      presents: ["Tipou"],
    },
    {
      texte:
        "{prenom} et Tipou crièrent ensemble : « Trompe en l'air, et… POUET ! » Une grosse trompe répondit : « POUUUET ! » Et Maman Éléphant arriva, splatch, splatch, dans la boue.",
      scene:
        "At the water hole: {prenom}, standing next to Tipou, the baby elephant, raises one arm like a trunk and shouts together with him; {doudou} sits on a smooth rock right next to {prenom}; Maman Éléphant, a big gentle grey elephant, runs happily toward them through the shallow mud, splashing; sunny.",
      presents: ["Tipou", "Maman Éléphant"],
    },
    {
      texte:
        "Maman Éléphant serra Tipou très fort avec sa trompe. Tipou, tout content, aspira de l'eau… et PSCHIIT ! Une douche pour {prenom} ! {doudou} regardait, bien à l'abri sur un rocher.",
      scene:
        "At the sunny water hole: Maman Éléphant hugs Tipou with her trunk; Tipou sprays a sparkling fountain of water over {prenom}, who laughs with arms wide open, splashed; {doudou} sits safe and dry on a smooth rock right next to {prenom}; a small rainbow in the spray.",
      presents: ["Tipou", "Maman Éléphant"],
    },
    {
      texte:
        "Il était temps de rentrer. {prenom} fit un bisou sur la trompe de Tipou, regarda dans ses jumelles à l'envers… et hop ! Retour sur le tapis du salon, {tout mouillé|toute mouillée} !",
      scene:
        "Back in the cosy living room in warm lamplight: {prenom} sits on the round orange rug with damp hair and drops of water on the pyjamas, laughing, holding {doudou} in one arm and the cardboard binoculars in the other hand; a few blades of golden grass on the rug; no other characters.",
      presents: [],
    },
    {
      texte:
        "Au lit, {prenom} serra {doudou} et chuchota : « Bonne nuit, Tipou. » Et très loin, au fond de la savane, un tout petit « pouet » lui répondit.",
      scene:
        "A cosy bedroom at night in warm lamplight: {prenom} lies in bed hugging {doudou}, eyes closing with a smile; the cardboard binoculars on the bedside table; through the window, a big moon above a faraway dreamy silhouette of acacia trees and a little elephant; no other characters.",
      presents: [],
    },
  ],
  passages: {},
};
