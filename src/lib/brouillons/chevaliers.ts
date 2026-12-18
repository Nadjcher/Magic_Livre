import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-chevaliers",
  themeId: "chevaliers",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le dragon qui pleurait",
  ritournelle: "« Un pas, deux pas, même pas peur ! »",
  resume:
    "Ce soir, {prenom} se glisse dans le château de carton… et arrive dans un vrai château ! Tout le village se cache : le dragon crie toute la nuit. Avec {doudou}, {prenom} ose aller le voir. Un pas, deux pas, même pas peur !",
  faits:
    "Le château de carton {de_prenom} mène à un vrai château. Braise, le jeune dragon, criait parce que le vent avait emporté sa couverture ; {prenom} l'a fait redescendre du haut de la tour. Le garde Barnabé n'a plus peur du dragon, qui ronronne comme un chat.",
  tenueHeros: "soft blue pyjamas with little white stars, felt slippers",
  reglesImage:
    "THE CARDBOARD CASTLE: a big brown cardboard box with a cut-out door flap, a tower made from a paper towel roll and a little paper flag (no letters). " +
    "THE REAL CASTLE: a fairy-tale castle of pale stones with round towers and blue pointed roofs, a cobbled courtyard, little village houses with wooden shutters; the tallest round tower has a golden weathervane at the top. " +
    "THE BLANKET: Braise's big patchwork blanket in faded squares of blue, yellow and pink; it is a blanket, never a plush toy. " +
    "NO weapons anywhere (no swords, no spears, no shields), no fighting, no fire: Braise's breath is only a warm shimmering breeze. " +
    "Evening and night scenes in luminous blue, faces clearly lit, nothing scary.",
  cast: [
    {
      nom: "Braise",
      visuel:
        "DRAGON: a young round green dragon the size of a small cart, soft pale-green belly, little crumpled wings too small to fly, two small rounded horns, big gentle eyes; sweet and a little clumsy, never scary, never shows teeth or claws, never breathes fire.",
    },
    {
      nom: "Barnabé",
      visuel:
        "HUMAN MAN: a skinny shy castle guard in shiny armour much too big for him, the helmet sliding over his eyes, a long ginger moustache; never a sword, a spear or any weapon.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a cobbled castle courtyard at dusk, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in both arms against the chest (the ONLY plush toy in the picture), with a brave little smile; beside {prenom} sits Braise, a young round green dragon with little crumpled wings, wrapped in a patchwork blanket, smiling shyly; a fairy-tale castle with blue-roofed round towers behind them; calm luminous blue evening sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {prenom} et {parent} avaient construit un château dans un grand carton. Il avait une tour, une porte qui s'ouvrait et un drapeau. [[drapeau]] Avant d'aller au lit, {prenom} se glissa à quatre pattes par la petite porte, {doudou} sous le bras…",
      scene:
        "A cosy living room in the evening, warm lamplight: a big cardboard box castle with a cut-out door flap, a paper-towel-roll tower and a little paper flag; {prenom} crawls through the door flap on hands and knees with {doudou} under one arm; {parent} (seen from behind, face not shown) kneels beside the box, sticking tape on the tower.",
      presents: ["{parent}"],
    },
    {
      texte:
        "… et se retrouva dans la cour d'un vrai château ! Les pavés sentaient la pluie, les drapeaux claquaient au vent. Mais dans le village, pas un bruit : tous les volets étaient fermés. Soudain : « OUAAAAH ! » Un grand cri fit trembler les fenêtres.",
      scene:
        "A real fairy-tale castle courtyard at dusk in luminous blue light: cobblestones, pale stone walls, round towers with blue pointed roofs, little houses with closed wooden shutters; {prenom} stands in the middle, amazed, holding {doudou}, turning toward a loud sound; no other characters.",
    },
    {
      texte:
        "Derrière un tonneau, le garde Barnabé tremblait dans son armure trop grande. Cling, cling, cling. « C'est le dragon, chuchota-t-il. Il crie toute la nuit. Personne n'ose aller voir. » {prenom} écouta bien. Ce cri-là ne faisait pas peur. Il ressemblait plutôt à un gros chagrin.",
      scene:
        "In the castle courtyard at dusk: Barnabé, a skinny guard in shiny armour much too big for him, crouches behind a wooden barrel, trembling, his helmet sliding over his eyes; {prenom} stands beside him, one hand cupped behind an ear, listening carefully, {doudou} under the other arm.",
      presents: ["Barnabé"],
    },
    {
      texte:
        "{prenom} prit une grande inspiration. « Un pas, deux pas, même pas peur ! » Et {il} traversa la cour jusqu'au pied de la grande tour. Là, assis dans l'herbe, un dragon vert pleurait. Ses larmes étaient si chaudes qu'elles faisaient pschhh en touchant le sol.",
      scene:
        "At the foot of a tall round tower, on a patch of grass: Braise, a young round green dragon, sits crying big tears that turn into little puffs of steam on the ground; {prenom} walks bravely toward him, holding {doudou}; luminous blue evening light; nothing scary.",
      presents: ["Braise"],
    },
    {
      texte:
        "« Pourquoi tu pleures ? » demanda {prenom}. Le dragon renifla. « Je m'appelle Braise. Le vent a emporté ma couverture tout en haut de la tour. Sans elle, je ne peux pas dormir. Et je ne sais pas encore voler… » Il montra ses petites ailes, toutes froissées.",
      scene:
        "Braise, the young round green dragon, sniffles and shows his little crumpled wings, pointing up with one paw to the top of the tower, where a patchwork blanket flutters, caught on the golden weathervane; {prenom}, holding {doudou}, looks up at the blanket.",
      presents: ["Braise"],
    },
    {
      texte:
        "{prenom} serra {doudou}. Ça, {il} le comprenait très bien. « Je vais la chercher ! » L'escalier de la tour tournait, tournait, tournait… « Un pas, deux pas, même pas peur ! » Marche après marche, {prenom} monta jusqu'en haut.",
      scene:
        "Inside the tower: a spiral stone staircase lit by small round windows with blue evening light; {prenom} climbs the steps with a determined face, {doudou} under one arm; no other characters.",
    },
    {
      texte:
        "Tout en haut, la couverture était accrochée à la girouette, beaucoup trop loin. {prenom} se pencha à la fenêtre : « Braise ! Souffle, mais tout doucement ! » En bas, le dragon gonfla ses joues. Fffffff… Un souffle tiède monta, et la couverture s'envola comme un cerf-volant.",
      scene:
        "At the top of the tower: {prenom} leans out of a small tower window, calling down with both hands around the mouth; no plush toy in this picture; far below in the courtyard, Braise, the young green dragon, puffs out his cheeks and blows a warm shimmering breeze (no fire); the patchwork blanket lifts off the golden weathervane like a kite.",
      presents: ["Braise"],
    },
    {
      texte:
        "La couverture tournoya, tournoya… et retomba pile dans les bras de Braise. Il la serra contre son museau et ronronna comme un énorme chat. Rrrrrr. Alors, dans le village, les volets s'ouvrirent un à un.",
      scene:
        "In the courtyard at night in luminous blue light: Braise, the young green dragon, hugs his patchwork blanket against his snout, eyes closed, blissful; {prenom}, back down, stands beside him holding {doudou} with a big smile; behind them, village shutters open one by one with warm light in the windows.",
      presents: ["Braise"],
    },
    {
      texte:
        "Barnabé s'approcha, cling, cling. « Il… il ronronne ? » Il toucha le dragon du bout du doigt. « Il est tout chaud, comme une bouillotte ! » Tout le village vint le caresser. Et les enfants chantaient avec {prenom} : « Un pas, deux pas, même pas peur ! »",
      scene:
        "In the moonlit courtyard: Barnabé, the skinny guard in too-big armour, his helmet pushed up, touches the snout of Braise, the young green dragon wrapped in his patchwork blanket, with one careful finger, amazed; {prenom} laughs beside them, holding {doudou}.",
      presents: ["Barnabé", "Braise"],
    },
    {
      texte:
        "Braise bâilla, enroulé dans sa couverture. {prenom} lui fit un bisou sur le bout du nez. « Bonne nuit, Braise. » Puis {il} repassa par la petite porte du château…",
      scene:
        "The quiet courtyard under the moon: Braise, the young green dragon, lies curled up asleep in his patchwork blanket; {prenom} stands on tiptoe and gives a kiss on the tip of his snout, {doudou} under one arm; soft luminous night blue.",
      presents: ["Braise"],
    },
    {
      texte:
        "… et se retrouva dans le salon. {parent} porta {prenom} jusqu'à son lit. « Bonne nuit, {mon petit chevalier|ma petite chevalière}. » {prenom} serra {doudou} contre sa joue. Et tout au fond du château de carton, on entendait un tout petit : rrrrrr.",
      scene:
        "A cosy bedroom at night in soft lamplight: {prenom} lies in bed, eyes closing, hugging {doudou} against the cheek; {parent} (seen from behind, face not shown) pulls up the duvet; through the open door, the cardboard castle in the living room.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    drapeau: {
      consigne:
        "Une seule phrase : ce que l'enfant a dessiné sur le drapeau du château en carton, tiré de ce qu'il aime (un animal, son doudou, une couleur préférée). Commence par « Sur le drapeau ».",
      defaut: "Sur le drapeau, il y avait un gros cœur rouge.",
      motsMax: 14,
    },
  },
};
