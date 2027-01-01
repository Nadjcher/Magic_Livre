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
  // Texte validé par le propriétaire le 1er janv. 2027 (couverture + 10 pages). Cachée aux parents jusqu'à son oui,
  // même quand toutes les planches sont validées (cachee: true).
  ouverte: false,
  cachee: true,
  ageMin: 4,
  ageMax: 8,
  titre: "L'escalier de feuilles {de_prenom}",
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
    "Bright open sky and clear daylight; nothing frightening, nobody steals anything, nothing is ever cut down. " +
    " THE CHILD'S BEDROOM (pages 1 and 10, always the same): a cosy bedroom at night lit by a warm bedside lamp; a wooden bed with a blue duvet against the left wall, a wooden bedside table on the right with the lamp and the pure white pencil, a window with blue curtains behind the bed, glow-in-the-dark star stickers on the ceiling. THE SKY (pages 2 to 4): the one giant twisting green beanstalk with huge heart-shaped leaves in a bright blue sky, soft white clouds, tiny fields and a little farm with a red roof far below, the small stone castle on a cloud high above. THE CASTLE HALL (pages 5 to 9, always the same): a huge stone hall on a cloud: an enormous wooden table in the middle with a giant white teacup on it, a tall arched window with blue sky on the left, a giant armchair next to an unlit stone fireplace on the right, the small golden harp standing on the table; everything giant-sized compared with the children. SHOTS: vary the framing as each page asks (WIDE shot to show the place, MEDIUM shot, CLOSE shot on the child); the child's face is always clearly visible and lit. ",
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
    "Book cover, MEDIUM shot high in the sky: {prenom} stands facing the viewer in a three-quarter front view on a huge heart-shaped green bean leaf, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), the other hand holding onto the giant twisting green beanstalk; beside {prenom}, Jack, a freckled red-haired boy in a patched green jacket, points upward with excitement; to one side, on a soft white cloud, the small stone castle; far below, tiny fields and a little farm; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes, à la page de la grande tige verte. « C'est l'histoire de Jack, {dit_parent}. Ses haricots ont poussé jusqu'au ciel ! » {prenom} se blottit contre {son_doudou} {doudou}. Mais sur l'image, la tige s'arrêtait en plein ciel, bien avant le château du géant. « Il manque un morceau ! » chuchota {prenom}.",
      scene:
        "WIDE shot of the child's bedroom at night: {prenom} sits in bed under the blue duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a little farm and a giant green beanstalk that stops in the middle of the sky, far below a small castle on a cloud (no letters on the page); the pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} toucha la dernière feuille avec le crayon blanc. Hop ! {prenom} se retrouva tout là-haut, {doudou} sous le bras, {assis|assise} sur une feuille qui se balançait. Ouh là là ! Ça sentait les petits pois et le vent frais.",
      scene:
        "WIDE shot inside the storybook, high in the bright blue sky: {prenom} sits on a huge swaying heart-shaped bean leaf near the top of the giant beanstalk, holding {doudou} under one arm and the pure white pencil in the other hand, eyes wide with wonder and a little dizzy; tiny fields and the little farm with a red roof far below; sparkles of light still floating around {prenom}; no other characters.",
      presents: [],
    },
    {
      texte:
        "Jack ouvrit des yeux ronds. « Un enfant en pyjama sur mon haricot ? » Il montra le château, là-haut sur son nuage. « On raconte qu'un géant vit là-haut, avec une poule qui pond des œufs d'or. Mais la tige s'arrête ici. » {prenom} sortit son crayon blanc. « Je sais dessiner. »",
      scene:
        "MEDIUM shot at the top of the giant beanstalk: Jack, a freckled red-haired boy in a patched green jacket, sits on the last big leaf and points up at the stone castle on a cloud far above; {prenom} sits on the next leaf facing him, holding up the pure white pencil with a confident smile; {doudou} sits on the leaf right next to {prenom}; bright blue sky.",
      presents: ["Jack"],
    },
    {
      texte:
        "{prenom} dessina une feuille, puis une autre, et encore une autre, comme les marches d'un escalier. Une des feuilles ressemblait à une grande oreille de lapin. Le trait frémit, se gonfla… et les feuilles poussèrent pour de vrai ! Jack applaudit. Et ils chantèrent ensemble : « Pousse, pousse, petit haricot, jusqu'au ciel tout là-haut ! »",
      scene:
        "CLOSE shot on {prenom} at the top of the beanstalk: {prenom} reaches up and draws big crooked leaves in the air with the pure white pencil, one above the other like the steps of a staircase, one shaped like a long rabbit ear; the lowest drawn leaves are already turning real and green with a golden glow; {prenom}'s face is full of joy; Jack (freckled red-haired boy, patched green jacket) claps his hands beside {prenom}; {doudou} sits on the leaf right next to {prenom}; bright blue sky.",
      presents: ["Jack"],
    },
    {
      texte:
        "Ils grimpèrent, marche après marche, jusqu'au nuage, doux comme de la barbe à papa. Dans le château, une poule rousse pondit un œuf d'or : TOC ! Une petite harpe jouait toute seule. Soudain, le sol trembla : BOUM, BOUM, BOUM.",
      scene:
        "WIDE shot of the castle hall: on the enormous wooden table, a plump russet-brown hen sits next to a shiny golden egg she has just laid, beside the giant teacup and the small golden harp; Jack (freckled red-haired boy, green jacket) and {prenom}, holding {doudou}, stand on the stone floor at the foot of the table, tiny next to its enormous legs, looking up in amazement; the tall arched window with blue sky on the left; the floor shakes a little.",
      presents: ["Poule", "Jack"],
    },
    {
      texte:
        "Jack et {prenom} sautèrent dans une tasse. Le géant entra en reniflant : « Hum, hum, ça sent le pyjama et… HIC ! » Le château fit un bond. Les œufs d'or roulèrent, la harpe fit une fausse note. « Cent ans de hoquet ! grogna le géant. Et personne pour m'aider… HIC ! »",
      scene:
        "MEDIUM shot of the castle hall: the Géant, an enormous gentle giant with a bushy grey beard and a patched brown waistcoat, walks in sniffing the air with a funny frown, his whole body jumping with a hiccup (only his body up to the shoulders fits in the picture); in the foreground on the giant table, Jack (freckled red-haired boy, green jacket) and {prenom} peek out of the giant white teacup, holding their breath; golden eggs roll on the table; no plush toy in this picture; funny, not scary.",
      presents: ["Géant", "Jack"],
    },
    {
      texte:
        "HIC ! La tasse se renversa, et Jack et {prenom} roulèrent sur la table, juste sous le nez du géant. Jack tremblait comme une feuille. Le géant fronça ses gros sourcils. « Des voleurs ? — Non, des visiteurs, dit {prenom}. Et moi, je connais un truc contre le hoquet. »",
      scene:
        "CLOSE shot on {prenom} on the giant table: {prenom} stands bravely with one finger raised, {doudou} under one arm, a confident little smile; right behind and above, the Géant's huge face, with bushy eyebrows, a big red nose and a bushy grey beard, leans down close, frowning in surprise, mouth closed; Jack (freckled red-haired boy, green jacket) hides behind {prenom}, trembling; the overturned giant teacup beside them.",
      presents: ["Géant", "Jack"],
    },
    {
      texte:
        "« Retenez votre souffle, et on compte jusqu'à dix ! » Le géant gonfla ses joues. Tout le monde compta : un, deux, trois, quatre, cinq, six, sept, huit, neuf… dix ! Le géant souffla. On attendit. Rien. Plus de hoquet ! « HO, HO, HO ! » rit le géant, et tout le nuage rebondit.",
      scene:
        "MEDIUM shot on the giant table: the Géant, an enormous giant with a bushy grey beard, holds his breath with huge puffed-up red cheeks and eyes squeezed shut (only his head and shoulders fit in the picture); {prenom} stands in front of him counting on both hands with fingers spread, a big encouraging smile; {doudou} sits on the table right next to {prenom}; funny, not scary.",
      presents: ["Géant"],
    },
    {
      texte:
        "« Cent ans que personne ne montait me voir ! » dit le géant, tout ému. La poule pondit un œuf d'or, et il l'offrit à Jack, pour sa maman. La harpe joua un air de fête. Puis le géant tendit à {prenom} un seul haricot, tout luisant. « Plante-le, et reviens quand tu veux. »",
      scene:
        "WIDE shot of the sunny castle hall: the Géant, an enormous gentle giant with a bushy grey beard and a patched brown waistcoat, sits in his giant armchair by the fireplace and smiles warmly, holding out between two huge fingers a single shiny bean to {prenom}, who stands on the table and takes it with one hand, {doudou} under the other arm; Jack (freckled red-haired boy, green jacket) hugs a shiny golden egg with both arms; the small golden harp on the table; warm golden light.",
      presents: ["Géant", "Jack"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, le haricot magique au creux de la main. {Il} chuchota : « Pousse, pousse, petit haricot, jusqu'au ciel tout là-haut ! » {parent} revint et regarda la page : le géant riait avec Jack. « Je ne savais pas qu'il riait si fort », {dit_parent}.",
      scene:
        "CLOSE shot in the child's bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a single shiny bean in one open hand; {parent}'s hand rests on the open old storybook, whose page shows a laughing giant and a small red-haired boy on a cloud (no letters); the pure white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
