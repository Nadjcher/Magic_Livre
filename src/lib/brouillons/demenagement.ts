import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-demenagement",
  themeId: "demenagement",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 6,
  titre: "Les secrets de la nouvelle maison",
  ritournelle: "« Toc, toc, maison, tu as un secret ? »",
  resume:
    "Aujourd'hui, {prenom} déménage. La nouvelle maison est grande, vide, et elle sent la peinture… Mais quand {prenom} toque à ses portes, la maison répond, crrric ! Une cabane, un escalier qui chante, une fenêtre toute ronde : chaque porte cache un secret.",
  faits:
    "La nouvelle maison {de_prenom} répond « crrric » quand on toque. Elle a une cabane sous l'escalier, des marches qui chantent do, ré, mi, et une fenêtre ronde qui donne sur une balançoire. Lou, la voisine, est devenue l'amie {de_prenom}.",
  tenueHeros: "a cosy orange hoodie with a small green leaf, blue dungarees, red sneakers",
  remplacants: { Lou: "Nina" },
  reglesImage:
    "THE NEW HOUSE (pages 2 to 10): a bright old family house with white walls, honey-coloured wooden floors, a wooden staircase with a little cupboard door underneath, a round window at the top of the stairs, a garden with a big tree, a rope swing and a green hedge. " +
    "Cardboard moving boxes are plain brown, never any writing, letters or logos on them. " +
    "The house is alive only by its sounds and little magic sparkles: it NEVER has a face, eyes or a mouth; doors open gently by themselves with a soft golden glow. " +
    "Bright and warm daylight, nothing scary. The only characters are the child, the child's cuddly toy, the parent (from behind) and Lou; nobody else.",
  cast: [
    {
      nom: "Lou",
      visuel:
        "HUMAN GIRL: a little girl about the hero's age and height, curly brown hair in two puffy bunches tied with yellow ribbons, a yellow raincoat over a striped red and white top, green rubber boots; cheerful; never looks like the hero.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on the doorstep of a bright old family house, the front door open behind with a soft golden glow coming out of it, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and knocking on the door frame with the other hand, with a curious mischievous smile; a few plain brown cardboard boxes on the steps (no writing); a big tree with a rope swing in the garden; calm blue sky in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Les cartons étaient partout. La vieille chambre était toute vide. {prenom} fit un bisou au mur, juste là où {il} avait dessiné une fleur. « Au revoir, ma chambre. »",
      scene:
        "An empty child's bedroom with plain brown cardboard boxes (no writing): {prenom}, holding {doudou} in one arm, gives a little goodbye kiss to the wall next to a small crayon flower drawn near the floor; soft melancholy but warm afternoon light; no other characters.",
    },
    {
      texte:
        "La nouvelle maison était grande et vide. Elle sentait la peinture. « Je l'aime pas », grogna {prenom} en serrant {doudou}.",
      scene:
        "The empty entrance of the new house with white walls, honey-coloured wooden floors and plain brown cardboard boxes: {prenom} stands with a sulky frown, arms crossed over {doudou} held tight against the chest; {parent} (seen from behind, face not shown) carries a box in the background; bright daylight.",
    },
    {
      texte:
        "Crrric ! fit le plancher. Comme un bonjour. {prenom} leva les yeux, s'approcha d'une petite porte et toqua : « Toc, toc, maison, tu as un secret ? »",
      scene:
        "In the new house, under the wooden staircase: {prenom}, {doudou} tucked under one arm, knocks with a curious face on a little cupboard door; a few tiny golden sparkles rise from the wooden floorboards; no face on the house; bright daylight; no other characters.",
    },
    {
      texte:
        "La porte s'ouvrit toute seule. Derrière, une cachette sous l'escalier, juste à sa taille ! {prenom} y installa {doudou}, un coussin et une lampe.",
      scene:
        "The little cupboard door under the staircase has opened by itself with a soft golden glow: inside, a cosy tiny hideout; {prenom} crawls in and places {doudou} on a cushion next to a small lit lamp, delighted; no other characters.",
    },
    {
      texte:
        "Dans l'escalier, chaque marche chantait : do, ré, mi ! {prenom} monta, descendit, remonta. Do, ré, mi, fa, sol ! « La maison sait chanter ! »",
      scene:
        "The wooden staircase of the new house: {prenom} hops up the steps laughing; a tiny golden musical sparkle rises from each step {prenom} touches; no plush toy in this picture; bright daylight; no other characters.",
    },
    {
      texte:
        "Tout en haut, il y avait un volet tout rond. « Toc, toc, maison, tu as un secret ? » Crrric ! Il s'ouvrit sur le jardin, un grand arbre et une balançoire.",
      scene:
        "At the top of the stairs: {prenom}, {doudou} under one arm, looks through a round window whose little wooden shutter has just opened with a soft golden glow; outside, a sunny garden with a big tree, a rope swing and a green hedge; wonder; no other characters.",
    },
    {
      texte:
        "Dans le jardin, boing ! Un ballon rouge passa par-dessus la haie. « C'est mon ballon ! » cria une petite voix. Derrière la haie, on ne voyait rien.",
      scene:
        "The sunny garden of the new house: a red ball bounces on the grass after flying over a thick green hedge; {prenom} picks it up, curious, {doudou} sitting in the grass nearby; a big tree with a rope swing; nobody else visible.",
    },
    {
      texte:
        "{prenom} trouva un trou dans la haie et tendit le ballon. De l'autre côté, une fille aux couettes riait : Lou ! « Tu habites là ? Moi aussi, juste à côté ! »",
      scene:
        "At the green hedge in the sunny garden: {prenom} kneels and passes a red ball through a small hole in the hedge; on the other side, Lou, a little HUMAN GIRL with curly brown hair in two puffy bunches with yellow ribbons and a yellow raincoat, laughs as she takes it; {doudou} sits in the grass beside {prenom}; bright daylight.",
      presents: ["Lou"],
    },
    {
      texte:
        "« Viens, dit {prenom}. Je te montre les secrets de ma maison ! » Ils jouèrent dans la cachette, puis sur les marches : do, ré, mi ! Et sur la balançoire.",
      scene:
        "The sunny garden of the new house: {prenom} pushes Lou, a little HUMAN GIRL with curly brown bunches, yellow ribbons and a yellow raincoat, on the rope swing hanging from the big tree; both laugh; {doudou} sits on the grass watching; warm golden afternoon light.",
      presents: ["Lou"],
    },
    {
      texte:
        "Le soir, {prenom} toqua au mur de sa chambre : « Toc, toc, maison, tu as un secret ? » Crrric… « Bonne nuit », chuchota la maison. Ici, c'était chez {lui|elle}.",
      scene:
        "The new bedroom at night in warm lamplight, toys already on a shelf and one plain brown box left open: {prenom}, in bed under the duvet pulled up to the chin (no clothes visible), knocks gently on the wall with one hand, smiling sleepily, {doudou} against the cheek; a few tiny golden sparkles twinkle on the wall; cosy and safe; no other characters.",
    },
  ],
  passages: {},
};
