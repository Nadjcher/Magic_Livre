import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-espace",
  themeId: "espace",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Fusée en carton et planètes inventées : de 4 à 8 ans.
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et la fusée en carton",
  ritournelle: "« Cinq, quatre, trois, deux, un… décollage ! »",
  resume:
    "Avec {parent}, {prenom} a construit une fusée dans un grand carton. Mais en pleine nuit, ses boutons dessinés se mettent à clignoter… Cinq, quatre, trois, deux, un, décollage ! Là-haut, sur une planète en gelée, un petit être lilas s'est perdu. Son antenne connaît le chemin de sa maison, encore faut-il savoir la lire…",
  faits:
    "La fusée en carton de {prenom} et {parent} vole pour de vrai la nuit. {prenom} a ramené Bloup, un petit extraterrestre lilas, sur sa planète orange, en jouant à « tu chauffes, tu refroidis » avec son antenne. Bloup lui a donné un caillou d'étoile orange.",
  tenueHeros: "soft navy-blue pyjamas with small yellow stars, felt slippers",
  reglesImage:
    "THE CARDBOARD ROCKET: a big brown cardboard box standing upright, a pointed cardboard cone on top, one round porthole cut out, simple round buttons drawn in red, green and yellow felt-tip; in space it stays visibly made of cardboard, with a soft golden glow under it. " +
    "SPACE: luminous deep blue and violet, full of stars, never black and never scary. The invented planets: a pink planet with rings turning like a merry-go-round, a blue planet blowing bubbles, a soft wobbly green jelly planet, a planet that sneezes stars, and Bloup's small glowing ORANGE planet with round soft craters. " +
    "BLOUP: never three eyes, never a single antenna on top of a green head, never a ray gun, never a flying saucer. " +
    "The child's cuddly toy is the ONLY plush toy. The child breathes and walks freely in space (no helmet, no spacesuit). Faces always clearly lit. NO letters or numbers anywhere (no numbers on the rocket or its buttons).",
  cast: [
    {
      nom: "Bloup",
      visuel:
        "ALIEN: a small round friendly creature as big as a cat, shaped like a plump pear, soft velvety lilac skin with tiny pale-blue freckles, two big round kind eyes in proportion, two short floppy ears like leaves, one curly antenna on the forehead ending in a little round light, tiny feet; walks on two feet; cute and gentle.",
    },
  ],
  couverture:
    "Book cover, medium shot: in luminous deep blue space full of stars, {prenom} stands at the open door of a brown cardboard box rocket with a pointed cardboard cone and drawn colourful buttons, facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), with a delighted smile; beside {prenom}, Bloup, a small round lilac creature with a curly antenna glowing orange, waves; a pink ringed planet and a small orange planet glow nearby; calm starry sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rapporta un carton immense. Avec de la colle, des feutres et beaucoup d'idées, {prenom} et {parent} en firent une fusée : un nez pointu, un hublot tout rond et des boutons de toutes les couleurs. « Elle est parfaite », {dit_parent}. Puis ce fut l'heure du lit.",
      scene:
        "A cosy bedroom in the evening, warm lamplight: {prenom}, kneeling on the rug, draws round colourful buttons with a felt-tip on a big brown cardboard box rocket with a pointed cardboard cone and a round porthole; {parent} (seen from behind, face not shown) tapes the cone on top; {doudou} sits on the rug; no letters or numbers.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais au milieu de la nuit… bip ! bip ! Les boutons dessinés s'allumèrent : rouge, vert, jaune. {prenom} sauta du lit avec {doudou}. Dans la fusée, il y avait juste la place pour deux. {Il} s'assit, appuya sur le gros bouton rouge et cria : « Cinq, quatre, trois, deux, un… décollage ! »",
      scene:
        "The bedroom at night: the drawn buttons on the cardboard box rocket glow for real, red, green and yellow; {prenom}, sitting inside the box and seen through the open door, presses the big red button with a huge excited smile, {doudou} on the lap; soft moonlight through the window; no other characters.",
    },
    {
      texte:
        "VROUUUM ! La fusée en carton fila par la fenêtre, au-dessus des toits, au-dessus des nuages, jusqu'aux étoiles ! Par le hublot, {prenom} vit une planète rose qui tournait comme un manège, et une planète bleue qui faisait des bulles. Blop, blop !",
      scene:
        "Luminous deep blue space full of stars: the brown cardboard box rocket flies with a soft golden glow under it; through the round porthole we see {prenom}'s amazed face and {doudou}; outside, a pink planet with rings turning like a merry-go-round and a blue planet blowing big round bubbles; no other characters.",
    },
    {
      texte:
        "BOING ! La fusée se posa sur une planète en gelée verte, toute molle. {prenom} sauta : BOING, BOING ! Derrière un rocher de gelée, quelqu'un pleurait tout doucement. Un petit être tout rond, lilas, avec une antenne en tire-bouchon. Au bout de l'antenne, une lumière grise clignotait à peine.",
      scene:
        "On a wobbly soft green jelly planet under a starry violet sky: {prenom} bounces high in the air, laughing, {doudou} in one arm; behind a round green jelly rock sits Bloup, a small round lilac creature shaped like a plump pear with a curly antenna whose tip light is pale grey, crying softly; the cardboard rocket stands nearby.",
      presents: ["Bloup"],
    },
    {
      texte:
        "« Je m'appelle Bloup. J'ai joué à cache-cache avec les comètes… et je me suis perdu. Je ne retrouve plus ma planète ! » {prenom} lui tendit {doudou} pour le consoler. Bloup fit un gros câlin, et le bout de son antenne s'alluma, un tout petit peu. Orange.",
      scene:
        "On the green jelly planet: Bloup (small round lilac creature, curly antenna) hugs {doudou} tight, and the tip of his antenna lights up faintly orange; {prenom} kneels in front of him with a gentle smile; the starry violet sky behind.",
      presents: ["Bloup"],
    },
    {
      texte:
        "« Ma planète est orange, et elle sent [[odeur]] », renifla Bloup. {prenom} regarda l'antenne. Quand Bloup se tournait par là, elle brillait plus fort. Par ici, elle pâlissait. « Ton antenne sait où est ta maison ! On va jouer à tu chauffes, tu refroidis ! »",
      scene:
        "On the green jelly planet: Bloup (small round lilac creature, curly antenna) turns toward a far corner of the starry sky and his antenna light shines bright orange; {prenom} points that way with an excited idea face, {doudou} back in one arm; the cardboard rocket nearby.",
      presents: ["Bloup"],
    },
    {
      texte:
        "Hop, dans la fusée ! « Cinq, quatre, trois, deux, un… décollage ! » {prenom} pilotait, Bloup surveillait son antenne. « Tu refroidis… tu refroidis… » Ils frôlèrent une planète qui éternuait des étoiles. ATCHOUM ! « Tu chauffes ! Tu chauffes ! Tu BRÛLES ! »",
      scene:
        "Inside the cardboard rocket flying through luminous space: {prenom} steers with a cardboard steering wheel, concentrating; next to {prenom}, Bloup (small round lilac creature) watches his antenna light glowing brighter orange; through the porthole, a round planet sneezes a burst of sparkling stars; no plush toy in this picture.",
      presents: ["Bloup"],
    },
    {
      texte:
        "Devant eux brillait une petite planète orange, ronde comme une lanterne. L'antenne de Bloup s'alluma d'un coup, toute orange ! Bloup sauta dehors et roula dans un cratère tout doux. « Ma maison ! » Partout autour, de petites lumières orange clignotaient pour lui dire bonjour.",
      scene:
        "On a small glowing orange planet with round soft craters: Bloup (small round lilac creature, curly antenna shining bright orange) rolls joyfully into a soft crater; {prenom} stands at the door of the cardboard rocket, hugging {doudou} and laughing; tiny orange lights twinkle far away on the planet; starry sky.",
      presents: ["Bloup"],
    },
    {
      texte:
        "Pour dire merci, Bloup donna à {prenom} un petit caillou d'étoile, tout tiède. « Quand il brille, c'est que je pense à toi. » {prenom} le serra dans sa main, fit un grand signe, et remonta dans la fusée. « Cinq, quatre, trois, deux, un… décollage ! »",
      scene:
        "On the orange planet: Bloup (small round lilac creature, curly antenna glowing orange) holds out a small glowing orange star pebble to {prenom}, who takes it with one hand, {doudou} tucked under the other arm; the cardboard rocket waits behind with its door open; starry sky.",
      presents: ["Bloup"],
    },
    {
      texte:
        "La fusée se posa sans bruit dans la chambre. {prenom} se glissa sous la couette, {doudou} contre sa joue, le caillou d'étoile au creux de la main. Le lendemain matin, {parent} trouva de la poussière dorée sur le carton. Et un petit bouton orange qui clignotait encore.",
      scene:
        "The calm bedroom at night in soft moonlight: {prenom} sleeps in bed with {doudou} against the cheek and a small orange star pebble glowing softly in the open hand; beside the bed, the cardboard box rocket with a little golden dust on it and one small drawn orange button still blinking; no other characters.",
    },
  ],
  passages: {
    odeur: {
      consigne:
        "Une odeur douce que l'enfant aime (un goûter, une fleur, un fruit, le savon du bain…), avec son article, sans nom propre. Exemple : « la crêpe au sucre ».",
      defaut: "la crêpe au sucre",
      motsMax: 6,
    },
  },
};
