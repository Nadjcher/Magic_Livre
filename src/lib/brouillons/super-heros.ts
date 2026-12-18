import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-super-heros",
  themeId: "super-heros",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "Super-{prenom}",
  ritournelle: "« Clap, clap… ça flotte ! »",
  resume:
    "Ce matin, {prenom} noue un torchon autour de son cou… et découvre un vrai super-pouvoir : clap, clap, tout se met à flotter ! Les clés, le ballon du voisin, et même {parent}… Avec {doudou}, Super-{prenom} va aider tout le monde. Mais attention aux éternuements !",
  faits:
    "Le super-pouvoir {de_prenom} : quand {il} tape deux fois dans ses mains, les choses flottent ; quand {il} souffle, elles redescendent. Sa cape est un torchon à carreaux. Moustache est le chat de la maison, Jules le petit voisin. {prenom} a remis un nid d'oisillons sur sa branche.",
  tenueHeros:
    "a green t-shirt, red shorts, white sneakers, and a red-and-white checked tea towel tied around the neck as a cape",
  reglesImage:
    "THE CAPE: a red-and-white checked kitchen tea towel tied around the neck; NEVER a superhero logo, never a mask, never a letter or symbol on the child's clothes, never the costume of a known hero. " +
    "THE SUPERPOWER: things that float are surrounded by a few soft sparkles and hover calmly in the air; nobody ever falls hard or gets hurt. " +
    "THE SAME sunny family house on every page: a bright kitchen, a living room with a big blue sofa, a hallway with a tall wooden wardrobe, a garden with a big tree. " +
    "THE NEST: a small round nest of twigs with three fluffy baby birds. No lettering, no sound words written in the pictures. The child's cuddly toy is the ONLY plush toy.",
  cast: [
    {
      nom: "Moustache",
      visuel:
        "CAT: a fluffy grey-and-white house cat with long white whiskers and green eyes; a real cat, never a plush toy.",
    },
    {
      nom: "Jules",
      visuel:
        "HUMAN BOY: a little neighbour boy a bit younger than the hero, curly brown hair, round glasses, a yellow t-shirt and blue dungarees; never looks like the hero, never a cape.",
    },
    {
      nom: "Maman Oiseau",
      visuel:
        "BIRD: a small real blue tit with a yellow chest, a blue cap and white cheeks; a real living bird, never a plush toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny garden, {prenom} stands facing the viewer in a three-quarter front view in a proud hero pose, a red-and-white checked tea towel tied as a cape flying behind, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); around {prenom}, a ball, a garden chair and a watering can float in the air with soft sparkles; a big tree and the family house behind; calm blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce matin, {prenom} noua un torchon autour de son cou. C'était sa cape. « Je suis Super-{prenom} ! » Et {il} tapa deux fois dans ses mains : clap, clap !",
      scene:
        "A bright kitchen in the morning: {prenom}, a red-and-white checked tea towel tied around the neck as a cape, claps both hands in a proud hero pose; {doudou} sits on a kitchen chair; a cereal bowl on the table; no other characters.",
    },
    {
      texte:
        "Et la chaise se mit à flotter. Puis le bol de céréales. Puis Moustache, le chat. « Miaou ? » {prenom} ouvrit des yeux tout ronds. Un vrai super-pouvoir !",
      scene:
        "In the bright kitchen: a chair, a cereal bowl and Moustache, the fluffy grey-and-white cat, float in the air with soft sparkles, the cat looking very surprised; {prenom}, in the tea-towel cape, stares with round eyes, hands on the cheeks; {doudou} sits on the kitchen table.",
      presents: ["Moustache"],
    },
    {
      texte:
        "Pour faire redescendre, il suffisait de souffler. Fffff ! Moustache se posa sur le tapis, un peu vexé. {prenom} serra {doudou} : « On va aider tout le monde ! »",
      scene:
        "In the kitchen: Moustache, the fluffy grey-and-white cat, lands softly on the rug with a grumpy face; {prenom}, cheeks still puffed from blowing, hugs {doudou} with a determined smile, the tea-towel cape on the back.",
      presents: ["Moustache"],
    },
    {
      texte:
        "{parent} cherchait ses clés partout. Elles étaient tombées derrière l'armoire. « Clap, clap… ça flotte ! » L'armoire monta comme une plume. Les clés étaient là !",
      scene:
        "In the hallway: the tall wooden wardrobe floats a little above the floor with soft sparkles, revealing a bunch of keys on the floor behind it; {prenom} claps both hands proudly; {parent} (seen from behind, face not shown) raises both arms in surprise; {doudou} sits on the floor beside {prenom}.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Atchoum ! {prenom} éternua. Et un atchoum, ça fait comme un clap… {parent} s'envola jusqu'au plafond ! {prenom} souffla très fort. Boing ! Atterrissage sur le canapé.",
      scene:
        "In the living room: {parent} (seen from below and behind, face not shown) floats up near the ceiling with soft sparkles, arms and legs waving, laughing; {prenom} stands below, cheeks puffed, blowing hard upward; {doudou} sits on the big blue sofa.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Dehors, le ballon de Jules était coincé dans l'arbre. « Clap, clap… ça flotte ! » Le ballon sortit des branches. Fffff ! Il redescendit pile dans ses bras.",
      scene:
        "In the sunny garden under the big tree: a red ball floats gently down out of the branches with soft sparkles into the arms of Jules, a little boy with curly brown hair and round glasses, who smiles; {prenom}, in the tea-towel cape, blows softly toward the ball; no plush toy in this picture.",
      presents: ["Jules"],
    },
    {
      texte:
        "Mais sous l'arbre, un petit nid était tombé. Dedans, trois oisillons piaillaient : piou, piou, piou ! Leur maman tournait au-dessus, toute affolée.",
      scene:
        "Under the big tree in the garden: a small twig nest with three fluffy baby birds lies on the grass; Maman Oiseau, a small blue tit, flutters worriedly above it; {prenom} kneels beside the nest, concerned, {doudou} under one arm.",
      presents: ["Maman Oiseau"],
    },
    {
      texte:
        "{prenom} posa {doudou} dans l'herbe et tapa des mains, tout doucement. « Clap, clap… ça flotte ! » Le nid monta, monta… et se posa sur sa branche.",
      scene:
        "In the garden: the small twig nest with three baby birds floats gently up toward a branch of the big tree, surrounded by soft sparkles; {prenom} looks up, hands joined after a soft clap; {doudou} sits in the grass beside {prenom}; Maman Oiseau, the blue tit, flies alongside the nest.",
      presents: ["Maman Oiseau"],
    },
    {
      texte:
        "La maman oiseau chanta : tuit, tuit, merci ! Jules applaudit. Et {prenom} se sentit {fier|fière} comme un vrai super-héros.",
      scene:
        "In the sunny garden: Maman Oiseau, the blue tit, sings on the branch next to her nest; Jules, the little boy with round glasses, claps his hands; {prenom} stands in a proud hero pose, the tea-towel cape fluttering, hugging {doudou}.",
      presents: ["Maman Oiseau", "Jules"],
    },
    {
      texte:
        "Le soir, {prenom} tapa dans ses mains. Clap, clap… Rien ne flotta. Le super-pouvoir était fatigué, lui aussi. {prenom} bâilla très fort.",
      scene:
        "The living room in the evening, warm lamplight: {prenom}, still in the tea-towel cape, sits on the big blue sofa clapping sleepily, nothing floating; a big yawn; {doudou} on the sofa beside {prenom}; no other characters.",
    },
    {
      texte:
        "{parent} porta {prenom} jusqu'au lit. « Même les super-héros ont besoin d'un câlin. » {prenom} s'endormit, {doudou} contre sa joue, la cape encore sur le dos.",
      scene:
        "A cosy bedroom at night in soft lamplight: {prenom} sleeps in bed with {doudou} against the cheek, the red-and-white checked tea-towel cape still around the neck; {parent} (seen from behind, face not shown) gently pulls up the duvet.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
