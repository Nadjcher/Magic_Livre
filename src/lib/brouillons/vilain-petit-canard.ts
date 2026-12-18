import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-vilain-petit-canard",
  themeId: "vilain-petit-canard",
  episode: 9,
  objet: "un bout de coquille d'œuf",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le vilain petit canard",
  ritournelle: "« Pas pareil… et c'est très bien ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, le printemps a disparu des dernières pages : le petit canard gris va rester seul dans l'hiver pour toujours ! Avec son crayon blanc et {doudou}, {prenom} entre dans le conte pour le défendre, traverser l'hiver avec lui… et faire revenir le printemps.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. Le soleil qui a fait fondre l'hiver du conte a été dessiné par {prenom}. Le caneton gris que tout le monde trouvait laid est devenu un cygne. {prenom} a rapporté un bout de la coquille du gros œuf.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE GREY DUCKLING (Caneton) and THE SWAN (Cygne) are the same bird: up to page 8 it is ALWAYS the big clumsy fluffy dark-grey duckling with big flat feet, never white; from page 9 on it is the young white swan. " +
    "The three yellow ducklings are always small, bright yellow and much smaller than the grey duckling. " +
    "Places: a farm pond with tall reeds and water lilies, a red wooden barn; then a quiet marsh; in winter, snow and a frozen pond under a pale white sky; in spring, apple trees in blossom around a big clear lake. " +
    "THE SUN drawn by the child: a lumpy round sun with crooked rays. " +
    "Nothing frightening: no hunters, no dogs, no fox; the farm animals tease but are never mean-looking; nobody is ever hurt.",
  cast: [
    {
      nom: "Caneton",
      visuel:
        "DUCKLING: a big clumsy duckling, bigger than the yellow ducklings, ruffled fluffy dark-grey down, a slightly long neck, big flat dark-grey feet, a dark beak, shy kind eyes; never yellow, never white.",
    },
    {
      nom: "Canetons",
      visuel:
        "THREE DUCKLINGS: three small fluffy bright-yellow ducklings with orange beaks, cheeky and giggling, each much smaller than the grey duckling.",
    },
    {
      nom: "Cane",
      visuel:
        "DUCK: the mother duck, a plump brown farm duck with speckled brown feathers, an orange beak and a gentle face.",
    },
    {
      nom: "Cygne",
      visuel:
        "SWAN: a young graceful swan with pure white feathers, a long curved neck, an orange beak with a black base, kind dark eyes; this is the grey duckling grown up.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on the grassy bank of a sunny pond full of reeds and water lilies, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); at {prenom}'s feet stands the Caneton, a big clumsy fluffy dark-grey duckling with big flat feet, looking up at {prenom} lovingly; in the still water in front of them, the duckling's reflection is a graceful white swan; soft spring light; calm pale-blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. Sur la page, une cane couvait ses œufs au bord d'un étang, au milieu des roseaux. Trois petits œufs… et un gros, gros comme un melon ! {prenom} se blottit contre {son_doudou} {doudou}. Sur la table de nuit, le crayon blanc attendait, comme toujours.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a brown mother duck sitting on a nest in the reeds with three small eggs and one huge egg (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Crac, crac, crac ! Trois canetons jaunes sortirent de leurs coquilles. Le gros œuf, lui, ne bougeait pas. Puis {prenom} remarqua quelque chose : les dernières pages du livre étaient toutes blanches, froides comme de la neige. Le printemps avait disparu du conte ! « Sans printemps, l'hiver ne finira jamais », chuchota {prenom}.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, three little yellow ducklings among broken eggshells next to one huge unhatched egg; the last pages of the book, fanned out at the edge, are blank white and covered with a thin frost; {prenom}'s small hand lifts the corner of a frosty page; no plush toy in this picture; warm lamplight.",
    },
    {
      texte:
        "{parent} descendit fermer les volets. {prenom} prit le crayon blanc et toucha le gros œuf, tout doucement. Toc, toc. Hop ! {Il} glissa dans le livre, {doudou} sous le bras. Ça sentait la menthe d'eau et la vase tiède. Et soudain, juste devant ses pieds… CRAC !",
      scene:
        "Inside the storybook: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly among tall reeds at the edge of a sunny farm pond, eyes wide; right in front of {prenom}'s slippers, a huge egg in a nest of straw cracks open with a zigzag crack; sparkles of light still floating around {prenom}; no other characters.",
    },
    {
      texte:
        "Du gros œuf sortit un caneton gris, tout ébouriffé, avec de grandes pattes plates. Il regarda {prenom} et cria : « Maman ? » {prenom} éclata de rire. « Non, moi, c'est {prenom} ! » Mais déjà, les canetons jaunes se moquaient : « Coin, coin ! Qu'il est grand ! Qu'il est gris ! Qu'il est laid ! »",
      scene:
        "By the farm pond: the Caneton, a big clumsy fluffy dark-grey duckling with big flat feet, stands among broken eggshell pieces, looking up adoringly at {prenom}, who crouches and laughs; a little further, the three small bright-yellow Canetons giggle behind their wings; {doudou} sits in the grass beside {prenom}; sunny morning.",
      presents: ["Caneton", "Canetons"],
    },
    {
      texte:
        "Le caneton gris cacha sa tête sous son aile. Alors {prenom} mit les poings sur les hanches. « Il n'est pas laid ! Il est différent. Pas pareil… et c'est très bien ! » La cane hocha la tête : « Et il nage mieux que vous tous ! » Plouf ! Le caneton gris glissa sur l'étang et, pour la première fois, il releva le bec.",
      scene:
        "On the bank of the farm pond: {prenom} stands with both fists on the hips, defending the Caneton, a big fluffy dark-grey duckling, who swims proudly on the water with his beak up; the Cane, a plump brown mother duck, nods approvingly beside {prenom}; {doudou} sits in the grass next to {prenom}; reeds and water lilies; bright day.",
      presents: ["Caneton", "Cane"],
    },
    {
      texte:
        "Mais à la ferme, on se moquait encore. Les poules caquetaient, le dindon gonflait ses plumes : glouglou ! Un matin, le caneton gris s'enfuit vers le marais, et {prenom} le suivit. À l'automne, de grands oiseaux blancs passèrent dans le ciel. « Qu'ils sont beaux, souffla le caneton. Moi, je ne serai jamais comme eux. »",
      scene:
        "A quiet marsh in autumn with golden reeds and red leaves: {prenom} and the Caneton, a big fluffy dark-grey duckling, sit side by side on a mossy log, both looking up at a flight of white swans far away in the pale sky; {prenom} holds {doudou} in one arm; a gentle melancholic but warm light.",
      presents: ["Caneton"],
    },
    {
      texte:
        "Puis l'hiver arriva. Il neigea, neigea, et l'étang devint dur comme une assiette. Crrrr… La glace se referma autour des pattes du caneton. Il grelottait, coincé. {prenom} tapa sur la glace : rien à faire. Le ciel était tout blanc, sans soleil. Alors {prenom} leva son crayon et dessina, tout là-haut, un grand rond. [[soleil]]",
      scene:
        "A snowy winter marsh under a pale white sky: the Caneton, a big fluffy dark-grey duckling, is stuck with his feet in the ice of a frozen pond, shivering; {prenom} stands on the snowy bank and reaches up high with a pure white pencil, drawing a lumpy round sun with crooked rays as a shaky white outline in the sky; no plush toy in this picture; soft bright snow light, nothing scary.",
      presents: ["Caneton"],
    },
    {
      texte:
        "Le trait frémit, se gonfla… et le soleil devint vrai ! Plic, ploc, la glace fondit. Les bourgeons éclatèrent, les pommiers se couvrirent de fleurs. Page après page, le printemps revenait dans le livre. Le caneton déplia ses ailes : elles étaient devenues grandes et fortes. Frrrout ! Il s'envola vers le grand lac, et {prenom} courut derrière lui.",
      scene:
        "The drawn sun has become real, a lumpy round sun with crooked rays glowing golden in the sky; the snow melts into puddles, apple trees burst into pink and white blossom; the Caneton, the big dark-grey duckling, spreads surprisingly large strong wings and takes off over the melting pond; {prenom} runs after him laughing, {doudou} under one arm; joyful spring light.",
      presents: ["Caneton"],
    },
    {
      texte:
        "Sur le lac nageaient les grands oiseaux blancs. « Ils vont se moquer de moi », murmura le caneton en baissant la tête vers l'eau. Et dans l'eau, il vit… un cygne. Un cygne tout blanc, au long cou. C'était lui ! « Pas pareil… et c'est très bien ! » cria {prenom}. Les cygnes s'inclinèrent pour lui dire bonjour.",
      scene:
        "A big clear lake in spring surrounded by blossoming apple trees: the Cygne, a young pure-white swan with a long curved neck, bends his head toward the still water and discovers his own white reflection, amazed; {prenom} stands on the grassy bank, arms raised in joy, {doudou} in the grass beside; two other white swans glide far away in the background, bowing their necks; bright gentle light.",
      presents: ["Cygne"],
    },
    {
      texte:
        "Le jeune cygne nagea jusqu'à {prenom}. Sous son aile, il avait gardé un bout de la coquille du gros œuf. Il le posa dans sa main. « Tu m'as défendu quand j'étais tout gris. » Puis il redressa son long cou et dit, très fier : « Pas pareil… et c'est très bien ! »",
      scene:
        "At the edge of the spring lake: the Cygne, a young pure-white swan with a long curved neck, gently places a small piece of white eggshell in {prenom}'s open hand; {prenom} kneels on the grass, touched, {doudou} tucked under one arm; blossom petals float on the water; warm golden light.",
      presents: ["Cygne"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, un bout de coquille au creux de la main. {parent} revint et regarda la dernière page : un cygne blanc glissait sur un lac en fleurs. « Il est encore plus beau que dans mon souvenir », {dit_parent}. À la page suivante, un âne, un chien, un chat et un coq marchaient en file sur une route.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a small piece of white eggshell in one hand; {parent}'s hand rests on the open old storybook, whose page shows a white swan on a lake among blossoming trees, and in the corner of the next page a donkey, a dog, a cat and a rooster walk in single file along a road (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    soleil: {
      consigne:
        "Une seule phrase : le soleil dessiné sort un peu de travers, et ses rayons rappellent drôlement ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Ses rayons ».",
      defaut: "Ses rayons partaient dans tous les sens, comme des moustaches de chat.",
      motsMax: 14,
    },
  },
};
