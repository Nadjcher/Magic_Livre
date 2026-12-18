import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-pinocchio",
  themeId: "pinocchio",
  episode: 13,
  objet: "un copeau de bois tout bouclé",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le nez de Pinocchio",
  ritournelle: "« Nez de bois, dis-moi vrai ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, Pinocchio a dit tant de mensonges que son nez est coincé dans la fenêtre, et Geppetto est parti en mer le chercher ! Avec son crayon blanc et {doudou}, {prenom} entre dans le conte pour aider Pinocchio à dire la vérité… jusque dans le ventre d'un poisson géant.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Grâce au jeu « Nez de bois, dis-moi vrai ! », Pinocchio a dit la vérité et son nez est redevenu petit. {prenom} a dessiné la plume qui a fait éternuer le poisson géant. Geppetto a donné à {prenom} le premier copeau du morceau de bois qui riait.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " PINOCCHIO as in Collodi's book, never the look of any animated film: a puppet of pale unpainted wood, a jacket of flowered paper, shoes of tree bark, a little cap of bread; never a feathered Tyrolean hat, never red shorts with straps, never a bow tie. " +
    "HIS NOSE: pages 2 to 4 extremely long (it crosses the whole workshop and pokes out of the window); page 5 half as long; from page 6 on a short small pointed nose. " +
    "Geppetto always wears his curly bright yellow wig, no moustache, no glasses. The cricket is a real small cricket, no clothes, no hat, no umbrella. No cat, no goldfish. " +
    "The workshop: a poor little room with a wooden workbench, curly wood shavings on the floor and a small window onto the sea. " +
    "THE GIANT FISH: only ever seen from inside (a huge soft dim pink cave lit by one small candle) or far away as a sleepy grey-blue back in the sea; never teeth, never open jaws, nothing slimy or scary. Nobody is ever hurt.",
  cast: [
    {
      nom: "Pinocchio",
      visuel:
        "WOODEN PUPPET: a small boy-shaped puppet carved from pale unpainted wood, a little shorter than the hero, visible wood grain and round peg joints at the elbows and knees, a long thin pointed wooden nose, a short jacket made of flowered paper, shoes of tree bark and a small round cap made of bread; lively and mischievous; never a Tyrolean hat, never red shorts, never a bow tie.",
    },
    {
      nom: "Geppetto",
      visuel:
        "HUMAN OLD MAN: a small poor old carpenter with a curly bright yellow wig, a clean-shaven kind wrinkled face, a patched brown wool coat and a worn carpenter's apron; tender and a little clumsy; never a white moustache, never glasses.",
    },
    {
      nom: "Grillon",
      visuel:
        "CRICKET: a real small green-brown cricket with long thin antennae, the size of a child's hand, old, wise and calm; no clothes, no hat, no umbrella, never standing like a little man.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view in a poor little carpenter's workshop full of warm light and curly wood shavings, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} stands Pinocchio, a small puppet of pale unpainted wood with peg joints, a jacket of flowered paper and a long thin pointed wooden nose, laughing and squinting at the tip of his nose; a workbench and a small window with a glimpse of blue sea behind; a calm pale plaster wall in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. « Il était une fois… un morceau de bois », lut {parent}. Un vieux menuisier, Geppetto, en avait fait une marionnette. Et la marionnette s'était mise à rire, à parler, à courir partout ! Elle s'appelait Pinocchio. {prenom} se blottit contre {son_doudou} {doudou}. Le crayon blanc attendait sur la table de nuit.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows an old carpenter's workshop with a little wooden puppet (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais à la page suivante, Pinocchio était coincé dans l'atelier. Il avait dit tant de mensonges que son nez avait poussé, poussé… jusqu'à sortir par la fenêtre ! Et Geppetto était parti en mer pour le chercher. « Ils ne se retrouveront jamais », chuchota {prenom}. Le bord de la page pâlissait, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a little wooden puppet stands stuck in a poor workshop, his extremely long thin nose poking out through the small window; far away on the sea, a tiny rowing boat drifts off; the edges of the page are pale and faded; {prenom}'s small hand points at the puppet; no plush toy in this picture; warm lamplight; no letters on the page.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha le bout du grand nez. Hop ! {prenom} glissa dans l'atelier, {doudou} sous le bras. Ça sentait les copeaux de bois, la colle chaude et les poires mûres.",
      scene:
        "Inside a poor little carpenter's workshop: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly on a heap of curly wood shavings, eyes wide with wonder; across the room stretches the extremely long thin wooden nose of Pinocchio, a little puppet of pale wood, whose nose pokes out of the small window; sparkles of light still float around {prenom}; warm light.",
      presents: ["Pinocchio"],
    },
    {
      texte:
        "« Qui es-tu ? Moi, je ne suis pas coincé du tout ! » dit Pinocchio. CRIIIC ! Son nez poussa encore et décrocha un chapeau du mur. Sur l'étagère, un vieux grillon soupira : « Cri-cri… Chaque mensonge fait pousser ton nez, Pinocchio. » {prenom} pouffa de rire derrière {doudou}.",
      scene:
        "In the workshop: Pinocchio, a little puppet of pale unpainted wood in a flowered paper jacket, puffs out his chest proudly while his extremely long nose stretches across the room, an old hat dangling from its tip; on a wooden shelf sits the Grillon, a real small green-brown cricket, looking wise; {prenom} giggles behind {doudou}, held up to hide the laugh; funny and warm.",
      presents: ["Pinocchio", "Grillon"],
    },
    {
      texte:
        "{prenom} eut une idée. « On joue ? Quand je crie la phrase magique, tu dis une chose vraie. » Et {prenom} cria : « Nez de bois, dis-moi vrai ! » Pinocchio se tortilla. « J'ai vendu mon livre d'école pour aller voir les marionnettes. » SCHLOUP ! Son nez rapetissa d'un coup.",
      scene:
        "In the workshop: Pinocchio, the little wooden puppet, squints cross-eyed in surprise at his nose, now only half as long, with a little puff of sparkles at its tip; {prenom} stands in front of him with both arms raised in joy; {doudou} sits on the workbench beside {prenom}; warm light.",
      presents: ["Pinocchio"],
    },
    {
      texte:
        "« Nez de bois, dis-moi vrai ! » cria encore {prenom}. Pinocchio baissa la tête. « Je me suis sauvé, et papa Geppetto est parti en mer me chercher. » SCHLOUP ! Son nez redevint tout petit. Le grillon applaudit : cri-cri, cri-cri ! Pinocchio courut vers la porte. « Vite, à la mer ! »",
      scene:
        "In the workshop doorway: Pinocchio, the little wooden puppet, now with a short small pointed nose, runs out toward the sunny sea, waving at {prenom} to follow; {prenom} runs after him hugging {doudou}; on the shelf behind, the Grillon, a small green-brown cricket, rubs its legs happily; bright morning light.",
      presents: ["Pinocchio", "Grillon"],
    },
    {
      texte:
        "Sur la plage, les vagues faisaient flic, flac. Soudain, la mer se gonfla. Un poisson géant, grand comme une montagne, ouvrit la bouche… GLOUP ! Il avala tout : l'eau, les algues, Pinocchio, {prenom} et {doudou} ! Ils glissèrent sur sa langue comme sur un toboggan. Wiiiii !",
      scene:
        "Inside the belly of a giant fish: a huge soft dim pink cave, gently lit; {prenom}, hugging {doudou}, and Pinocchio, the little wooden puppet with a short nose, slide down a huge soft smooth tongue like a playground slide, both laughing with arms up; a few strands of green seaweed fly around them; no teeth anywhere, nothing scary.",
      presents: ["Pinocchio"],
    },
    {
      texte:
        "Dans le ventre du poisson, il faisait tiède et tout noir. Au fond brillait une petite bougie. Un vieil homme y mangeait sa dernière croûte de pain : Geppetto ! Pinocchio se jeta dans ses bras et cria tout seul : « Nez de bois, dis-moi vrai ! Pardon, papa. Je t'aime. » Et son nez ne bougea pas d'un poil.",
      scene:
        "Deep inside the giant fish's soft pink belly: at a small wooden table lit by one short candle, Geppetto, an old man with a curly bright yellow wig and a patched brown coat, kneels and hugs Pinocchio, the little wooden puppet with a short nose, tears of joy in his eyes; {prenom} stands nearby holding {doudou}, smiling; warm candlelight in the dim cave.",
      presents: ["Geppetto", "Pinocchio"],
    },
    {
      texte:
        "Mais comment sortir ? {prenom} réfléchit, puis dessina une plume, grande comme un balai. [[plume]] Le trait frémit, se gonfla… et la plume devint vraie ! {prenom} chatouilla le fond de la gorge du poisson. Guili, guili, guili… Le poisson renifla. Ah… ah… ATCHOUM !",
      scene:
        "Inside the giant fish's soft pink belly: {prenom} holds with both hands a huge fluffy white feather as big as a broom, glowing golden as it just became real, and tickles the soft pink wall of the cave; Pinocchio, the little wooden puppet, and Geppetto, the old man with a curly yellow wig, hold on to each other, laughing; {doudou} sits on the small table beside the candle.",
      presents: ["Pinocchio", "Geppetto"],
    },
    {
      texte:
        "Le poisson éternua si fort qu'ils volèrent jusqu'à la plage. PLOF, dans le sable mou ! Le soleil se levait. Geppetto serra Pinocchio et {prenom} contre lui. Puis il sortit de sa poche un copeau tout bouclé. « C'est le premier copeau du morceau de bois qui riait. Garde-le. »",
      scene:
        "On a sandy beach at sunrise: Geppetto, the old man with a curly bright yellow wig, kneels and gives {prenom} a curly pale wood shaving; {prenom} takes it in one hand, {doudou} tucked under the other arm; Pinocchio, the little wooden puppet with a short nose, laughs and shakes sand off his paper jacket; far away in the calm sea, the sleepy grey-blue back of the giant fish.",
      presents: ["Geppetto", "Pinocchio"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, un copeau bouclé sur la couette. {parent} revint et regarda la page : Pinocchio, devenu un vrai petit garçon, tenait la main de Geppetto. « Il a un tout petit nez, maintenant », {dit_parent}. À la page suivante, un tourbillon de vent soulevait une petite maison.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a curly pale wood shaving on the duvet; {parent}'s hand rests on the open old storybook, whose page shows a real little boy holding the hand of an old man with a yellow wig on a beach, and in the corner of the next page a whirlwind lifts a small wooden farmhouse into the sky (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    plume: {
      consigne:
        "Une seule phrase : la plume dessinée a un petit détail (une couleur, un motif, une forme) qui rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Elle avait ».",
      defaut: "Elle avait des rayures, comme un sucre d'orge.",
      motsMax: 14,
    },
  },
};
