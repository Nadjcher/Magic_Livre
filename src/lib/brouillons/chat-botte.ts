import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-chat-botte",
  themeId: "chat-botte",
  episode: 4,
  objet: "une plume de chapeau",
  // Texte validé par le propriétaire le 18 déc. 2026, planches validées le 22 déc. 2026 : ouverte aux parents.
  ouverte: true,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et les bottes du Chat",
  ritournelle: "« Clic, clac, les bottes du Chat ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, le Chat botté n'a plus de bottes ! Sans elles, impossible de faire la fortune de son maître. Avec son crayon blanc et {doudou}, {prenom} entre dans le conte pour lui dessiner les plus belles bottes du royaume… et jouer un bon tour à l'ogre.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Les bottes du Chat ont été dessinées par {prenom}. L'ogre, changé en souris, vit heureux derrière une toute petite porte dessinée par {prenom}. Le Chat a donné à {prenom} la plume de son chapeau.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE CAT: always the same grey striped tabby cat with a white chest and white paws, walking on two legs, a wide brown felt hat with one long white feather; NEVER orange or ginger, never a sword, never a cape. " +
    "Before the child draws them (pages 1 to 4) the cat is BAREFOOT; from page 5 on he wears tall soft brown leather boots with turned-down tops. " +
    "The ogre: big, round and clumsy, more silly than scary, never shows teeth or claws. The lion and the mouse are the ogre transformed: a sleepy lion with its mouth closed, a tiny grey mouse. " +
    "Nobody is ever hurt or eaten. Fairy-tale countryside: a windmill, golden wheat fields, a river with reeds, a castle with blue turrets.",
  cast: [
    {
      nom: "Chat",
      visuel:
        "CAT: a slim grey striped tabby cat walking upright on two legs, about the hero's height, white chest and white paws, bright green eyes, a wide brown felt hat with one long white feather; no other clothes (no vest, no belt, no bag); clever and kind, never orange, never a sword.",
    },
    {
      nom: "Carabas",
      visuel:
        "HUMAN YOUNG MAN: the miller's son, a kind shy young man with messy brown hair, a patched beige linen shirt and brown trousers, flour on his sleeves; never a crown.",
    },
    {
      nom: "Roi",
      visuel:
        "HUMAN OLD MAN: a jolly round old king with a short white beard, a small golden crown and a red velvet cloak with a white fur collar.",
    },
    {
      nom: "Ogre",
      visuel:
        "OGRE: a huge clumsy boastful giant with rosy pink human skin (never green skin), a round belly, a bushy brown beard, a green waistcoat too tight for him and big boots; silly and puffed-up, never scary, never shows teeth or claws.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on a sunny country road, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} stands the Chat, a grey striped tabby cat walking on two legs with a white chest, a wide brown hat with a long white feather and tall soft brown leather boots, bowing elegantly with one paw on his chest; behind them golden wheat fields, a windmill and, far away on a hill, a castle with blue turrets; calm blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. Le crayon blanc attendait sur la table de nuit, comme toujours. « Ce soir, c'est l'histoire d'un chat très malin », {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}. Sur la page, un chat gris était assis au bord d'un chemin… pieds nus.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a grey cat sitting by a country road (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "« Mais il lui manque ses bottes ! » s'écria {prenom}. Dans le conte, le Chat demande des bottes à son maître pour faire sa fortune. Sans bottes, impossible de courir les grands chemins. Le Chat soupirait, et le bord de la page commençait à pâlir, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a grey striped tabby cat with a white chest and a brown feathered hat sits BAREFOOT at the side of a country road, looking sadly at his bare white paws; the edges of the page are pale and faded; {prenom}'s small hand points at the cat; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} attrapa le crayon blanc et toucha la moustache du Chat, tout doucement. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait le foin, la farine du moulin et l'herbe chaude.",
      scene:
        "Inside the storybook: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly in tall golden grass by a country road, eyes wide with wonder; a windmill turns behind; warm afternoon light; sparkles of light still floating around {prenom}; no other characters.",
    },
    {
      texte:
        "Le Chat leva un sourcil. « Un enfant en pyjama ? Voilà qui est inattendu. » Il fit une révérence. « Mon maître, le fils du meunier, n'a hérité que de moi. Avec des bottes, je ferais sa fortune. Mais les bottes… envolées ! » {prenom} montra son crayon blanc. « Je sais dessiner. »",
      scene:
        "By the country road in golden grass: the Chat, a grey striped tabby cat walking on two legs, BAREFOOT with white paws, makes a deep elegant bow, sweeping his feathered hat; {prenom} stands facing him, holding up a pure white pencil with a proud smile; {doudou} sits in the grass beside {prenom}; windmill in the background.",
      presents: ["Chat"],
    },
    {
      texte:
        "{prenom} s'assit dans l'herbe et dessina deux bottes, avec un revers et des boucles. [[bottes]] Le trait frémit, se gonfla… et les bottes devinrent vraies ! Le Chat les enfila et fit trois pas de danse. « Juste à ma taille ! » Puis il tapa du talon : « Clic, clac, les bottes du Chat ! »",
      scene:
        "In the golden grass, {prenom} kneels and draws a pair of tall boots on the ground with a pure white pencil; the drawn boots puff up and glow golden as they become real soft brown leather boots; the Chat, a grey striped tabby cat on two legs, pulls the first boot on with delight; {doudou} sits beside {prenom}; joyful light.",
      presents: ["Chat"],
    },
    {
      texte:
        "Le Chat cueillit un panier de fraises des bois et courut au palais. « Majesté, voici un cadeau de mon maître, le marquis de Carabas ! » Le roi adorait les fraises. « Le marquis de quoi ? » chuchota {prenom}. Le Chat cligna de l'œil. Il venait d'inventer ce nom !",
      scene:
        "In a sunny palace hall with tall windows: the Chat, a grey striped tabby cat on two legs wearing tall brown boots, bows low and offers a basket of wild strawberries to the Roi, a jolly round old king on his throne; {prenom} stands just behind the Chat, giggling behind {doudou}; warm golden light.",
      presents: ["Chat", "Roi"],
    },
    {
      texte:
        "Le lendemain, le carrosse du roi longeait la rivière. « Vite, dit le Chat à son maître, va te baigner ! » Puis il cria : « Au secours ! On a volé les habits du marquis de Carabas ! » Le roi fit apporter de beaux habits. Le fils du meunier en sortit si élégant que la princesse rougit.",
      scene:
        "By a sparkling river with reeds: the Chat, a grey striped tabby cat on two legs in tall brown boots, waves both paws dramatically on the riverbank toward a golden royal carriage passing on the road; {prenom} crouches behind the reeds with {doudou}, hand over mouth to hide a laugh; sunny day.",
      presents: ["Chat"],
    },
    {
      texte:
        "« Clic, clac, les bottes du Chat ! » Le Chat fila jusqu'au château de l'ogre, et {prenom} courut derrière lui. L'ogre était énorme et très vantard. « Il paraît que vous savez vous changer en lion ? » dit le Chat. POUF ! Un lion apparut. {prenom} serra {doudou}… mais le lion bâillait comme un gros matou.",
      scene:
        "In a big castle hall with blue banners: a large sleepy lion with a fluffy mane sits on a rug, eyes half closed, mouth closed, looking more like a big lazy cat than a danger; a puff of golden smoke still floats around it; the Chat, a grey striped tabby cat in tall brown boots, stands calmly with his paws behind his back; {prenom} peeks from behind the Chat hugging {doudou}; nothing scary.",
      presents: ["Chat"],
    },
    {
      texte:
        "« Bravo ! dit le Chat. Mais en souris, je parie que vous n'y arrivez pas. » POUF ! Une souris grise couina sur le tapis. Elle ne faisait plus peur à personne. Alors {prenom} dessina une porte minuscule au bas du mur. La souris s'y glissa en couinant de joie : enfin une maison à sa taille !",
      scene:
        "Low view in the castle hall: {prenom} kneels and draws a tiny round mouse door at the bottom of a stone wall with a pure white pencil, the door glowing golden as it becomes real; a tiny grey mouse runs happily toward it; the Chat, a grey striped tabby cat in tall brown boots, watches with a smile, paws on his knees; {doudou} sits on the rug beside {prenom}.",
      presents: ["Chat"],
    },
    {
      texte:
        "Le carrosse du roi s'arrêta devant le château. « Bienvenue chez le marquis de Carabas ! » dit le Chat en saluant bien bas. Le fils du meunier épousa la princesse, et le Chat devint un grand seigneur. Avant de partir, il ôta la plume de son chapeau et la donna à {prenom}. « Pour {mon ami|mon amie} qui dessine. »",
      scene:
        "On the castle steps in golden evening light: the Chat, a grey striped tabby cat in tall brown boots, holds out the long white feather from his hat to {prenom}, who takes it with both hands, {doudou} tucked under one arm; behind them, at the bottom of the steps, Carabas, the miller's son, now in fine blue clothes, smiles shyly; a golden carriage waits.",
      presents: ["Chat", "Carabas"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, une longue plume blanche sur la couette. {parent} revint et regarda la page : le Chat portait de magnifiques bottes. « Je ne me souvenais pas qu'elles étaient si belles », {dit_parent}. À la page suivante, une petite cape rouge se cachait derrière un arbre.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a long white feather on the duvet; {parent}'s hand rests on the open old storybook, whose page shows the grey cat proudly wearing tall brown boots, and in the corner of the next page a small red hooded cape peeks out from behind a tree; the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    bottes: {
      consigne:
        "Une seule phrase : sur les bottes dessinées, un petit détail (un motif, une couleur, une forme) rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Sur chaque botte ».",
      defaut: "Sur chaque botte, une petite étoile brillait, pour porter chance.",
      motsMax: 16,
    },
  },
};
