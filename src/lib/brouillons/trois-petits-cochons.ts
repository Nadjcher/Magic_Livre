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
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et les trois petits cochons",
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
    "THE BATHTUB drawn by the child: a big round white tub overflowing with soap foam and bubbles at the foot of the fireplace; there is NEVER a fire or a cooking pot in the fireplace.",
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
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view in a sunny flowery meadow, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), the other hand resting proudly on the wall of a small crooked red brick cottage with a chimney; beside {prenom} stands Briquette, a little pink piglet on two legs with a red headscarf with white dots and a denim apron, beaming; far behind, a little straw hut and a little wooden cabin; calm blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes, à la page de la petite maison de paille. « C'est l'histoire des trois petits cochons », {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}. Sur l'image, il y avait une maison de paille, une maison de bois… et, à la place de la troisième, rien du tout.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a meadow with a little straw hut, a little wooden cabin and an empty patch of grass (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "« Où est la maison de briques ? » s'écria {prenom}. Assise dans l'herbe, la troisième petite cochonne regardait un tas de poussière rouge. Plus une seule brique ! Derrière un buisson, une grande queue touffue s'agitait déjà. Et le bord de la page commençait à pâlir, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a little pink piglet with a red headscarf sits sadly in the grass next to a small heap of red dust; behind a bush in the corner of the page, only the tip of a bushy brown tail sticks out; the edges of the page are pale and faded; {prenom}'s small hand points at the piglet; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha le tas de poussière rouge. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait le foin, les copeaux de bois et la bonne boue toute chaude.",
      scene:
        "Inside the storybook: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly in a sunny flowery meadow, eyes wide with wonder; a little straw hut and a little wooden cabin in the distance; a small heap of red dust in the grass; sparkles of light still floating around {prenom}; no other characters.",
    },
    {
      texte:
        "La petite cochonne s'appelait Briquette. « Mes frères ont construit vite fait, en paille et en bois. Moi, je voulais une maison solide. Mais mes briques ont disparu ! » Elle renifla. « Et ce soir, le loup va venir souffler. » {prenom} leva son crayon blanc. « Je sais dessiner. »",
      scene:
        "In the sunny meadow next to a small heap of red dust: Briquette, a little pink piglet on two legs with a red headscarf with white dots and a denim apron, wipes a tear with her apron; {prenom} stands facing her, holding up a pure white pencil with a confident smile; {doudou} sits in the grass beside {prenom}.",
      presents: ["Briquette"],
    },
    {
      texte:
        "{prenom} dessina une brique, puis deux, puis trois, toutes un peu tordues. [[briques]] Le trait frémit, se gonfla… et les briques devinrent vraies ! Briquette dansa de joie. Ensemble, ils empilèrent, tapotèrent, empilèrent encore. Et à chaque rangée, ils criaient : « Tous ensemble, on tient bon ! »",
      scene:
        "In the sunny meadow: {prenom} kneels and draws crooked bricks of unequal sizes on the grass with a pure white pencil, the drawn bricks puffing up and turning into real red bricks with a golden glow; Briquette, a little pink piglet with a red headscarf and a denim apron, happily stacks the first real bricks into a low crooked wall; {doudou} sits beside {prenom}.",
      presents: ["Briquette"],
    },
    {
      texte:
        "Fétu et Copeau vinrent voir en se dandinant. « Des briques ? C'est bien trop long ! Nous, on a fini depuis longtemps ! » Et ils retournèrent jouer à saute-mouton. « Venez nous aider ! » appela {prenom}. Mais Fétu bâilla, et Copeau haussa les épaules.",
      scene:
        "In the meadow next to a half-built crooked brick wall: Fétu (little pink piglet, floppy straw hat, blue overall shorts) leapfrogs over Copeau (little pink piglet, green checked shirt, brown flat cap), both laughing and careless; {prenom} stands by the wall waving them over, {doudou} under one arm; a straw hut and a wooden cabin behind them; sunny afternoon.",
      presents: ["Fétu", "Copeau"],
    },
    {
      texte:
        "Le soir, le loup frappa chez Fétu. « Petit cochon, laisse-moi entrer ! — Non, non, jamais de la vie ! — Alors je vais souffler et ta maison s'envolera ! » FFFOUUU ! La paille s'envola comme des confettis. Et Fétu courut, courut, jusqu'à la maison de Copeau.",
      scene:
        "Golden evening light in the meadow: the Loup, a big fluffy brown wolf in a purple waistcoat, blows with cheeks puffed like balloons, lips in a small round O; the straw hut flies away like confetti; Fétu, a little pink piglet with a floppy straw hat and blue overall shorts, runs away toward a wooden cabin, more surprised than scared; {prenom} is not in this picture; funny, not scary.",
      presents: ["Loup", "Fétu"],
    },
    {
      texte:
        "« Petit cochon, laisse-moi entrer ! — Non, non, jamais de la vie ! — Alors je vais souffler et ta maison s'envolera ! » FFFOUUU ! CRAC ! Les planches tombèrent comme des dominos. Fétu et Copeau foncèrent jusqu'à la maison de briques. {prenom} leur ouvrit la porte : « Vite, entrez ! »",
      scene:
        "Evening in the meadow: at the open door of a small crooked red brick cottage, {prenom} holds the door wide open and waves; Fétu (little pink piglet, straw hat, blue overall shorts) and Copeau (little pink piglet, green checked shirt, brown cap) dash inside; far behind them, wooden planks tumble down like dominoes; no wolf visible in this picture; no plush toy in this picture.",
      presents: ["Fétu", "Copeau"],
    },
    {
      texte:
        "Le loup gonfla ses joues comme deux ballons. « Je vais souffler et ta maison s'envolera ! » FFFOUUU ! Dedans, {prenom} et les trois petits cochons poussaient le mur de toutes leurs forces : « Tous ensemble, on tient bon ! » Le loup souffla, souffla, devint tout rouge… et la maison ne bougea pas d'un poil.",
      scene:
        "Outside the small crooked red brick cottage at dusk: the Loup, a big fluffy brown wolf in a purple waistcoat, blows at the wall with enormous puffed cheeks, turning bright red, lips in a small round O; through the round window we see {prenom} and Briquette (little pink piglet, red headscarf with white dots) pushing against the wall from inside with all their might; the cottage does not move; funny, not scary; no plush toy in this picture.",
      presents: ["Loup", "Briquette"],
    },
    {
      texte:
        "Alors le loup grimpa sur le toit. « Il va passer par la cheminée ! » chuchota Copeau. {prenom} eut une idée. {Il} dessina, au pied de la cheminée, une grande baignoire pleine de mousse. PLOUF ! Le loup tomba dedans, et ressortit tout blanc, tout frisé, comme un mouton. « Atchoum ! » Une bulle lui sortit du nez.",
      scene:
        "Inside the cosy brick cottage: at the foot of the fireplace (no fire, no pot), a big round white bathtub overflows with soap foam; the Loup, a big fluffy brown wolf, sits in it covered in white foam from head to toe like a fluffy sheep, sneezing out a big soap bubble, mouth closed; {prenom} stands next to the tub laughing, a pure white pencil in one hand; {doudou} sits on a stool nearby; funny, not scary.",
      presents: ["Loup"],
    },
    {
      texte:
        "Tout le monde éclata de rire, même le loup. Il essaya de souffler… et ne fit que des bulles ! « Je soufflais parce que je m'ennuyais tout seul », avoua-t-il. Briquette lui tendit une serviette, et ils crièrent tous ensemble : « Tous ensemble, on tient bon ! » Avant de partir, Briquette donna à {prenom} une petite brique tordue.",
      scene:
        "Inside the cosy brick cottage: the Loup, a big fluffy brown wolf with a towel on his head, blows a stream of soap bubbles and laughs, mouth closed in a grin; Briquette, a little pink piglet with a red headscarf and a denim apron, holds out a small crooked red brick to {prenom}; {prenom} takes it with one hand, {doudou} under the other arm; soap bubbles float everywhere; warm golden light.",
      presents: ["Loup", "Briquette"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, la petite brique tordue sur la table de nuit. {parent} revint et regarda la page : les trois petits cochons riaient à la fenêtre, et le loup soufflait des bulles. « Je ne me souvenais pas de ces bulles-là », {dit_parent}. À la page suivante, une tige verte montait jusqu'aux nuages.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek; a small crooked red brick lies on the bedside table next to the white pencil; {parent}'s hand rests on the open old storybook, whose page shows a little brick cottage with three piglets at the window and a brown wolf blowing soap bubbles (no letters), and in the corner of the next page a green beanstalk climbing up to the clouds.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    briques: {
      consigne:
        "Une seule phrase : une des briques dessinées a une forme drôle qui rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Une des briques ».",
      defaut: "Une des briques ressemblait à un gros morceau de fromage.",
      motsMax: 16,
    },
  },
};
