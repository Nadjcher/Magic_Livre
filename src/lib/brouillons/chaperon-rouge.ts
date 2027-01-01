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
  // Texte validé par le propriétaire le 1er janv. 2027 (couverture + 10 pages). Cachée aux parents jusqu'à son oui,
  // même quand toutes les planches sont validées (cachee: true).
  ouverte: false,
  cachee: true,
  ageMin: 4,
  ageMax: 8,
  titre: "La galette dorée {de_prenom}",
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
    "In Mère-Grand's bed (pages 6 and 7) he wears a white lace nightcap (pushed back on page 8, off on page 9). Mère-Grand never wears the nightcap and is never in the bed with the wolf. " +
    "THE GALETTE: a round flat golden French cake; the little pot of butter: a tiny brown clay pot with a red-and-white checked cloth on top. " +
    "Friendly sunny storybook forest with mushrooms and flowers; Mère-Grand's small cottage has a blue door and a big wooden wardrobe in the bedroom. Nothing frightening, never a dark forest. " +
    " THE CHILD'S BEDROOM (pages 1 and 10, always the same): a cosy bedroom at night lit by a warm bedside lamp; a wooden bed with a blue duvet against the left wall, a wooden bedside table on the right with the lamp and the pure white pencil, a window with blue curtains behind the bed, glow-in-the-dark star stickers on the ceiling. THE CHAPERON'S COTTAGE (pages 2 to 4): a small white cottage with a red door, a thatched roof and a low wooden fence with red flowers, at the edge of a sunny friendly forest, on soft mossy grass. THE FOREST PATH (page 5): a winding sandy path between tall friendly beech trees, ferns, mushrooms and flowers, sunbeams through the leaves, a small windmill far away. MÈRE-GRAND'S BEDROOM (pages 6 to 9, always the same): inside her small cottage with a blue front door: a big wooden bed with a patchwork quilt against the back wall, a tall wooden wardrobe to the right of the bed, a round wooden table with two chairs on the left, a window with white lace curtains, warm sunlight. SHOTS: vary the framing as each page asks (WIDE shot to show the place, MEDIUM shot, CLOSE shot on the child); the child's face is always clearly visible and lit. ",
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
    "Book cover, MEDIUM shot on the forest path: {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and a pure white pencil in the other hand; beside {prenom} walks the Chaperon, a little HUMAN GIRL in a bright red hooded cape, carrying a wicker basket with a round golden galette peeking out; in the background, the Loup, a lanky grey wolf with a patched blue scarf, peeks out from behind a beech trunk with a silly greedy look, mouth closed; mushrooms and flowers along the path; calm soft blue sky between the treetops in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes, à la page de la petite cape rouge. « C'est le Petit Chaperon rouge », {dit_parent}. {prenom} se blottit contre {son_doudou} {doudou}. Sur l'image, la fillette devait porter une galette à sa Mère-Grand. Mais au fond de son panier, il ne restait que des miettes… et par terre, une grosse trace de patte !",
      scene:
        "WIDE shot of the child's bedroom at night: {prenom} sits in bed under the blue duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a little girl in a red hooded cape holding an empty wicker basket, a few crumbs and one big paw print beside her (no letters on the page); the pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} attrapa le crayon blanc et toucha le panier, tout doucement. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait la mousse, les champignons et le pain chaud.",
      scene:
        "WIDE shot inside the storybook: {prenom}, holding {doudou} under one arm and the pure white pencil in the other hand, lands softly on mossy grass in front of the Chaperon's cottage (white walls, red door, thatched roof, low wooden fence with red flowers), eyes wide with wonder; the sunny forest behind; sparkles of light still floating around {prenom}; no other characters.",
      presents: [],
    },
    {
      texte:
        "La fillette à la cape rouge renifla. « Maman avait fait une galette pour Mère-Grand, qui est malade. Mais quelqu'un l'a mangée pendant la nuit ! » Elle montra les miettes et la grosse trace de patte. {prenom} leva son crayon blanc. « Ne pleure pas. Je sais dessiner. »",
      scene:
        "MEDIUM shot in front of the Chaperon's cottage (red door, low wooden fence): the Chaperon, a little HUMAN GIRL in a bright red hooded cape, holds out her empty wicker basket with a sad face and points at one big paw print in the mud; {prenom} stands facing her, holding up the pure white pencil with a confident smile; {doudou} sits in the grass right next to {prenom}; sunny morning.",
      presents: ["Chaperon"],
    },
    {
      texte:
        "{prenom} s'assit dans l'herbe et dessina une galette bien ronde, avec un petit cœur tout tordu au milieu. Le trait frémit, se gonfla… et la galette devint vraie, toute dorée, toute chaude ! Le Chaperon la posa dans son panier, à côté du petit pot de beurre. Et elle chanta : « Trotte, trotte, petit panier, chez Mère-Grand on va goûter ! »",
      scene:
        "CLOSE shot on {prenom}, kneeling on the grass in front of the cottage: with the pure white pencil {prenom} finishes drawing a big round flat cake with a small crooked heart in the middle; the drawn cake puffs up and glows golden as it becomes a real golden galette; {prenom}'s face is full of joy; beside {prenom}, the Chaperon (little HUMAN GIRL, red hooded cape) claps her hands, her wicker basket with a tiny clay pot of butter at her feet; {doudou} sits right next to {prenom}.",
      presents: ["Chaperon"],
    },
    {
      texte:
        "Dans le bois, un loup sortit de derrière un arbre. Il était grand, maigre, et son ventre faisait GROUIII. « Où vas-tu, petite ? — Chez Mère-Grand, après le moulin », répondit gentiment le Chaperon. Le loup renifla le panier et fila par le raccourci. Par terre, ses traces de patte étaient les mêmes que près du panier ! « Vite ! » dit {prenom}.",
      scene:
        "WIDE shot of the forest path (beech trees, ferns, windmill far away): the Loup, a lanky grey wolf on two legs with a patched blue scarf, trots away down a side path with a silly greedy look, mouth closed, one paw on his rumbling belly; in the foreground, a line of his big muddy paw prints; the Chaperon, a little HUMAN GIRL in a bright red hooded cape, with her basket on her arm, waves politely; {prenom} holds {doudou} in one arm and points at the paw prints with wide eyes; bright sunny day, nothing scary.",
      presents: ["Loup", "Chaperon"],
    },
    {
      texte:
        "Toc, toc, toc ! Une drôle de voix répondit : « Tire la chevillette, la bobinette cherra. » Dans le lit, Mère-Grand était couchée, le bonnet jusqu'au nez. Mais au bout du lit, sous la couverture, dépassait une grande queue grise… Et l'armoire tremblait toute seule ! {prenom} mit sa main devant sa bouche pour ne pas rire.",
      scene:
        "WIDE shot of Mère-Grand's bedroom (big wooden bed with a patchwork quilt against the back wall, tall wardrobe to the right, round table on the left, lace curtains): in the bed lies the Loup, a lanky grey wolf, wearing a white lace nightcap pulled down to his nose, pretending to sleep, mouth closed; his long bushy grey tail sticks out from under the quilt at the foot of the bed; the wardrobe door is slightly ajar and wobbling; {prenom}, near the blue door with {doudou} under one arm, covers the mouth with one hand to hold back a giggle; the Chaperon, a little HUMAN GIRL in a red hooded cape, stands by the bed with her basket.",
      presents: ["Loup", "Chaperon"],
    },
    {
      texte:
        "« Mère-Grand, comme vous avez de grandes oreilles ! dit le Chaperon. — C'est pour mieux t'écouter, mon enfant. — Comme vous avez de grands yeux ! — C'est pour mieux te voir. » Alors {prenom} cria très vite : « Et comme vous avez une grande queue grise ! » Le loup devint tout rouge sous son bonnet.",
      scene:
        "CLOSE shot on {prenom} beside the big bed: {prenom} points at the bushy grey tail with a mischievous grin, {doudou} under one arm; just behind, the Loup, a lanky grey wolf in a white lace nightcap, sits up in the bed blushing bright pink with embarrassment, ears drooping, mouth closed; the Chaperon (little HUMAN GIRL, red hooded cape) stares at the tail in surprise at the edge of the picture; funny, not scary.",
      presents: ["Loup", "Chaperon"],
    },
    {
      texte:
        "GROUIII, fit le ventre du loup. Il baissa les oreilles. « C'est moi qui ai mangé la galette. J'avais tellement faim… » Ce loup-là n'était pas méchant : il était affamé. Alors {prenom} prit son crayon et dessina sur la table une galette grande comme une roue de charrette. « Rien que pour toi ! »",
      scene:
        "MEDIUM shot at the round wooden table of Mère-Grand's bedroom: {prenom} draws with the pure white pencil an enormous round galette, as big as a cart wheel, on the table top, the drawn cake glowing golden as it becomes real; the Loup, a lanky grey wolf with the lace nightcap pushed back, ears down, looks at it with huge hopeful eyes, paws on his belly, mouth closed; {doudou} sits on a chair right next to {prenom}.",
      presents: ["Loup"],
    },
    {
      texte:
        "Le loup mangea sa galette avec une serviette autour du cou. Mère-Grand sortit de l'armoire et rit si fort qu'elle en oublia d'être malade. On goûta tous ensemble en chantant : « Trotte, trotte, petit panier, chez Mère-Grand on va goûter ! » Avant de partir, Mère-Grand glissa dans la main {de_prenom} un tout petit pot de beurre.",
      scene:
        "WIDE shot of a merry snack in Mère-Grand's sunny bedroom: at the round table, the Loup, a lanky grey wolf with a checked napkin tied around his neck, politely eats a slice of a huge golden galette, mouth closed while chewing; Mère-Grand, a small plump grandmother with silver curls and a lavender shawl, steps out of the open wardrobe laughing and holds out a tiny clay pot of butter to {prenom}; {prenom} takes it with one hand, {doudou} under the other arm; warm golden light.",
      presents: ["Loup", "Mère-Grand"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, le petit pot de beurre sur la couette. {parent} revint et regarda la page : le loup goûtait avec le Chaperon, une serviette autour du cou. « Je ne me souvenais pas qu'il était si bien élevé », {dit_parent}. À la page suivante, une petite maison de paille attendait au bord d'un pré.",
      scene:
        "CLOSE shot in the child's bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a tiny clay pot of butter on the blue duvet; {parent}'s hand rests on the open old storybook, whose page shows a grey wolf with a napkin round his neck sharing a cake with a little girl in a red cape (no letters), and in the corner of the next page a small straw house at the edge of a meadow; the pure white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
