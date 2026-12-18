import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-musiciens-breme",
  themeId: "musiciens-breme",
  episode: 10,
  objet: "un petit grelot",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et les musiciens de Brême",
  ritournelle: "« Hi-han, ouaf, miaou, cocorico… et youpi ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, l'âne, le chien, le chat et le coq sont perdus dans la forêt : la petite lumière qui devait les guider s'est éteinte ! Avec son crayon blanc et {doudou}, {prenom} entre dans le conte, devient le cinquième musicien de l'orchestre… et dirige le plus bruyant des concerts.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Les lucioles qui ont guidé les musiciens jusqu'à la maison de la forêt ont été dessinées par {prenom}. Le cri de {prenom} dans l'orchestre, c'est « youpi ». Les musiciens ne sont jamais allés à Brême : ils vivent dans la maison de la forêt. L'âne a donné son grelot à {prenom}.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE FOUR MUSICIANS are always together and always exactly as described on their sheet: the old grey donkey (with a brown leather collar and one small brass bell), the shaggy brown dog, the black cat with white paws, the red rooster; real animals, never wearing clothes, never holding musical instruments. " +
    "THE PYRAMID: the donkey at the bottom, the dog standing on the donkey's back, the cat on the dog, the rooster on top. " +
    "THE FIREFLIES drawn by the child: small lumpy glowing golden dots with tiny wings. " +
    "The forest at night is luminous moonlit blue, never black; the little house has one warm glowing window. " +
    "The two pranksters are silly and laughing, never scary, never armed. Nobody is ever hurt.",
  cast: [
    {
      nom: "Musiciens",
      visuel:
        "FOUR ANIMAL FRIENDS: always exactly four, always together, each one different: an old grey DONKEY with long ears, a white muzzle and a brown leather collar with one small brass bell; a shaggy brown DOG with floppy ears; a slim black CAT with white paws and green eyes; a proud red ROOSTER with a red comb and a green-black tail; real animals, never wearing clothes.",
    },
    {
      nom: "Farceurs",
      visuel:
        "TWO HUMAN MEN: two silly pranksters, one tall and thin with a long striped scarf, one short and round with a floppy green cap, both with cream on their noses, laughing; never scary, never armed.",
    },
  ],
  couverture:
    "Book cover, medium shot: on a moonlit forest path, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and raising a pure white pencil like a conductor's baton with a big smile; behind {prenom}, the Musiciens stand in a pyramid: the old grey donkey at the bottom, the shaggy brown dog on his back, the black cat on the dog, the red rooster on top, all singing; a little house with a warm glowing window and golden fireflies swirling around; calm moonlit blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. Sur la page, un âne, un chien, un chat et un coq marchaient en file sur une route. « Ils sont trop vieux pour travailler, alors ils partent pour la ville de Brême. Ils veulent devenir musiciens ! » {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a donkey, a dog, a cat and a rooster walking in single file along a country road (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais à la page suivante, la nuit était tombée sur la forêt. Les quatre amis s'étaient perdus. Dans le conte, le coq voit une petite lumière au loin, celle d'une maison. Mais la lumière s'était éteinte ! Il ne restait que des arbres sombres, partout. « Sans lumière, ils vont dormir dans le froid », chuchota {prenom}.",
      scene:
        "Close-up of the open old storybook on the duvet: the page shows a deep blue forest at night where four small animals (a donkey, a dog, a cat and a rooster) huddle together, lost among the trees, with no light anywhere; {prenom}'s small hand rests on the edge of the page; no plush toy in this picture; warm lamplight in the bedroom.",
    },
    {
      texte:
        "{parent} partit chercher une couverture. {prenom} prit le crayon blanc et toucha l'oreille de l'âne, tout doucement. Hop ! {Il} glissa dans le livre, {doudou} sous le bras. Ça sentait la mousse, les champignons et le foin. Quatre museaux se tournèrent vers {prenom}. « Tu es {musicien|musicienne} ? » demanda l'âne.",
      scene:
        "Inside the storybook, a moonlit blue forest: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, has just landed on the mossy ground; the Musiciens (the old grey donkey, the shaggy brown dog, the black cat and the red rooster) turn their heads toward {prenom}, curious and hopeful; sparkles of light still floating around {prenom}.",
      presents: ["Musiciens"],
    },
    {
      texte:
        "{prenom} n'avait pas d'instrument. Mais {il} savait crier très fort : « Youpi ! » « {Engagé|Engagée} ! » dit le chien en remuant la queue. Alors ils répétèrent tous les cinq : « Hi-han, ouaf, miaou, cocorico… et youpi ! » Quel boucan ! Une pomme de pin tomba de surprise.",
      scene:
        "In the moonlit forest clearing: {prenom} throws both arms up and shouts with joy; the Musiciens (old grey donkey braying, shaggy brown dog barking, black cat meowing, red rooster crowing) sing all together with their heads up, a funny joyful racket; a pine cone falls from a branch; {doudou} sits on a mossy stump beside {prenom}.",
      presents: ["Musiciens"],
    },
    {
      texte:
        "Le coq grimpa tout en haut d'un sapin. « Je ne vois rien ! Pas la moindre lumière ! » Le chat grelottait, le chien avait faim, l'âne baissait les oreilles. {prenom} serra {doudou} très fort. Puis {il} regarda son crayon blanc, et le noir tout autour. Et {prenom} eut une idée.",
      scene:
        "The moonlit blue forest: the red rooster of the Musiciens perches at the very top of a fir tree, looking around; below, the old grey donkey with drooping ears, the shaggy brown dog and the shivering black cat wait; {prenom} stands among them hugging {doudou}, looking at the white pencil with a sudden idea; calm night, nothing scary.",
      presents: ["Musiciens"],
    },
    {
      texte:
        "{prenom} dessina dans le noir plein de petits points tordus, avec des ailes minuscules. [[lucioles]] Le trait frémit, se mit à briller… et les points devinrent de vraies lucioles ! Elles filèrent entre les arbres comme un ruban d'or. Tout au fond du bois, elles éclairèrent une petite maison, avec une fenêtre allumée.",
      scene:
        "In the moonlit forest, {prenom} draws in the air with a pure white pencil: many small lumpy dots with tiny wings, some still white outlines, others already glowing golden as they become real fireflies; a ribbon of golden fireflies flies away between the trees toward a little house with a warm glowing window far away; no plush toy in this picture; no other characters; wonder.",
    },
    {
      texte:
        "Par la fenêtre, on voyait une table pleine de gâteaux, et deux voleurs… enfin, deux farceurs, qui se lançaient de la crème en riant. « J'ai si faim ! » soupira le chien. « Faisons-leur un concert surprise ! » dit le coq. Mais la fenêtre était bien trop haute.",
      scene:
        "Through a warm glowing window of a little forest house at night: inside, a table covered with cakes, and the Farceurs, two silly pranksters (one tall with a striped scarf, one round with a floppy green cap), throwing cream at each other and laughing; outside, {prenom} stands on tiptoe below the high window, {doudou} under one arm, too small to see in; fireflies glow around; no animals in this picture.",
      presents: ["Farceurs"],
    },
    {
      texte:
        "L'âne grimpa sur le dos du coq… Patatras ! Le chat s'assit sur l'âne, qui s'assit sur le chien… Patatras ! {prenom} pouffa de rire. « Le plus grand en bas, le plus petit en haut ! » L'âne d'abord, le chien sur l'âne, le chat sur le chien, et le coq tout en haut. Une vraie tour !",
      scene:
        "Below the glowing window of the forest house: the Musiciens stand in a proud wobbly pyramid, the old grey donkey at the bottom, the shaggy brown dog standing on his back, the black cat on the dog, the red rooster on top; {prenom} stands beside them pointing up with a delighted laugh, {doudou} sitting on the grass nearby; fireflies all around; funny and joyful.",
      presents: ["Musiciens"],
    },
    {
      texte:
        "{prenom} leva son crayon blanc comme une baguette de chef d'orchestre. « Un, deux, trois ! » Et tous ensemble : « Hi-han, ouaf, miaou, cocorico… et youpi ! » Les vitres tremblèrent. Les deux farceurs sautèrent au plafond, lâchèrent leurs gâteaux et s'enfuirent dans la forêt en riant aux éclats.",
      scene:
        "In front of the forest house: {prenom} conducts with a pure white pencil raised like a baton; the Musiciens in their pyramid (donkey, dog, cat, rooster) sing at full voice toward the glowing window, whose panes shake; the Farceurs, the two silly pranksters, run out of the door into the woods laughing, cream on their noses; no plush toy in this picture; joyful night light.",
      presents: ["Musiciens", "Farceurs"],
    },
    {
      texte:
        "Les musiciens entrèrent et goûtèrent tous les gâteaux. Miam ! La maison était si douce qu'ils décidèrent d'y rester. « Brême, c'est trop loin. Ici, on est bien ! » L'âne donna son grelot à {prenom}. « Pour {notre musicien|notre musicienne} ! » Et une dernière fois : « Hi-han, ouaf, miaou, cocorico… et youpi ! »",
      scene:
        "Inside the cosy forest house by the fire: the Musiciens (old grey donkey, shaggy brown dog, black cat, red rooster) gather happily around a table with cakes; the old grey donkey gently gives {prenom} the small brass bell from his collar; {prenom} holds it up with a big smile, {doudou} tucked under one arm; warm golden light.",
      presents: ["Musiciens"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, un petit grelot dans la main. Ding ! {parent} revint et regarda la page : au fond du bois, une maison brillait, entourée de lucioles. « Tiens, des lucioles ? Je ne les avais jamais vues », {dit_parent}. À la page suivante, une tortue attendait sur une ligne de départ.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a small brass bell in one hand; {parent}'s hand rests on the open old storybook, whose page shows a little forest house surrounded by golden fireflies, and in the corner of the next page a tortoise waits on a starting line in a meadow (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    lucioles: {
      consigne:
        "Une seule phrase : en s'envolant, les lucioles dessinent dans le noir une forme lumineuse qui rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu magique. Commence par « En s'envolant ».",
      defaut: "En s'envolant, elles dessinèrent un grand cœur dans le noir.",
      motsMax: 16,
    },
  },
};
