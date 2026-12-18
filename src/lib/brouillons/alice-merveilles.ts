import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-alice-merveilles",
  themeId: "alice-merveilles",
  episode: 12,
  objet: "une toute petite fiole",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} au pays des merveilles",
  ritournelle: "« Curieux, curieux, de plus en plus curieux ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, Alice a disparu de toutes les pages : plus personne pour suivre le Lapin blanc ! Avec son crayon blanc et {doudou}, {prenom} prend sa place, tombe dans le terrier, rapetisse, prend le thé chez le Chapelier… et réconcilie la Reine de cœur avec le croquet.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. {prenom} a pris la place d'Alice au pays des merveilles. La balle de croquet de la Reine de cœur a été dessinée par {prenom}, et les hérissons sont rentrés chez eux. {prenom} a rapporté la toute petite fiole « Bois-moi », vide.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " Inspired ONLY by Lewis Carroll's book and the old 19th-century engravings by John Tenniel (Victorian costumes), never by any animated film. " +
    "The child takes Alice's place: ALICE IS NEVER SHOWN (no other girl, no blue dress with a white apron, no blond girl). " +
    "THE WHITE RABBIT: always a white rabbit walking upright in a brown checked waistcoat and a short dark-blue jacket, a big golden pocket watch on a chain; never a red jacket, never glasses. " +
    "THE CAT: a plump grey-brown tabby cat with a wide friendly closed-mouth grin; never pink or purple stripes, never shows teeth. " +
    "THE LITTLE BOTTLE: a tiny glass bottle with a blank paper label tied at its neck (no letters). Playing cards show only red hearts, no letters or numbers. Clocks and watches have no numbers. " +
    "The Queen is fussy and pouting, never cruel: no axe, no executioner, no soldiers. Nobody is ever hurt. Dreamy, luminous, never scary.",
  cast: [
    {
      nom: "Lapin",
      visuel:
        "RABBIT: the White Rabbit, a slim white rabbit walking upright on two legs, long ears, pink nose, a brown checked waistcoat under a short dark-blue jacket with tails, a big golden pocket watch on a chain, an anxious hurried face; never a red jacket, never glasses.",
    },
    {
      nom: "Chat",
      visuel:
        "CAT: a large plump grey-brown tabby cat with round yellow eyes and a very wide friendly closed-mouth grin, lounging on a tree branch; never pink or purple, never shows teeth.",
    },
    {
      nom: "Chapelier",
      visuel:
        "HUMAN MAN: the Hatter, a thin funny man with a huge tall grey top hat with a blank paper card tucked in the band (no writing), wild dark hair, a big polka-dot bow tie, a checked waistcoat and a long brown coat, a teacup in hand; never a green hat, never orange hair.",
    },
    {
      nom: "Reine",
      visuel:
        "HUMAN WOMAN: the Queen of Hearts, a short round fussy queen with curly grey hair, rosy cheeks, a small golden crown, a wide white dress patterned with small red hearts; pouting but never cruel; never a black-and-red gown, never a sceptre.",
    },
    {
      nom: "Hérissons",
      visuel:
        "TWO HEDGEHOGS: two small round brown hedgehogs with soft spines, shiny black noses and shy kind faces; real animals, never wearing clothes.",
    },
  ],
  couverture:
    "Book cover, medium shot: at the edge of a big rabbit hole among tree roots and giant flowers, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), with an amazed smile; beside {prenom}, the Lapin, a white rabbit walking upright in a brown checked waistcoat and a dark-blue jacket, anxiously checks his big golden pocket watch; on a branch above, the Chat, a plump grey-brown tabby cat, grins; calm lavender twilight sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes à une histoire bien étrange. Sur la page, un lapin blanc, en gilet, courait en regardant sa montre. « C'est l'histoire d'Alice, au pays des merveilles », {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}. Le crayon blanc attendait sur la table de nuit.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a white rabbit in a waistcoat running while looking at a pocket watch (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais {prenom} chercha Alice sur toutes les pages : elle n'était nulle part ! À sa place, il n'y avait qu'un trou tout blanc, en forme d'enfant. Le lapin attendait au bord de son terrier, en tapant du pied. « Il faut quelqu'un pour le suivre, sinon il n'y aura pas d'histoire », chuchota {prenom}.",
      scene:
        "Close-up of the open old storybook on the duvet: the page shows a white rabbit in a waistcoat tapping his foot impatiently beside a rabbit hole under a tree, and next to him an empty blank white space shaped like a child; {prenom}'s small hand touches the edge of the page; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} partit chercher un verre d'eau. {prenom} prit le crayon blanc et toucha le bout de l'oreille du lapin. Hop ! {Il} glissa dans le livre, {doudou} sous le bras. « Ah, te voilà enfin ! » dit le Lapin blanc. Il regarda sa montre. « Oh là là ! Je vais être en retard ! » Et il plongea dans un terrier.",
      scene:
        "Inside the storybook, a sunny meadow with giant flowers: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, has just landed in the grass; the Lapin, a white rabbit walking upright in a brown checked waistcoat and a dark-blue jacket, glances at his big golden pocket watch and hops toward a big rabbit hole under a tree; sparkles of light around {prenom}.",
      presents: ["Lapin"],
    },
    {
      texte:
        "{prenom} plongea derrière lui. Et {il} tomba, tomba, tout doucement, comme une plume. Sur les murs du terrier, il y avait des étagères, des pots de confiture, une horloge qui faisait tic-tac à l'envers. « Curieux, curieux, de plus en plus curieux ! » dit {prenom}. Pouf ! {Il} atterrit sur un tas de feuilles.",
      scene:
        "Inside a deep round rabbit hole: {prenom} floats down slowly like a feather, pyjamas billowing, holding {doudou} against the chest, amazed; the walls are lined with wooden shelves, jam jars and a clock without numbers; soft lavender and golden light; no other characters.",
    },
    {
      texte:
        "Au fond d'un couloir, il y avait une porte minuscule. Sur une table, une petite fiole disait : « Bois-moi. » {prenom} but une gorgée. Ça avait un goût de tarte aux cerises et de caramel. Pfuit ! {Il} rapetissa jusqu'à la taille d'une souris. {doudou} aussi ! {prenom} glissa la fiole dans sa poche et passa la petite porte.",
      scene:
        "A long hall with a tiny door at the bottom of the wall: {prenom}, now tiny (as small as a mouse) next to the leg of a tall glass table, holds a tiny glass bottle with a blank paper label and laughs with surprise; {doudou}, just as tiny, sits beside {prenom}; through the tiny open door, a glimpse of a sunny garden; no other characters.",
    },
    {
      texte:
        "Un biscuit plus tard, {prenom} avait retrouvé sa taille. Sur une branche, un gros chat souriait d'une oreille à l'autre. « Par où je vais ? » demanda {prenom}. « Ça dépend où tu veux aller », dit le Chat. Puis il disparut petit à petit : la queue, les pattes, les oreilles… Il ne resta que son sourire, tout seul dans l'arbre !",
      scene:
        "In a dreamy garden with giant flowers: the Chat, a plump grey-brown tabby cat with a wide friendly closed-mouth grin, lies on a tree branch, his tail and back legs already fading away into sparkles; {prenom} looks up at him from below, head tilted, {doudou} in one arm; soft lavender light; funny, never creepy.",
      presents: ["Chat"],
    },
    {
      texte:
        "Sous un arbre, le Chapelier prenait le thé. Un loir ronflait dans la théière. « Pas de place ! Pas de place ! » cria le Chapelier, alors qu'il y avait cent chaises vides. Chez lui, c'était toujours l'heure du goûter. Il versa du thé dans la tasse {de_doudou}. « Curieux, curieux, de plus en plus curieux ! » rit {prenom}.",
      scene:
        "Under a big tree, a very long table covered with mismatched teapots, cups and cakes, and many empty chairs: the Chapelier, a thin funny man with a huge tall grey top hat and a polka-dot bow tie, pours tea into a little cup in front of {doudou}, which sits on a chair beside {prenom}; {prenom} laughs; only the tip of a tiny furry tail sticks out of a teapot; no other characters.",
      presents: ["Chapelier"],
    },
    {
      texte:
        "Au château, la Reine de cœur jouait au croquet. Ses balles étaient des hérissons, qui se roulaient en boule et filaient dans l'herbe. « Je veux gagner ! » La Reine tapait du pied, toute rouge. Les pauvres hérissons tremblaient sous les rosiers. « Pas question de les taper ! » pensa {prenom}.",
      scene:
        "A palace garden with red and white rose bushes and croquet hoops on the lawn: the Reine, a short round queen in a white dress with small red hearts and a little golden crown, stamps her foot, red-faced and pouting, holding a wooden croquet mallet; the Hérissons, two small round hedgehogs, hide trembling under a rose bush; {prenom} watches with a frown, {doudou} in one arm.",
      presents: ["Reine", "Hérissons"],
    },
    {
      texte:
        "{prenom} s'accroupit et dessina une balle bien ronde. [[balle]] Le trait frémit, se gonfla… et la balle devint vraie ! « Majesté, essayez avec ça. » Toc ! La balle roula tout droit sous l'arceau. La Reine ouvrit de grands yeux, puis éclata de rire. Et les hérissons rentrèrent chez eux en trottinant.",
      scene:
        "On the palace lawn: {prenom} crouches and draws a lumpy round ball on the grass with a pure white pencil, the ball glowing golden as it becomes real; the Reine, the round queen in a white dress with small red hearts, bends over it with wide eyes, starting to laugh; in the background the Hérissons, two small round hedgehogs, trot happily away under the roses; no plush toy in this picture; red and white roses all around.",
      presents: ["Reine", "Hérissons"],
    },
    {
      texte:
        "« Tout le monde au goûter ! » ordonna la Reine. Le Lapin regarda sa montre : « Pour une fois, je suis à l'heure ! » Le Chat sourit dans son arbre. Puis tout se mit à tourbillonner : les cartes, les tasses, les feuilles… « Curieux, curieux, de plus en plus curieux ! » cria {prenom} en riant.",
      scene:
        "A joyful whirlwind in the palace garden: playing cards showing only red hearts, teacups and leaves swirl up into the lavender sky; {prenom} spins in the middle, laughing, {doudou} held tight in both arms; the Lapin, the white rabbit in a checked waistcoat, holds up his golden pocket watch with relief; on a branch nearby, the Chat, the plump grey-brown tabby cat, grins; dreamy sparkling light.",
      presents: ["Lapin", "Chat"],
    },
    {
      texte:
        "{prenom} ouvrit les yeux dans son lit, {doudou} contre sa joue. Dans sa main, il y avait une toute petite fiole, vide. {parent} revint et regarda la page : la Reine de cœur riait, une balle à ses pieds. « Tiens, cette balle n'était pas là avant », {dit_parent}. À la page suivante, un petit pantin de bois était assis sur un établi.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} lies in bed, eyes half open, with {doudou} against the cheek and a tiny empty glass bottle in one hand; {parent}'s hand rests on the open old storybook, whose page shows a laughing round queen with a ball at her feet, and in the corner of the next page a little wooden puppet sits on a carpenter's workbench (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    balle: {
      consigne:
        "Une seule phrase : la balle dessinée a un motif ou une couleur qui rappelle drôlement ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Elle avait ».",
      defaut: "Elle avait des pois partout, comme une coccinelle.",
      motsMax: 14,
    },
  },
};
