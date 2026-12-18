import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-lievre-tortue",
  themeId: "lievre-tortue",
  episode: 11,
  objet: "un trèfle à quatre feuilles",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom}, le lièvre et la tortue",
  ritournelle: "« Pas à pas, on y va ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, le lièvre et la tortue ont parié une course… mais l'arrivée a disparu de la page ! Depuis des années, ils se disputent pour savoir jusqu'où courir. Avec son crayon blanc et {doudou}, {prenom} entre dans le conte pour devenir l'arbitre de la plus célèbre des courses.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. L'arche de fleurs de l'arrivée, sous le grand chêne, a été dessinée par {prenom}. {prenom} était l'arbitre de la course et a encouragé la tortue : « Pas à pas, on y va ! » La tortue a gagné ; le lièvre a donné à {prenom} un trèfle à quatre feuilles.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE HARE: always the same slender brown hare with very long black-tipped ears and long legs, a real animal, never wearing clothes, never white. THE TORTOISE: always the same small tortoise with a round domed olive-green shell with honey-coloured patterns and a wise kind face, a real animal, never wearing clothes. " +
    "The race course: a sunny green meadow full of clover and daisies, a gentle hill, and at the top a big old oak tree; from page 4 on, an arch of flowers stands under the oak (lumpy flowers, a slight golden glow). " +
    "No ribbon, no flag, no number, no letters anywhere. Bright summer daylight. Nothing frightening.",
  cast: [
    {
      nom: "Lièvre",
      visuel:
        "HARE: a slender brown hare with very long black-tipped ears, long strong hind legs, a white belly and a cheeky boastful face; a real animal, never wearing clothes, never white.",
    },
    {
      nom: "Tortue",
      visuel:
        "TORTOISE: a small land tortoise with a round domed olive-green shell with honey-coloured patterns, stubby legs and a wise, kind, determined face; a real animal, never wearing clothes.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny meadow full of clover and daisies, {prenom} kneels facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), next to the Tortue, a small tortoise with a domed olive-green shell, who walks forward with a determined smile; behind them, the Lièvre, a slender brown hare with long black-tipped ears, leaps high in the air; far away on a hill, a big oak tree with an arch of flowers beneath it; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. Sur la page, au bord d'un pré, un lièvre se moquait d'une tortue. « Toi, si lente ? Tu mettrais cent ans à traverser le pré ! » La tortue répondit tranquillement : « Parions que j'arrive avant toi. » {prenom} se blottit contre {son_doudou} {doudou}.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a brown hare laughing at a small tortoise at the edge of a green meadow (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais au bout du pré, là où la course devait finir, il n'y avait plus rien. Juste du blanc. « On court jusqu'où ? » demandait la tortue. « Euh… » disait le lièvre. Et ils se disputaient, encore et encore, depuis des années ! « Sans arrivée, il n'y a pas de course », chuchota {prenom}.",
      scene:
        "Close-up of the open old storybook on the duvet: the page shows a green meadow where a brown hare and a small tortoise argue face to face, and the far end of the meadow simply fades into blank white paper; {prenom}'s small hand points at the blank part; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} alla éteindre la lumière du couloir. {prenom} prit le crayon blanc et toucha une marguerite, au coin de la page. Hop ! {Il} glissa dans le livre, {doudou} sous le bras. Ça sentait l'herbe tiède et le trèfle. Le lièvre et la tortue en restèrent bouche bée. « Qui es-tu ? — Je suis l'arbitre ! » dit {prenom}.",
      scene:
        "Inside the storybook, a sunny meadow full of clover and daisies: {prenom} has just landed in the grass, holding {doudou} under one arm and a pure white pencil raised in the other hand, announcing proudly; the Lièvre, a slender brown hare with long black-tipped ears, and the Tortue, a small tortoise with a domed olive-green shell, stare at {prenom} open-mouthed; sparkles of light around {prenom}.",
      presents: ["Lièvre", "Tortue"],
    },
    {
      texte:
        "{prenom} courut au bout du pré, sous le grand chêne. Là, {il} dessina une arche de fleurs, assez large pour un lièvre et une tortue. [[arche]] Le trait frémit, se gonfla… et les fleurs devinrent vraies ! Elles sentaient le miel. Bzz, bzz, les abeilles arrivaient déjà. « Voilà l'arrivée ! » cria {prenom}.",
      scene:
        "At the top of a gentle hill under a big old oak tree: {prenom} draws with a pure white pencil a lumpy arch of flowers, one side still a shaky white outline, the other side already turning into real colourful flowers with a slight golden glow; {doudou} sits in the grass beside {prenom}; the meadow spreads below; bright summer daylight; no other characters.",
    },
    {
      texte:
        "Le lièvre et la tortue se placèrent côte à côte. {prenom} leva son crayon blanc comme un drapeau. « À vos marques… prêts… partez ! » Zoum ! Le lièvre fila comme le vent. La tortue, elle, posa une patte devant l'autre, tout doucement. Toc… toc… toc.",
      scene:
        "At the bottom of the meadow: {prenom} holds the pure white pencil high like a starting flag; the Lièvre, a slender brown hare, shoots off in a blur of speed, ears flying; the Tortue, a small tortoise with a domed olive-green shell, takes her very first slow step; {doudou} sits in the clover nearby; far up the hill, the big oak with its arch of flowers.",
      presents: ["Lièvre", "Tortue"],
    },
    {
      texte:
        "Le lièvre était déjà loin. Puis il revint en sautillant. « J'ai tout mon temps ! » Il grignota du trèfle, fit trois galipettes, compta les nuages. Puis il s'allongea sous un buisson. « Juste une petite sieste… » Rrron, pfiou. Rrron, pfiou. {prenom} se retint de rire : il ronflait comme {parent} le dimanche !",
      scene:
        "Halfway up the meadow: the Lièvre, a slender brown hare with long black-tipped ears, sleeps on his back under a flowering bush, a clover leaf still in his mouth, snoring peacefully; {prenom} crouches nearby with a hand over the mouth to hide a giggle, {doudou} under one arm; sunny afternoon; no other characters.",
      presents: ["Lièvre"],
    },
    {
      texte:
        "Sous le soleil, la tortue avançait toujours. Mais la colline était raide, et sa carapace bien lourde. « Je n'y arriverai jamais », souffla-t-elle. {prenom} s'accroupit près d'elle. « Si ! Pas à pas, on y va ! » Et {prenom} marcha à côté d'elle, tout doucement, à sa vitesse à elle.",
      scene:
        "On the steep green hillside under the sun: the Tortue, a small tortoise with a domed olive-green shell, pauses, tired; {prenom} crouches beside her with an encouraging smile and a hand raised to cheer her on, {doudou} in the other arm; the big oak with the arch of flowers is still far up the hill.",
      presents: ["Tortue"],
    },
    {
      texte:
        "« Pas à pas, on y va ! » chantaient-ils ensemble. Un escargot les doubla en rigolant. La tortue rigola aussi, et ses pattes trottèrent un peu plus vite. Toc, toc, toc. Le grand chêne se rapprochait. Tout là-haut, l'arche de fleurs brillait au soleil. Derrière son buisson, le lièvre ronflait toujours.",
      scene:
        "Higher up the hill: {prenom} walks slowly side by side with the Tortue, a small tortoise with a domed olive-green shell, both singing and laughing; a tiny snail on a clover leaf in the foreground; {doudou} under {prenom}'s arm; the big oak and the glowing arch of flowers now close ahead; warm golden afternoon light.",
      presents: ["Tortue"],
    },
    {
      texte:
        "Soudain, le lièvre ouvrit un œil. La tortue était presque arrivée ! Zoum, zoum, ZOUM ! Il courut comme jamais. Trop tard : la tortue passa sous l'arche de fleurs juste avant lui. « Gagné ! » cria {prenom}. Et la tortue dit tout doucement : « Rien ne sert de courir, il faut partir à point. »",
      scene:
        "Under the big oak tree: the Tortue, a small tortoise with a domed olive-green shell, passes proudly under the arch of flowers; just behind her the Lièvre, a slender brown hare, arrives at full speed, ears flying, too late; {prenom} jumps for joy beside the arch, both arms in the air; no plush toy in this picture; flower petals swirl in the sunlight.",
      presents: ["Tortue", "Lièvre"],
    },
    {
      texte:
        "Le lièvre baissa les oreilles. {prenom} lui caressa la tête. « Tu es le plus rapide de tous. Mais toi, tu t'es arrêté. Elle, jamais. » Le lièvre sourit un peu. Il tendit à {prenom} un trèfle à quatre feuilles, trouvé en grignotant. Puis tous les trois chantèrent : « Pas à pas, on y va ! »",
      scene:
        "Under the arch of flowers in golden evening light: the Lièvre, a slender brown hare with long black-tipped ears, gives a four-leaf clover to {prenom}, who kneels and takes it, {doudou} tucked under one arm; the Tortue, a small tortoise with a domed olive-green shell, smiles beside them; warm and tender.",
      presents: ["Lièvre", "Tortue"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, un trèfle à quatre feuilles sur la couette. {parent} revint et regarda la page : au bout du pré, sous le chêne, une arche de fleurs brillait. « Tiens, une arrivée en fleurs ? C'est bien plus joli », {dit_parent}. À la page suivante, un lapin blanc pressé regardait sa montre.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a four-leaf clover on the duvet; {parent}'s hand rests on the open old storybook, whose page shows a tortoise under an arch of flowers beneath an oak, and in the corner of the next page a white rabbit in a waistcoat hurries along looking at a pocket watch (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    arche: {
      consigne:
        "Une seule phrase : au milieu de l'arche, une fleur ou un détail (une couleur, une forme) rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Au milieu des fleurs ».",
      defaut: "Au milieu des fleurs, une grosse marguerite faisait un clin d'œil.",
      motsMax: 16,
    },
  },
};
