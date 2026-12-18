import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-chaperon-rouge",
  themeId: "chaperon-rouge",
  episode: 5,
  objet: "un tout petit pot de beurre",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le Petit Chaperon rouge",
  ritournelle: "« Trotte, trotte, petit panier, chez Mère-Grand on va goûter ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, la galette du Petit Chaperon rouge a disparu ! Il ne reste que des miettes… et une grosse trace de patte. Avec son crayon blanc et {doudou}, {prenom} entre dans le conte, dessine une galette toute neuve et part avec le Chaperon chez Mère-Grand, où quelqu'un de très gourmand les attend.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. La galette du Petit Chaperon rouge a été dessinée par {prenom}. Le loup avait mangé la première galette parce qu'il avait trop faim. {prenom} a reconnu sa queue sous la couverture de Mère-Grand, puis lui a dessiné une galette rien que pour lui : depuis, le loup est gentil et mange avec une serviette. Mère-Grand a donné à {prenom} un tout petit pot de beurre.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE CHAPERON: always the same little girl in a bright red hooded cape, never in pyjamas, never looks like the child. " +
    "THE WOLF: always the same lanky grey wolf with a patched blue scarf, more silly than scary; his mouth is ALWAYS closed (never shows teeth, never bites), never shows claws; nobody is ever eaten or hurt. " +
    "In Mère-Grand's bed (pages 8 to 10) he wears a white lace nightcap. Mère-Grand never wears the nightcap and is never in the bed with the wolf. " +
    "THE GALETTE: a round flat golden French cake; the little pot of butter: a tiny brown clay pot with a red-and-white checked cloth on top. " +
    "Friendly sunny storybook forest with mushrooms and flowers; Mère-Grand's small cottage has a blue door and a big wooden wardrobe in the bedroom. Nothing frightening, never a dark forest.",
  cast: [
    {
      nom: "Chaperon",
      visuel:
        "HUMAN GIRL: a little girl about the hero's height, dark brown bob haircut, rosy cheeks, a bright red hooded cape over a white blouse and a green skirt, little brown shoes, a wicker basket on her arm; clearly a girl, never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Loup",
      visuel:
        "WOLF: a lanky grey wolf walking on two legs, taller than the hero, thin with a long pointy muzzle, big ears, a long bushy grey tail and a patched blue scarf; hungry-looking, silly and clumsy, more funny than scary, mouth always closed, never shows teeth or claws.",
    },
    {
      nom: "Mère-Grand",
      visuel:
        "HUMAN OLD WOMAN: a small plump cheerful grandmother with silver curly hair, round pink cheeks, a pale blue nightgown and a knitted lavender shawl, woolly slippers; no glasses, no nightcap.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on a sunny forest path, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} walks the Chaperon, a little HUMAN GIRL in a bright red hooded cape, carrying a wicker basket with a round golden galette peeking out; in the background, the Loup, a lanky grey wolf with a blue scarf, peeks out from behind a tree trunk with a silly greedy look, mouth closed; flowers and mushrooms along the path; calm soft blue sky between the treetops in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes, à la page de la petite cape rouge. Le crayon blanc attendait sur la table de nuit, comme toujours. « C'est le Petit Chaperon rouge », {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}. Sur l'image, la fillette tenait son panier… mais il était tout vide.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a little girl in a red hooded cape holding an empty wicker basket at a cottage door (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "« Où est la galette ? » s'écria {prenom}. Dans le conte, le Chaperon porte une galette et un petit pot de beurre à sa Mère-Grand. Mais au fond du panier, il ne restait que des miettes… et par terre, une grosse trace de patte ! Sans galette, la fillette restait devant sa porte, et le bord de la page pâlissait.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a little girl in a bright red hooded cape stands sadly at a cottage door holding an empty wicker basket with a few crumbs at the bottom; on the ground beside her, one big muddy paw print; the edges of the page are pale and faded; {prenom}'s small hand points at the basket; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} attrapa le crayon blanc et toucha le panier, tout doucement. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait la mousse, les champignons et le pain chaud.",
      scene:
        "Inside the storybook: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly on mossy grass at the edge of a sunny friendly forest, near a small cottage, eyes wide with wonder; mushrooms and flowers all around; sparkles of light still floating around {prenom}; no other characters.",
    },
    {
      texte:
        "La fillette à la cape rouge renifla. « Maman avait fait une galette pour Mère-Grand, qui est malade. Mais quelqu'un l'a mangée pendant la nuit ! » Elle montra les miettes et la grosse trace de patte. {prenom} leva son crayon blanc. « Ne pleure pas. Je sais dessiner. »",
      scene:
        "In front of a small cottage at the edge of the forest: the Chaperon, a little HUMAN GIRL in a bright red hooded cape, holds out her empty wicker basket with a sad face and points at one big paw print in the mud; {prenom} stands facing her, holding up a pure white pencil with a confident smile; {doudou} sits in the grass beside {prenom}; sunny morning.",
      presents: ["Chaperon"],
    },
    {
      texte:
        "{prenom} s'assit dans l'herbe et dessina une galette bien ronde. [[galette]] Le trait frémit, se gonfla… et la galette devint vraie, toute dorée, toute chaude ! Le Chaperon la posa dans son panier, à côté du petit pot de beurre. Et elle chanta : « Trotte, trotte, petit panier, chez Mère-Grand on va goûter ! »",
      scene:
        "On the grass in front of the cottage, {prenom} kneels and draws a big round flat cake on the ground with a pure white pencil; the drawn cake puffs up and glows golden as it becomes a real golden galette; the Chaperon, a little HUMAN GIRL in a bright red hooded cape, claps her hands with joy, her wicker basket beside her with a tiny clay pot of butter inside; {doudou} sits beside {prenom}.",
      presents: ["Chaperon"],
    },
    {
      texte:
        "Dans le bois, un loup sortit de derrière un arbre. Il était grand, maigre, et son ventre faisait GROUIII. « Où vas-tu, petite ? » Le Chaperon répondit gentiment : « Chez Mère-Grand, après le moulin. » {prenom} lui tira la manche, trop tard ! Le loup renifla le panier, se lécha les babines et fila par le raccourci.",
      scene:
        "On a sunny forest path: the Loup, a lanky grey wolf on two legs with a blue scarf, leans out from behind a big tree trunk, sniffing toward the wicker basket with a silly greedy look, mouth closed, one paw on his rumbling belly; the Chaperon, a little HUMAN GIRL in a bright red hooded cape, answers him politely; {prenom} tugs at her sleeve with a worried face, {doudou} under the other arm; nothing scary.",
      presents: ["Loup", "Chaperon"],
    },
    {
      texte:
        "Le Chaperon, elle, cueillait des noisettes et courait après les papillons. Mais {prenom} regardait par terre : de grosses traces de patte filaient vers la maison de Mère-Grand. Les mêmes que près du panier ! « Vite ! » Et les deux enfants coururent en chantant : « Trotte, trotte, petit panier, chez Mère-Grand on va goûter ! »",
      scene:
        "On a winding forest path full of flowers and butterflies: in the foreground, a line of big muddy wolf paw prints leads toward a small cottage with a blue door far ahead; {prenom}, holding {doudou}, points at the prints with wide eyes; the Chaperon, a little HUMAN GIRL in a bright red hooded cape, with a few hazelnuts in her hand and her basket on her arm, starts to run; bright sunny day.",
      presents: ["Chaperon"],
    },
    {
      texte:
        "Toc, toc, toc ! Une drôle de voix répondit : « Tire la chevillette, la bobinette cherra. » Dans le lit, Mère-Grand était couchée, le bonnet jusqu'au nez. Mais au bout du lit, sous la couverture, dépassait une grande queue grise… Et l'armoire tremblait toute seule ! {prenom} mit sa main devant sa bouche pour ne pas rire.",
      scene:
        "Inside Mère-Grand's cosy cottage bedroom: in a big wooden bed under a patchwork quilt lies the Loup, a lanky grey wolf, wearing a white lace nightcap pulled down to his nose, pretending to sleep, mouth closed; at the foot of the bed his long bushy grey tail sticks out from under the quilt; a tall wooden wardrobe stands with its door slightly ajar; {prenom}, near the door with {doudou} under one arm, covers the mouth with one hand to hold back a giggle; the Chaperon, a little HUMAN GIRL in a red hooded cape, stands by the bed with her basket.",
      presents: ["Loup", "Chaperon"],
    },
    {
      texte:
        "« Mère-Grand, comme vous avez de grandes oreilles ! dit le Chaperon. — C'est pour mieux t'écouter, mon enfant. — Comme vous avez de grands yeux ! — C'est pour mieux te voir. — Comme vous avez de grandes dents… » Alors {prenom} cria très vite : « Et comme vous avez une grande queue grise ! » Le loup devint tout rouge sous son bonnet.",
      scene:
        "Mère-Grand's cottage bedroom: the Loup, a lanky grey wolf wearing a white lace nightcap, sits up in the big bed blushing bright pink with embarrassment, ears drooping, mouth closed, his bushy grey tail out of the quilt; {prenom} stands by the bed pointing at the tail with a mischievous grin, {doudou} under one arm; the Chaperon, a little HUMAN GIRL in a red hooded cape, stares at the tail in surprise; funny, not scary.",
      presents: ["Loup", "Chaperon"],
    },
    {
      texte:
        "GROUIII, fit le ventre du loup. Il baissa les oreilles. « C'est moi qui ai mangé la galette. J'avais tellement faim… » Ce loup-là n'était pas méchant : il était affamé. Alors {prenom} prit son crayon et dessina sur la table une galette grande comme une roue de charrette. « Rien que pour toi, si tu deviens gentil. »",
      scene:
        "In the cottage, next to a wooden table: {prenom} draws with a pure white pencil an enormous round galette, as big as a cart wheel, on the table top, the drawn cake glowing golden as it becomes real; the Loup, a lanky grey wolf with the lace nightcap pushed back, ears down, looks at it with huge hopeful eyes, paws on his belly, mouth closed; {doudou} sits on a chair next to {prenom}.",
      presents: ["Loup"],
    },
    {
      texte:
        "Le loup mangea sa galette avec une serviette autour du cou. Mère-Grand sortit de l'armoire et rit si fort qu'elle en oublia d'être malade. On goûta tous ensemble en chantant : « Trotte, trotte, petit panier, chez Mère-Grand on va goûter ! » Et avant de partir, Mère-Grand glissa dans la main {de_prenom} un tout petit pot de beurre.",
      scene:
        "A merry snack in the sunny cottage: the Loup, a lanky grey wolf with a checked napkin tied around his neck, politely eats a slice of a huge golden galette, mouth closed while chewing; Mère-Grand, a small plump grandmother with silver curls and a lavender shawl, stands by the open wardrobe laughing and holds out a tiny clay pot of butter to {prenom}; {prenom} takes it with one hand, {doudou} under the other arm; warm golden light.",
      presents: ["Loup", "Mère-Grand"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, le petit pot de beurre sur la couette. {parent} revint et regarda la page : le loup goûtait avec le Chaperon, une serviette autour du cou. « Je ne me souvenais pas qu'il était si bien élevé », {dit_parent}. À la page suivante, une petite maison de paille attendait au bord d'un pré.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a tiny clay pot of butter on the duvet; {parent}'s hand rests on the open old storybook, whose page shows a grey wolf with a napkin round his neck sharing a cake with a little girl in a red cape (no letters), and in the corner of the next page a small straw house at the edge of a meadow; the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    galette: {
      consigne:
        "Une seule phrase : sur la galette dessinée, un petit motif rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Au milieu ».",
      defaut: "Au milieu, il y avait un petit cœur tout tordu.",
      motsMax: 16,
    },
  },
};
