import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-trois-petits-cochons",
  themeId: "trois-petits-cochons",
  episode: 6,
  objet: "une petite brique tordue",
  // Texte validé par le propriétaire le 1er janv. 2027 (couverture + 10 pages). Cachée aux parents jusqu'à son oui,
  // même quand toutes les planches sont validées (cachee: true).
  ouverte: false,
  cachee: true,
  ageMin: 4,
  ageMax: 8,
  titre: "La maison de briques {de_prenom}",
  ritournelle: "« Tous ensemble, on tient bon ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, la troisième petite cochonne n'a plus une seule brique ! Sans maison solide, que feront les trois petits cochons quand le loup viendra souffler ? Avec son crayon blanc et {doudou}, {prenom} entre dans le conte pour bâtir une maison de briques… et pour que les trois petits cochons restent unis.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Les briques de la maison de Briquette ont été dessinées par {prenom}, un peu tordues. Fétu, Copeau et Briquette habitent maintenant ensemble dans la maison de briques. Le loup est tombé dans une baignoire de mousse dessinée par {prenom} : depuis, quand il souffle, il ne fait plus que des bulles. Briquette a donné à {prenom} une petite brique tordue.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE THREE PIGLETS are real little pink pigs walking on two legs, each always in his own clothes: Fétu (floppy straw hat, blue overall shorts), Copeau (green checked shirt, brown flat cap), Briquette (red headscarf with white dots, blue denim apron); never in pyjamas, never dressed like the child. " +
    "THE BRICKS drawn by the child: lumpy, slightly crooked bricks of unequal sizes; once real they are warm terracotta red. " +
    "THE HOUSES: a small straw hut, a small cabin of wooden planks, and a small crooked red brick cottage with a chimney and a round window, all at the edge of a sunny flowery meadow. " +
    "THE WOLF: always the same big fluffy brown wolf with a purple waistcoat, more silly than scary; when he blows, only his cheeks puff up like balloons and his lips make a small round O; never shows teeth or claws, never bites; nobody is ever eaten or hurt. " +
    "THE BATHTUB drawn by the child: a big round white tub overflowing with soap foam and bubbles at the foot of the fireplace; there is NEVER a fire or a cooking pot in the fireplace. " +
    " THE CHILD'S BEDROOM (pages 1 and 10, always the same): a cosy bedroom at night lit by a warm bedside lamp; a wooden bed with a blue duvet against the left wall, a wooden bedside table on the right with the lamp and the pure white pencil, a window with blue curtains behind the bed, glow-in-the-dark star stickers on the ceiling. THE MEADOW (pages 2 to 7, always the same): a sunny flowery meadow with a little stream; on the left a small round straw hut, in the middle a small cabin of wooden planks, on the right the spot where the small crooked red brick cottage is built (chimney on the roof, a round window on the left side, a wooden door in the front). INSIDE THE BRICK COTTAGE (pages 8 and 9, always the same): one cosy room with crooked red brick walls, a stone fireplace at the back (NEVER a fire, NEVER a cooking pot), the round window on the left, the wooden door on the right, a small wooden table and three stools. SHOTS: vary the framing as each page asks (WIDE shot to show the place, MEDIUM shot, CLOSE shot on the child); the child's face is always clearly visible and lit. ",
  cast: [
    {
      nom: "Briquette",
      visuel:
        "PIGLET: a little pink piglet girl walking on two legs, up to the hero's shoulder, a curly tail, a red headscarf with white dots and a blue denim apron; sensible, kind and brave; never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Fétu",
      visuel:
        "PIGLET: a little round pink piglet boy walking on two legs, up to the hero's shoulder, a curly tail, a floppy straw hat and blue overall shorts; cheerful and a bit lazy; never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Copeau",
      visuel:
        "PIGLET: a little pink piglet boy walking on two legs, up to the hero's shoulder, a curly tail, a green checked shirt and a brown flat cap; a bit of a show-off; never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Loup",
      visuel:
        "WOLF: a big fluffy brown wolf walking on two legs, taller than the hero, round puffy cheeks, a long bushy tail and a purple waistcoat with one missing button; silly and clumsy, more funny than scary, never shows teeth or claws.",
    },
  ],
  couverture:
    "Book cover, MEDIUM shot in the sunny meadow: {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), the other hand resting proudly on the wall of the small crooked red brick cottage with its chimney and round window; beside {prenom} stands Briquette, a little pink piglet on two legs with a red headscarf with white dots and a blue denim apron, beaming; far behind, the little straw hut and the little wooden cabin; calm blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. « C'est l'histoire des trois petits cochons », {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}. Sur l'image, il y avait une maison de paille, une maison de bois… et, à la place de la troisième, un tas de poussière rouge. Assise à côté, une petite cochonne pleurait.",
      scene:
        "WIDE shot of the child's bedroom at night: {prenom} sits in bed under the blue duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a meadow with a little straw hut, a little wooden cabin and a small heap of red dust with a little pink piglet in a red headscarf crying beside it (no letters on the page); the pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha le tas de poussière rouge. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait le foin, les copeaux de bois et la bonne boue toute chaude.",
      scene:
        "WIDE shot inside the storybook: {prenom}, holding {doudou} under one arm and the pure white pencil in the other hand, lands softly in the sunny flowery meadow next to a small heap of red dust, eyes wide with wonder; the little straw hut on the left and the little wooden cabin in the middle, far behind; the little stream; sparkles of light still floating around {prenom}; no other characters.",
      presents: [],
    },
    {
      texte:
        "La petite cochonne s'appelait Briquette. « Mes frères ont construit vite fait, en paille et en bois. Moi, je voulais une maison solide. Mais mes briques ont disparu ! » Elle renifla. « Et ce soir, le loup va venir souffler. » {prenom} leva son crayon blanc. « Je sais dessiner. »",
      scene:
        "MEDIUM shot in the meadow next to the small heap of red dust: Briquette, a little pink piglet on two legs with a red headscarf with white dots and a blue denim apron, wipes a tear with her apron; {prenom} stands facing her, holding up the pure white pencil with a confident smile; {doudou} sits in the grass right next to {prenom}.",
      presents: ["Briquette"],
    },
    {
      texte:
        "{prenom} dessina une brique, puis deux, puis trois, toutes un peu tordues. Une des briques ressemblait à un gros morceau de fromage. Le trait frémit, se gonfla… et les briques devinrent vraies ! Ensemble, ils empilèrent, tapotèrent, empilèrent encore. Et à chaque rangée, ils criaient : « Tous ensemble, on tient bon ! »",
      scene:
        "CLOSE shot on {prenom}, kneeling in the grass: with the pure white pencil {prenom} draws crooked bricks of unequal sizes, one shaped like a big wedge of cheese; the drawn bricks puff up and turn into real terracotta bricks with a golden glow; {prenom}'s face is full of joy; beside {prenom}, Briquette (little pink piglet, red headscarf, denim apron) happily stacks the first real bricks into a low crooked wall; {doudou} sits right next to {prenom}.",
      presents: ["Briquette"],
    },
    {
      texte:
        "Fétu et Copeau vinrent voir en se dandinant. « Des briques ? C'est bien trop long ! Nous, on a fini depuis longtemps ! » Et ils retournèrent jouer à saute-mouton. « Venez nous aider ! » appela {prenom}. Mais Fétu bâilla, et Copeau haussa les épaules.",
      scene:
        "WIDE shot of the meadow: in front of the half-built crooked brick wall on the right, Fétu (little pink piglet, floppy straw hat, blue overall shorts) leapfrogs over Copeau (little pink piglet, green checked shirt, brown flat cap), both laughing and careless; {prenom} stands by the wall waving them over, {doudou} under one arm; the straw hut and the wooden cabin behind them; sunny afternoon.",
      presents: ["Fétu", "Copeau"],
    },
    {
      texte:
        "Le soir, le loup frappa chez Fétu. « Petit cochon, laisse-moi entrer ! — Non, non, jamais de la vie ! — Alors je vais souffler et ta maison s'envolera ! » FFFOUUU ! La paille s'envola comme des confettis. Chez Copeau, CRAC ! les planches tombèrent comme des dominos. Fétu et Copeau foncèrent jusqu'à la maison de briques. « Vite, entrez ! » cria {prenom}.",
      scene:
        "WIDE shot of the meadow in golden evening light: on the left, the straw hut flies away like confetti in a big gust of wind (the wolf is not visible in this picture, only the swirling straw); in the middle the wooden planks of the cabin tumble like dominoes; on the right, at the open wooden door of the finished crooked red brick cottage, {prenom} waves, {doudou} under one arm, as Fétu (straw hat, blue overall shorts) and Copeau (green checked shirt, brown cap) dash toward the door, more surprised than scared; funny, not scary.",
      presents: ["Fétu", "Copeau"],
    },
    {
      texte:
        "Le loup gonfla ses joues comme deux ballons. « Je vais souffler et ta maison s'envolera ! » FFFOUUU ! Dedans, {prenom} et les trois petits cochons poussaient le mur de toutes leurs forces : « Tous ensemble, on tient bon ! » Le loup souffla, souffla, devint tout rouge… et la maison ne bougea pas d'un poil.",
      scene:
        "MEDIUM shot outside the crooked red brick cottage at dusk: the Loup, a big fluffy brown wolf in a purple waistcoat, blows at the wall with enormous puffed cheeks, turning bright red, lips in a small round O; through the round window on the left we see {prenom} and Briquette (little pink piglet, red headscarf with white dots) pushing against the wall from inside with all their might, determined faces; the cottage does not move; funny, not scary; no plush toy in this picture.",
      presents: ["Loup", "Briquette"],
    },
    {
      texte:
        "Alors le loup grimpa sur le toit. « Il va passer par la cheminée ! » chuchota Copeau. {prenom} eut une idée. {Il} dessina, au pied de la cheminée, une grande baignoire pleine de mousse. PLOUF ! Le loup tomba dedans, et ressortit tout blanc, tout frisé, comme un mouton. « Atchoum ! » Une bulle lui sortit du nez.",
      scene:
        "MEDIUM shot inside the brick cottage: at the foot of the stone fireplace at the back (no fire, no pot), a big round white bathtub overflows with soap foam; the Loup, a big fluffy brown wolf, sits in it covered in white foam from head to toe like a fluffy sheep, sneezing out a big soap bubble, mouth closed; {prenom} stands next to the tub laughing, the pure white pencil in one hand; {doudou} sits on a stool right next to {prenom}; Copeau (green checked shirt, brown cap) laughs by the round window; funny, not scary.",
      presents: ["Loup", "Copeau"],
    },
    {
      texte:
        "Tout le monde éclata de rire, même le loup. Il essaya de souffler… et ne fit que des bulles ! « Je soufflais parce que je m'ennuyais tout seul », avoua-t-il. Briquette lui tendit une serviette, et ils crièrent tous ensemble : « Tous ensemble, on tient bon ! » Avant de partir, Briquette donna à {prenom} une petite brique tordue.",
      scene:
        "CLOSE shot on {prenom} inside the brick cottage: Briquette (little pink piglet, red headscarf with white dots, denim apron) holds out a small crooked red brick to {prenom}, who takes it with one hand, {doudou} under the other arm, smiling; behind them, the Loup, a big fluffy brown wolf with a towel on his head, blows a stream of soap bubbles and laughs, mouth closed in a grin; soap bubbles float everywhere; warm golden light.",
      presents: ["Briquette", "Loup"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, la petite brique tordue sur la table de nuit. {parent} revint et regarda la page : les trois petits cochons riaient à la fenêtre, et le loup soufflait des bulles. « Je ne me souvenais pas de ces bulles-là », {dit_parent}. À la page suivante, une tige verte montait jusqu'aux nuages.",
      scene:
        "CLOSE shot in the child's bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek; a small crooked red brick lies on the bedside table next to the pure white pencil; {parent}'s hand rests on the open old storybook, whose page shows a little brick cottage with three piglets at the window and a brown wolf blowing soap bubbles (no letters), and in the corner of the next page a green beanstalk climbing up to the clouds.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
