import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-haricot-magique",
  themeId: "haricot-magique",
  episode: 7,
  objet: "un haricot magique",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le haricot magique",
  ritournelle: "« Pousse, pousse, petit haricot, jusqu'au ciel tout là-haut ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, la tige du haricot magique s'arrête en plein ciel, bien avant les nuages ! Jack ne pourra jamais atteindre le château du géant. Avec son crayon blanc et {doudou}, {prenom} entre dans le conte, dessine les feuilles qui manquent… et découvre que le géant a un très gros souci : le hoquet !",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Le haut de la tige, des feuilles en escalier un peu tordues, a été dessiné par {prenom}. Le géant avait le hoquet depuis cent ans : {prenom} le lui a fait passer en comptant jusqu'à dix. Le géant a offert un œuf d'or à Jack pour sa maman, et un haricot magique à {prenom}.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  remplacants: { Jack: "Jacquot" },
  reglesImage:
    REGLES_SERIE +
    " THE BEANSTALK: one giant twisting green beanstalk with huge heart-shaped leaves; the LEAVES DRAWN by the child are lumpy and a little crooked, set one above the other like the steps of a staircase, glowing slightly golden once real. " +
    "THE GIANT: always the same enormous gentle giant, about ten times the child's height, so that often only his face, hands or knees fit in the picture; grumpy but kind, never scary, mouth closed or laughing without showing teeth, never grabs anyone roughly. " +
    "THE CASTLE on a soft white cloud: huge stone rooms, a giant table, a giant teacup, a small golden harp that plays by itself (a plain harp, no face). THE HEN lays shiny golden eggs. " +
    "Bright open sky and clear daylight; nothing frightening, nobody steals anything, nothing is ever cut down.",
  cast: [
    {
      nom: "Jack",
      visuel:
        "HUMAN BOY: a lively boy a little older and taller than the hero, messy red hair, lots of freckles, a patched green jacket, brown trousers with a patch on one knee, worn brown boots; never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Géant",
      visuel:
        "GIANT: an enormous gentle giant about ten times the hero's height, round and potbellied, bald on top with a fringe of grey hair, a huge bushy grey beard, bushy eyebrows, a big round red nose, a patched brown waistcoat over a white shirt; grumpy but kind, never scary, never shows teeth.",
    },
    {
      nom: "Poule",
      visuel:
        "HEN: a plump russet-brown hen with a red comb and bright round eyes, a real hen (never dressed, never talking), often next to a shiny golden egg.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on a huge green bean leaf high in the sky, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), the other hand holding onto the giant twisting green beanstalk; beside {prenom}, Jack, a freckled red-haired boy in a patched green jacket, points upward with excitement; to one side, on a soft white cloud, a small stone castle; far below, tiny fields and a little farm; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes, à la page de la grande tige verte. « C'est l'histoire de Jack, {dit_parent}. Il a échangé sa vache contre cinq haricots. » Sa maman, fâchée, les avait jetés par la fenêtre. Et pendant la nuit, ils avaient poussé, poussé ! {prenom} se blottit contre {son_doudou} {doudou}.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a little farm and a giant green beanstalk climbing into the sky (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais sur l'image, la tige s'arrêtait en plein ciel, bien avant les nuages. Tout en haut, Jack était assis sur la dernière feuille. Au-dessus de lui, le château du géant flottait sur son nuage, beaucoup trop loin. « Il manque un morceau ! » chuchota {prenom}. Et le bord de la page commençait à pâlir.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a giant green beanstalk stops in the middle of the sky; a tiny boy sits on its very last leaf looking up; high above, out of reach, a small castle on a white cloud; the edges of the page are pale and faded; {prenom}'s small hand points at the gap; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} toucha la dernière feuille avec le crayon blanc. Hop ! {prenom} se retrouva tout là-haut, {doudou} sous le bras, {assis|assise} sur une feuille qui se balançait. Ouh là là ! Ça sentait les petits pois et le vent frais.",
      scene:
        "Inside the storybook, high in the bright blue sky: {prenom} sits on a huge swaying green bean leaf, holding {doudou} under one arm and a pure white pencil in the other hand, eyes wide with wonder and a little dizzy; tiny fields and a little farm far below; sparkles of light still floating around {prenom}; no other characters.",
    },
    {
      texte:
        "Jack ouvrit des yeux ronds. « Un enfant en pyjama sur mon haricot ? » Il montra le château, là-haut sur son nuage. « On raconte qu'un géant vit là-haut, avec une poule qui pond des œufs d'or. Mais la tige s'arrête ici. » {prenom} sortit son crayon blanc. « Je sais dessiner. »",
      scene:
        "High in the sky at the top of the giant beanstalk: Jack, a freckled red-haired boy in a patched green jacket, sits on the last big leaf and points up at a castle on a cloud far above; {prenom} sits on the next leaf facing him, holding up a pure white pencil with a confident smile; {doudou} sits on the leaf beside {prenom}; bright blue sky.",
      presents: ["Jack"],
    },
    {
      texte:
        "{prenom} dessina une feuille, puis une autre, et encore une autre, comme les marches d'un escalier. [[feuilles]] Le trait frémit, se gonfla… et les feuilles poussèrent pour de vrai ! Jack applaudit. Et ils chantèrent ensemble : « Pousse, pousse, petit haricot, jusqu'au ciel tout là-haut ! »",
      scene:
        "At the top of the giant beanstalk: {prenom} reaches up and draws big crooked leaves in the air with a pure white pencil, one above the other like the steps of a staircase; the lowest drawn leaves are already turning real and green with a golden glow; Jack, a freckled red-haired boy in a patched green jacket, claps his hands; {doudou} sits on the leaf beside {prenom}; bright blue sky.",
      presents: ["Jack"],
    },
    {
      texte:
        "Ils grimpèrent, marche après marche : « Pousse, pousse, petit haricot, jusqu'au ciel tout là-haut ! » Le nuage était doux comme de la barbe à papa. Dans le château, une poule rousse pondit un œuf d'or : TOC ! Une petite harpe jouait toute seule. Soudain, le sol trembla : BOUM, BOUM, BOUM.",
      scene:
        "Inside a huge stone castle room on a cloud: on a giant wooden table, a plump russet-brown hen sits next to a shiny golden egg she has just laid; a small golden harp stands nearby; Jack, a freckled red-haired boy in a patched green jacket, and {prenom}, holding {doudou}, stand at the foot of the table, tiny next to its enormous legs, looking up in amazement; the floor shakes a little.",
      presents: ["Jack", "Poule"],
    },
    {
      texte:
        "Jack et {prenom} sautèrent dans une tasse. Le géant entra en reniflant : « Hum, hum, ça sent le pyjama et… HIC ! » Le château fit un bond. Les œufs d'or roulèrent, la harpe fit une fausse note. « Cent ans de hoquet ! grogna le géant. Et personne pour m'aider… HIC ! »",
      scene:
        "Inside the castle: the Géant, an enormous gentle giant with a bushy grey beard and a patched brown waistcoat, sniffs the air with a funny frown, his whole body jumping with a hiccup; in the foreground on the giant table, Jack (freckled red-haired boy, green jacket) and {prenom} peek out of a giant teacup, holding their breath; golden eggs roll on the table; no plush toy in this picture; funny, not scary.",
      presents: ["Géant", "Jack"],
    },
    {
      texte:
        "HIC ! La tasse se renversa, et Jack et {prenom} roulèrent sur la table, juste sous le nez du géant. Jack tremblait comme une feuille. Le géant fronça ses gros sourcils. « Des voleurs ? — Non, des visiteurs, dit {prenom}. Et moi, je connais un truc contre le hoquet. »",
      scene:
        "On the giant table: the Géant's huge face, with bushy eyebrows, a big red nose and a bushy grey beard, leans down close, frowning in surprise, mouth closed; in front of his nose, {prenom} stands bravely with one finger raised, {doudou} under one arm; Jack, a freckled red-haired boy in a green jacket, hides behind {prenom}, trembling; an overturned giant teacup beside them.",
      presents: ["Géant", "Jack"],
    },
    {
      texte:
        "« Retenez votre souffle, et on compte jusqu'à dix ! » Le géant gonfla ses joues. Tout le monde compta : un, deux, trois, quatre, cinq, six, sept, huit, neuf… dix ! Le géant souffla. On attendit. Rien. Plus de hoquet ! « HO, HO, HO ! » rit le géant, et tout le nuage rebondit.",
      scene:
        "On the giant table: the Géant, an enormous giant with a bushy grey beard, holds his breath with huge puffed-up red cheeks and eyes squeezed shut; {prenom} stands in front of him counting on both hands with fingers spread, a big encouraging smile; {doudou} sits on the table beside {prenom}; funny, not scary.",
      presents: ["Géant"],
    },
    {
      texte:
        "« Cent ans que personne ne montait me voir ! » dit le géant, tout ému. La poule pondit un œuf d'or, et il l'offrit à Jack, pour sa maman. La harpe joua un air de fête. Puis le géant tendit à {prenom} un seul haricot, tout luisant. « Plante-le, et reviens quand tu veux. »",
      scene:
        "In the sunny castle room: the Géant, an enormous gentle giant with a bushy grey beard, smiles warmly and holds out between two huge fingers a single shiny bean to {prenom}, who takes it with one hand, {doudou} under the other arm; Jack, a freckled red-haired boy in a green jacket, hugs a shiny golden egg with both arms; a small golden harp in the background; warm golden light.",
      presents: ["Géant", "Jack"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, le haricot magique au creux de la main. {Il} chuchota : « Pousse, pousse, petit haricot, jusqu'au ciel tout là-haut ! » {parent} revint et regarda la page : le géant riait avec Jack. « Je ne savais pas qu'il riait si fort », {dit_parent}. À la page suivante, une maison avait un toit en pain d'épices.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a single shiny bean in one open hand; {parent}'s hand rests on the open old storybook, whose page shows a laughing giant and a small red-haired boy on a cloud (no letters), and in the corner of the next page a little house with a gingerbread roof; the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    feuilles: {
      consigne:
        "Une seule phrase : une des feuilles dessinées a une forme drôle qui rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Une des feuilles ».",
      defaut: "Une des feuilles ressemblait à une grande oreille de lapin.",
      motsMax: 16,
    },
  },
};
