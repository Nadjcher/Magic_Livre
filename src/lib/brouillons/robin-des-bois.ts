import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-robin-des-bois",
  themeId: "robin-des-bois",
  episode: 17,
  objet: "une flèche à plumes vertes",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et Robin des bois",
  ritournelle: "« Dans la forêt de Sherwood, on partage tout ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, le pont de bois a disparu : Robin des bois et Petit Jean ne se rencontreront jamais, et la bande des joyeux compagnons n'existera pas ! Avec son crayon blanc et {doudou}, {prenom} entre dans la forêt de Sherwood, devient {le plus jeune archer|la plus jeune archère} de la bande… et apprend même à partager au shérif grognon.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Le tronc qui sert de pont au-dessus du ruisseau a été dessiné par {prenom} : c'est là que Robin et Petit Jean sont devenus amis. {prenom} est {le plus jeune archer|la plus jeune archère} des joyeux compagnons. Le shérif a goûté au pain que {prenom} lui a tendu, puis il a ouvert son grenier à tout le village. Robin a donné à {prenom} une flèche à plumes vertes, au bout tout rond.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " All the characters are HUMANS, never animals dressed as people (no fox, no bear, no lion, no wolf, no rooster). " +
    "SHERWOOD FOREST: huge old oaks, ferns, mossy paths and a clear stream; the band's camp under one giant oak. " +
    "THE LOG BRIDGE drawn by the child: one big round tree trunk lying across the stream. " +
    "ARROWS are only ever shot at round straw targets, never toward people or animals. The child's bow is a small wooden bow. The golden arrow: a shining gold arrow. " +
    "No swords, no fighting, no guards with weapons; the long staffs are only used to push and keep balance, and everyone laughs. Nobody is ever hurt.",
  cast: [
    {
      nom: "Robin",
      visuel:
        "HUMAN YOUNG MAN: a cheerful young archer with short brown hair and a short brown beard, a forest-green hood and tunic, a brown leather belt and boots, a wooden longbow and a quiver of green-feathered arrows; kind and lively; never a pointed cap with a feather, never a fox or any animal.",
    },
    {
      nom: "Petit Jean",
      visuel:
        "HUMAN MAN: a very tall, broad, gentle giant of a man, a head and a half taller than Robin, a bushy blond beard, a brown tunic with a rope belt, a long wooden walking staff; jolly and kind; never a bear or any animal.",
    },
    {
      nom: "Shérif",
      visuel:
        "HUMAN MAN: the Sheriff of Nottingham, a thin grumpy middle-aged man with a long nose, a small pointed black beard, a dark red velvet coat, a black hat and a heavy golden chain on his chest; grumpy but never scary, never a sword, never a wolf or any animal.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view in a sunny clearing of Sherwood Forest under a giant old oak, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} stands Robin, a cheerful young archer in a forest-green hood and tunic with a longbow over his shoulder, one hand resting proudly on {prenom}'s shoulder; a round straw target with a green-feathered arrow in its centre behind them; a calm canopy of light green leaves with soft sky light in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. « C'est l'histoire de Robin des bois, le meilleur archer du royaume », {dit_parent}. Il vivait dans la forêt de Sherwood et partageait tout avec ceux qui n'avaient rien. {prenom} se blottit contre {son_doudou} {doudou}. Le crayon blanc attendait sur la table de nuit.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a big old oak tree in a forest with a green-feathered arrow stuck in its trunk (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Sur la page, Robin était au bord d'un ruisseau. De l'autre côté se tenait un géant, grand comme une porte. Mais le pont de bois avait disparu ! « S'ils ne se rencontrent pas, ils ne seront jamais amis », chuchota {prenom}. Sans amis, pas de joyeux compagnons… Et le bord de la page pâlissait, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a young man in a green hood stands on one bank of a forest stream and a very tall man with a blond beard stands on the other bank, with NO bridge between them; the edges of the page are pale and faded; {prenom}'s small hand points at the empty gap over the water; no plush toy in this picture; warm lamplight; no letters on the page.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha l'eau du ruisseau. Hop ! {prenom} glissa dans la forêt de Sherwood, {doudou} sous le bras. Ça sentait la mousse, les fougères et les champignons. Un homme en vert lui sourit : « Je suis Robin. Et toi, qui es-tu ? »",
      scene:
        "Inside the storybook, in a sunny Sherwood Forest of huge old oaks and ferns: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly on the mossy bank of a clear stream, eyes wide with wonder; Robin, a cheerful young archer in a forest-green hood and tunic with a longbow, bends down to greet {prenom} with a big smile; dappled sunlight.",
      presents: ["Robin"],
    },
    {
      texte:
        "{prenom} se pencha au bord de l'eau et dessina un grand tronc d'arbre, d'une rive à l'autre. [[tronc]] Le trait frémit, se gonfla… et le tronc devint vrai ! Robin sauta dessus. Le géant aussi. Et ils se retrouvèrent nez à nez, au beau milieu. « Pousse-toi ! — Non, toi, pousse-toi ! »",
      scene:
        "At the forest stream: a big round tree trunk, just drawn with a shaky white line and glowing golden as it becomes real, lies across the water from bank to bank; in the middle of the trunk, Robin, the young archer in a green hood, and Petit Jean, a very tall man with a bushy blond beard and a long wooden staff, stand nose to nose, arms crossed, pretending to be cross; {prenom} kneels on the bank, white pencil in hand, {doudou} beside.",
      presents: ["Robin", "Petit Jean"],
    },
    {
      texte:
        "Ils se poussèrent avec de longs bâtons. Le tronc roula, roula… PLOUF ! Robin tomba dans l'eau. Le géant riait si fort qu'il tomba aussi. PLOUF ! Sur la rive, {prenom} riait aux larmes. « Comment tu t'appelles, le géant ? — Petit Jean ! » Et tout le monde rit encore plus fort.",
      scene:
        "In the shallow clear stream: Robin, the young archer in a green hood, and Petit Jean, the very tall man with a bushy blond beard, sit in the water up to their waists, soaked and laughing, their long staffs floating beside them; on the mossy bank, {prenom} laughs with tears of joy, hugging {doudou}; splashes of water sparkle in the sun.",
      presents: ["Robin", "Petit Jean"],
    },
    {
      texte:
        "Robin tendit la main à Petit Jean, puis à {prenom}. « Bienvenue chez les joyeux compagnons ! » Sous le grand chêne, il donna à {prenom} un petit arc et lui apprit à viser une cible de paille. Respire… vise… ZIP ! « Bravo ! » Et tous crièrent : « Dans la forêt de Sherwood, on partage tout ! »",
      scene:
        "Under a giant old oak in Sherwood Forest: {prenom} draws a small wooden bow, aiming at a round straw target; the little arrow has just hit the target; Robin, the young archer in a green hood, kneels beside {prenom}, guiding the elbow and cheering; no plush toy in {prenom}'s hands: {doudou} sits on a big oak root nearby; dappled sunlight.",
      presents: ["Robin"],
    },
    {
      texte:
        "Un jour, le shérif de Nottingham annonça un grand concours de tir à l'arc. Le prix : une flèche en or ! « C'est un piège pour attraper Robin », grogna Petit Jean. Mais Robin mit un vieux chapeau de paille… et {prenom} aussi. Personne ne les reconnut.",
      scene:
        "A sunny meadow outside a small stone town, with round straw targets and colourful flags: Robin, disguised in a huge floppy old straw hat and a patched brown cloak over his green tunic, winks at {prenom}; {prenom}, also wearing a huge straw hat that falls over the eyes, giggles, {doudou} under one arm; Petit Jean, the very tall man with a blond beard, hides behind a tree, arms crossed, grumbling.",
      presents: ["Robin", "Petit Jean"],
    },
    {
      texte:
        "La flèche {de_prenom} se planta au bord de la cible, et les gens applaudirent. Puis Robin tira… En plein milieu ! Le shérif, tout grognon, lui remit la flèche en or. Mais le vieux chapeau de paille tomba. « Robin des bois ! » cria le shérif. Vite, tout le monde se sauva en courant vers la forêt.",
      scene:
        "At the archery meadow: the Shérif, a thin grumpy man with a pointed black beard, a dark red velvet coat and a golden chain, hands a shining golden arrow to Robin with a sour face; at that very moment Robin's floppy straw hat falls off, showing his green hood, and the Shérif's eyes go wide; {prenom}, beside Robin, holds {doudou} and claps a hand over the mouth; a straw target with arrows in the background.",
      presents: ["Shérif", "Robin"],
    },
    {
      texte:
        "Au village, les enfants avaient faim. Robin échangea la flèche en or contre des miches de pain pour tout le monde. Le shérif arriva, tout essoufflé… et son ventre gargouilla : GROOOUU ! Alors {prenom} lui tendit une miche. « Dans la forêt de Sherwood, on partage tout ! »",
      scene:
        "In a small village square with thatched cottages: the Shérif, a thin grumpy man with a pointed black beard and a dark red velvet coat, out of breath, holds his rumbling tummy with surprise; {prenom} holds out a round golden loaf of bread to him with a big smile, {doudou} tucked under the other arm; Robin, the young archer in a green hood, watches with a basket of loaves on his arm.",
      presents: ["Shérif", "Robin"],
    },
    {
      texte:
        "Le shérif mordit dans le pain. Il mâcha, renifla… et sourit pour la première fois. « Personne ne m'avait jamais rien donné. » Alors il ouvrit son grand grenier pour tout le village : du blé, des pommes, du miel ! Et ce jour-là, même le shérif cria : « Dans la forêt de Sherwood, on partage tout ! »",
      scene:
        "In front of a big wooden barn whose doors are wide open, full of sacks of wheat, baskets of red apples and pots of honey: the Shérif, the thin man with a pointed black beard and a dark red velvet coat, smiles for the first time, a piece of bread in one hand, waving the village in with the other; {prenom} jumps for joy beside him, hugging {doudou}; warm afternoon light.",
      presents: ["Shérif"],
    },
    {
      texte:
        "Le soir, sous le grand chêne, il y eut une grande fête. Petit Jean joua de la flûte, et tout le monde dansa. Puis Robin donna à {prenom} une petite flèche à plumes vertes, au bout tout rond. « Pour {le plus jeune archer|la plus jeune archère} de Sherwood. »",
      scene:
        "Evening under a giant old oak in Sherwood Forest, lit by warm lanterns hanging from the branches: Robin, the young archer in a green hood, kneels and gives {prenom} a small arrow with green feathers and a round blunt tip; {prenom} takes it with one hand, {doudou} under the other arm; behind them Petit Jean, the very tall man with a blond beard, plays a wooden flute; a cosy festive glow.",
      presents: ["Robin", "Petit Jean"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, une petite flèche à plumes vertes sur la couette. {parent} revint et regarda la page : le shérif partageait son pain avec Robin. « Ça alors, je ne me souvenais pas de ça ! » {dit_parent}. À la page suivante, il n'y avait encore rien : une page toute blanche, qui attendait la prochaine histoire.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a small arrow with green feathers and a round blunt tip on the duvet; {parent}'s hand rests on the open old storybook, whose page shows a man in a red coat sharing bread with an archer in green, and the next page is completely blank and white, softly glowing, waiting (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    tronc: {
      consigne:
        "Une seule phrase : sur le tronc dessiné, un petit détail (des fleurs, une forme, une couleur) rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Sur l'écorce ».",
      defaut: "Sur l'écorce poussaient de petites fleurs jaunes, toutes rondes.",
      motsMax: 16,
    },
  },
};
