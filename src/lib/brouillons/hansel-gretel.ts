import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-hansel-gretel",
  themeId: "hansel-gretel",
  episode: 8,
  objet: "un petit cœur en pain d'épices",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et la maison en pain d'épices",
  ritournelle: "« Grignoti, grignota, qui grignote ma maison ? »",
  resume:
    "Dans le vieux livre de contes de {parent}, Hansel et Gretel sont perdus dans la forêt, et l'oiseau blanc qui devait leur montrer le chemin a disparu ! Avec son crayon blanc et {doudou}, {prenom} entre dans le conte, dessine un oiseau tout neuf… et découvre une maison en pain d'épices, où vit une vieille dame bien seule.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. L'oiseau blanc qui guide Hansel et Gretel a été dessiné par {prenom}. La vieille dame de la maison en pain d'épices n'est pas une sorcière : c'est une confiseuse qui était seule et n'y voyait plus. {prenom} lui a dessiné des lunettes, et maintenant l'oiseau blanc lui amène des enfants tous les jours. Elle a donné à {prenom} un petit cœur en pain d'épices.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE WHITE BIRD drawn by the child: always the same small round snow-white songbird with a little tuft on its head. " +
    "THE GINGERBREAD HOUSE: a cosy little cottage with walls of gingerbread, a roof of gingerbread biscuits, windows of clear pink and white barley sugar, a chocolate door and a chimney; candies on the walls. " +
    "THE OLD LADY is a sweet-maker, NEVER a witch: no pointed hat, no black clothes, no hooked nose, no broom, no cauldron, no cage; never a big oven. " +
    "Before the child draws them (pages 8 and 9) she has NO glasses and squints; from page 10 on she wears round, slightly crooked glasses with white frames. " +
    "The forest: tall friendly fir trees, moss and mushrooms, soft daylight between the trunks; deep but never dark or frightening.",
  cast: [
    {
      nom: "Hansel",
      visuel:
        "HUMAN BOY: a slim boy a little older and taller than the hero, messy straw-blond hair, a patched brown woollen jacket, short green trousers, worn boots; never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Gretel",
      visuel:
        "HUMAN GIRL: a little girl about the hero's height, two long blond braids, a red-and-white checked dress with a white apron and a small brown shawl; clearly a girl, never in pyjamas, never looks like the hero.",
    },
    {
      nom: "Confiseuse",
      visuel:
        "HUMAN OLD WOMAN: a tiny round kind old lady, no taller than the hero, rosy wrinkled cheeks, white hair in a bun tied with a pink ribbon, a lilac dress and a pink apron dusted with sugar; sweet and gentle, never a witch, never scary.",
    },
    {
      nom: "Oiseau",
      visuel:
        "BIRD: a small round snow-white songbird with a little tuft of feathers on its head, black bead eyes and a tiny yellow beak; a real living bird, never a toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny forest clearing, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); a small round snow-white bird with a little tuft perches on {prenom}'s other hand; behind {prenom}, a cosy little gingerbread house with a biscuit roof, barley-sugar windows, a chocolate door and candies on the walls; tall friendly fir trees around; calm soft sky between the treetops in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes, à la page de la maison au toit en pain d'épices. « C'est l'histoire de Hansel et Gretel », {dit_parent}. Les enfants du bûcheron s'étaient perdus en ramassant du bois. La première fois, les petits cailloux blancs de Hansel les avaient ramenés chez eux. {prenom} se blottit contre {son_doudou} {doudou}.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a little house with a gingerbread roof among fir trees (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais cette fois, Hansel avait semé des miettes de pain, et les oiseaux avaient tout picoré. Les deux enfants étaient perdus dans la forêt profonde. Sur la branche où, dans le conte, un oiseau blanc devait chanter pour les guider… il n'y avait plus rien. Et le bord de la page commençait à pâlir.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a boy and a little girl with blond braids sit holding hands under a tall fir tree in a deep forest; a few birds fly away from a path with no crumbs left; above them, an empty branch; the edges of the page are pale and faded; {prenom}'s small hand points at the empty branch; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} toucha la branche vide avec le crayon blanc. Hop ! {prenom} glissa dans la forêt du livre, {doudou} sous le bras. Ça sentait la mousse, les champignons et, tout au loin… la vanille ?",
      scene:
        "Inside the storybook: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly on thick moss in a forest of tall friendly fir trees, sniffing the air with curiosity; soft daylight between the trunks; mushrooms around; sparkles of light still floating around {prenom}; no other characters.",
    },
    {
      texte:
        "Sous un grand sapin, Gretel essuyait ses larmes, et Hansel lui tenait la main. « Les oiseaux ont mangé nos miettes, dit Hansel. On ne retrouvera jamais le chemin. » {prenom} regarda la branche vide, puis son crayon blanc. « Il vous faut un guide. Et moi, je sais dessiner. »",
      scene:
        "Under a tall fir tree in the forest: Gretel, a little HUMAN GIRL with two blond braids and a red-and-white checked dress, wipes her tears; Hansel, a slim boy with messy straw-blond hair and a patched brown jacket, holds her hand bravely; {prenom} stands facing them, holding up a pure white pencil with a kind confident smile; {doudou} sits on the moss beside {prenom}; an empty branch above them.",
      presents: ["Hansel", "Gretel"],
    },
    {
      texte:
        "{prenom} dessina un oiseau sur la branche : un bec, deux ailes, une queue en éventail. [[oiseau]] Le trait frémit, se gonfla… et l'oiseau ouvrit les yeux ! Il était blanc comme la neige. « Tirili, tirili ! » chanta-t-il. Et il s'envola de branche en branche, pour montrer le chemin.",
      scene:
        "In the forest: {prenom} stands on tiptoe and draws a little bird on a low fir branch with a pure white pencil; the drawn bird glows golden as it becomes a real small round snow-white songbird with a little tuft, opening its wings to sing; {doudou} sits on the moss beside {prenom}; soft daylight between the trees.",
      presents: ["Oiseau"],
    },
    {
      texte:
        "Ils suivirent l'oiseau blanc à travers la forêt profonde. L'odeur de vanille devenait de plus en plus forte. Et dans une clairière, ils la virent : une maison en pain d'épices ! Le toit était en biscuit, les fenêtres en sucre d'orge, et la porte en chocolat. « Oh ! » firent les trois enfants.",
      scene:
        "A sunny forest clearing: a cosy little gingerbread house with a biscuit roof, pink and white barley-sugar windows, a chocolate door and candies on the walls; in the foreground, seen from behind, {prenom} (holding {doudou}), Hansel (messy straw-blond hair, patched brown jacket) and Gretel (two blond braids, red-and-white checked dress) stand side by side, amazed; no bird in this picture.",
      presents: ["Hansel", "Gretel"],
    },
    {
      texte:
        "Hansel croqua un bout de toit, Gretel lécha une fenêtre. CROC, CROC ! Une petite voix sortit de la maison : « Grignoti, grignota, qui grignote ma maison ? » « C'est le vent ! » répondit {prenom}, en pouffant. Les trois enfants se cachèrent en riant, et la voix redemanda : « Grignoti, grignota, qui grignote ma maison ? »",
      scene:
        "Next to the gingerbread house: Hansel (messy straw-blond hair, patched brown jacket) bites into a piece of biscuit roof, Gretel (two blond braids, red-and-white checked dress) licks a pink barley-sugar window; {prenom} giggles behind a hand, {doudou} under one arm; crumbs everywhere; funny and joyful.",
      presents: ["Hansel", "Gretel"],
    },
    {
      texte:
        "La porte s'ouvrit. Une toute petite vieille dame sortit, le tablier plein de sucre. Elle plissait les yeux. « Bonjour, monsieur le buisson ! » dit-elle à un buisson. Les enfants pouffèrent. « Je n'y vois plus rien, soupira-t-elle. Je fais des bonbons pour les enfants… mais personne ne vient jamais. »",
      scene:
        "At the chocolate door of the gingerbread house: the Confiseuse, a tiny round old lady with a white bun and a pink apron dusted with sugar, NO glasses, squints and politely greets a round green bush as if it were a person; {prenom}, holding {doudou}, watches with a hand over the mouth, trying not to laugh; funny and tender.",
      presents: ["Confiseuse"],
    },
    {
      texte:
        "Elle les fit entrer et servit du lait, des crêpes au sucre, des pommes et des noix. Mais ses sucres d'orge étaient tout de travers. {prenom} eut une idée. {Il} prit son crayon et dessina deux ronds, un petit pont, deux branches. Le trait frémit, se gonfla… et devint une vraie paire de lunettes !",
      scene:
        "Inside the cosy gingerbread kitchen: at a wooden table with milk, pancakes, apples and nuts, {prenom} draws a pair of round glasses on the table with a pure white pencil, the drawing glowing golden as it becomes real; the Confiseuse, a tiny round old lady with a white bun and a pink apron, NO glasses yet, leans in squinting with curiosity; {doudou} sits on a chair next to {prenom}; crooked candy canes on a plate.",
      presents: ["Confiseuse"],
    },
    {
      texte:
        "La vieille dame posa les lunettes sur son nez. « Oh ! Je vois vos joues ! Vos tresses ! Et toi, {prenom}, tu as du sucre au bout du nez ! » Elle rit, rit, et ses yeux brillaient. L'oiseau blanc se posa sur son épaule. Maintenant, chaque jour, il lui amènerait des enfants.",
      scene:
        "In the gingerbread kitchen: the Confiseuse, a tiny round old lady with a white bun and a pink apron, now wears round slightly crooked white-framed glasses and laughs with delight, gently touching the tip of {prenom}'s nose, which has a little sugar on it; the small snow-white bird with a tuft sits on her shoulder; {prenom} laughs, holding {doudou}; warm golden light.",
      presents: ["Confiseuse", "Oiseau"],
    },
    {
      texte:
        "On fit des biscuits tout l'après-midi. Et chaque fois qu'un enfant croquait, la vieille dame criait en riant : « Grignoti, grignota, qui grignote ma maison ? » Puis l'oiseau blanc ramena Hansel et Gretel chez leur papa, un panier de friandises au bras. Et la confiseuse glissa dans la main {de_prenom} un petit cœur en pain d'épices.",
      scene:
        "At the chocolate door of the gingerbread house in golden evening light: the Confiseuse, a tiny round old lady with a white bun, a pink apron and round white-framed glasses, places a small gingerbread heart in {prenom}'s open hand; {prenom} holds {doudou} in the other arm; behind them, two children walk away along a forest path, following a small white bird in the distance (tiny, seen from behind); warm and tender.",
      presents: ["Confiseuse"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue. Ça sentait encore la vanille, et un petit cœur en pain d'épices était posé sur la couette. {parent} revint et regarda la page : la vieille dame portait des lunettes. « Elles lui vont bien », {dit_parent}. À la page suivante, dans un nid, un œuf était plus gros que les autres.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a small gingerbread heart on the duvet; {parent}'s hand rests on the open old storybook, whose page shows a gingerbread house and a little old lady with round glasses waving (no letters), and in the corner of the next page a nest with one egg bigger than the others; the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    oiseau: {
      consigne:
        "Une seule phrase : l'oiseau dessiné sort avec un petit détail drôle ou tendre qui rappelle ce que l'enfant aime ou son doudou. Commence par « Il sortit ».",
      defaut: "Il sortit tout rond, avec une drôle de houppette sur la tête.",
      motsMax: 16,
    },
  },
};
