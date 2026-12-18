import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-livre-jungle",
  themeId: "livre-jungle",
  episode: 16,
  objet: "une plume de paon",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} dans le Livre de la jungle",
  ritournelle: "« Nous sommes du même sang, toi et moi ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, la lune a disparu du ciel de la jungle : sans pleine lune, pas de grand conseil, et Mowgli ne pourra jamais entrer dans la meute des loups ! Avec son crayon blanc et {doudou}, {prenom} entre dans le conte, apprend les Maîtres Mots avec Baloo… et rallume la lune.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. La pleine lune au-dessus du Rocher du Conseil a été dessinée par {prenom}. Baloo a appris à {prenom} les Maîtres Mots : « Nous sommes du même sang, toi et moi ! » Shere Khan, le tigre, a incliné la tête devant {prenom} et s'en est allé. Mowgli fait partie de la meute, et il a donné à {prenom} une plume de paon.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " Kipling's jungle only, never the look of any animated film: tall trees, lianas, ferns, a river, and the Council Rock, a wide flat grey rock on a hilltop. " +
    "THE WOLF PACK: ordinary grey wolves, gentle and calm, sitting in a circle, never snarling. All the animals are real animals: they walk on four legs and wear no clothes. " +
    "THE MOON: absent from the sky on pages 2 to 5 (a dark-blue sky with only stars); from page 6 on, a huge round silver full moon drawn by the child. Night scenes in luminous moonlit blue, never black. " +
    "No monkeys, no orangutan, no king of any kind, no vultures, no snake, no fire, no village. Nobody is ever hurt or eaten; nothing scary; no teeth or claws shown.",
  cast: [
    {
      nom: "Mowgli",
      visuel:
        "HUMAN BOY: a slim little Indian boy a bit older than the hero, warm brown skin, long tangled black hair down to the shoulders, bare feet, a simple undyed beige cloth tunic tied with a cord; quick, laughing and wild; never a red loincloth, never a bowl haircut.",
    },
    {
      nom: "Baloo",
      visuel:
        "BEAR: a big sleepy BROWN bear with shaggy dark-brown fur, a pale cream muzzle and a pale V-shaped mark on the chest, small wise eyes; slow and patient like an old teacher; never grey or blue, never dancing.",
    },
    {
      nom: "Bagheera",
      visuel:
        "BLACK PANTHER: a sleek black panther with glossy fur where faint dark spots show in the light, yellow-green eyes, a tiny bare patch under the chin; calm, gentle and graceful; never shows teeth or claws.",
    },
    {
      nom: "Akela",
      visuel:
        "WOLF: Akela, the great grey lone wolf who leads the pack, big and strong with a thick silvery-grey coat and wise amber eyes; calm and dignified.",
    },
    {
      nom: "Shere Khan",
      visuel:
        "TIGER: a big proud Bengal tiger with orange fur and black stripes, limping slightly on one front paw, head held high; proud more than scary, mouth always closed, never shows teeth or claws.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on a big flat rock in a lush moonlit jungle, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} sits Bagheera, a sleek gentle black panther with yellow-green eyes, looking up at {prenom} kindly; giant leaves and lianas around them; a huge round silver full moon and a calm luminous blue night sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. « C'est l'histoire de Mowgli, un petit d'homme élevé par les loups », {dit_parent}. Sur la page, un petit garçon jouait avec des louveteaux devant une grotte. {prenom} se blottit contre {son_doudou} {doudou}. Le crayon blanc attendait sur la table de nuit.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a little boy playing with wolf cubs in front of a cave in the jungle (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Cette nuit-là, Mowgli devait être présenté à la meute, au grand conseil, sur le Rocher. Mais le conseil n'a lieu qu'à la pleine lune… et la lune avait disparu du ciel ! « Alors Mowgli n'aura jamais de famille ? » chuchota {prenom}. Le bord de la page pâlissait, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a dark-blue jungle night sky with stars but NO moon above a wide flat rock on a hill, a little boy sitting sadly among grey wolves; the edges of the page are pale and faded; {prenom}'s small hand points at the empty sky; no plush toy in this picture; warm lamplight; no letters on the page.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha le ciel tout noir de la page. Hop ! {prenom} glissa dans la jungle, {doudou} sous le bras. Ça sentait la terre mouillée et les fleurs de la nuit. Un garçon aux cheveux tout emmêlés sauta d'une liane : « Toi aussi, tu es un petit d'homme ? »",
      scene:
        "Inside the storybook, a lush jungle at night in luminous moonless blue light with stars: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly among giant leaves, eyes wide with wonder; Mowgli, a slim little boy with long tangled black hair and a beige tunic, swings down from a liana, curious and laughing; fireflies glow around them.",
      presents: ["Mowgli"],
    },
    {
      texte:
        "C'était Mowgli ! Il emmena {prenom} chez Baloo, le gros ours brun qui enseigne la loi de la jungle. « Pour être en sécurité ici, il faut connaître les Maîtres Mots, dit Baloo. Répétez ! » Ils crièrent ensemble : « Nous sommes du même sang, toi et moi ! » Puis en langue d'oiseau, cui-cui, et en langue de serpent, ssss !",
      scene:
        "In a jungle clearing in luminous blue night light: Baloo, a big shaggy brown bear with a cream muzzle, sits like an old teacher and raises one big paw; in front of him, Mowgli, the slim little boy with long tangled black hair, and {prenom}, holding {doudou}, shout together with their hands around their mouths, laughing; stars in a dark-blue sky with no moon.",
      presents: ["Baloo", "Mowgli"],
    },
    {
      texte:
        "Une panthère noire glissa d'une branche, sans un bruit : Bagheera. Sa voix était douce comme du miel. « Ce soir, Mowgli doit aller au conseil. Mais sans pleine lune, pas de conseil. » Mowgli baissa la tête. Tout là-haut, le ciel restait noir. Alors {prenom} regarda son crayon blanc.",
      scene:
        "In the jungle at night in luminous blue light: Bagheera, a sleek black panther with yellow-green eyes, slides down gracefully from a thick branch; Mowgli, the slim little boy with long tangled black hair, looks down sadly; {prenom}, holding {doudou} in one arm, looks thoughtfully at the pure white pencil in the other hand; the sky above the trees has stars but no moon.",
      presents: ["Bagheera", "Mowgli"],
    },
    {
      texte:
        "{prenom} grimpa sur un gros rocher. Sur le ciel noir, {il} dessina un grand rond, bien rond. [[lune]] Le trait frémit, se gonfla… et la lune devint vraie ! Toute la jungle s'alluma d'argent. Au loin, les loups levèrent le museau : AOUUUH ! C'était l'heure du conseil.",
      scene:
        "On top of a big rock in the jungle at night: {prenom} stands on tiptoe and draws a huge round circle on the dark sky with a pure white pencil; the circle glows and turns into a huge round silver full moon, lighting up the whole jungle in silver; below the rock, Mowgli, the slim little boy with long tangled black hair, gazes up with his mouth open in wonder; {doudou} sits on the rock beside {prenom}.",
      presents: ["Mowgli"],
    },
    {
      texte:
        "Sur le Rocher du Conseil, les loups étaient assis en rond. Akela, le grand loup gris, dit : « Regardez bien, ô loups ! » Mowgli s'avança, un peu tremblant. Alors, dans l'ombre, une grosse voix gronda : « Ce petit d'homme est à moi ! » C'était Shere Khan, le tigre.",
      scene:
        "The Council Rock, a wide flat grey rock on a hilltop under a huge round silver full moon: Akela, a big silvery-grey wolf with amber eyes, sits on the highest stone, calm and dignified; a few ordinary grey wolves sit in a circle; Mowgli, the slim little boy with long tangled black hair, steps forward shyly into the moonlight; {prenom} stands at the edge of the circle hugging {doudou}; luminous moonlit blue.",
      presents: ["Akela", "Mowgli"],
    },
    {
      texte:
        "Baloo parla pour Mowgli, Bagheera aussi. Mais Shere Khan sortit de l'ombre, la queue battante. Alors {prenom} fit un pas en avant, serra {doudou} et dit bien fort : « Nous sommes du même sang, toi et moi ! » Le tigre s'arrêta net. Personne ne lui avait jamais dit ça.",
      scene:
        "On the Council Rock under a huge round silver full moon: Shere Khan, a big proud orange-and-black striped tiger limping slightly on one front paw, stops short, ears up, surprised, mouth closed; in front of him {prenom} stands bravely, hugging {doudou} and speaking clearly; the moonlight shines on {prenom}; nothing scary; luminous moonlit blue.",
      presents: ["Shere Khan"],
    },
    {
      texte:
        "Shere Khan regarda la lune, puis {prenom}. « Un petit d'homme qui allume la lune… » Il inclina sa grosse tête, très fier, et repartit dans la nuit. Les loups hurlèrent de joie : AOUUUH ! Mowgli faisait partie de la meute. Il serra la main {de_prenom} : « Nous sommes du même sang, toi et moi ! »",
      scene:
        "On the Council Rock under a huge round silver full moon: Mowgli, the slim little boy with long tangled black hair, shakes hands with {prenom}, both beaming; around them a few grey wolves raise their muzzles to the moon, howling joyfully; far away at the edge of the jungle, the striped tail of a tiger disappears among the ferns; {doudou} under {prenom}'s arm; luminous moonlit blue.",
      presents: ["Mowgli"],
    },
    {
      texte:
        "Avant le matin, Mowgli et {prenom} se baignèrent dans la rivière, sous la lune. PLOUF ! Baloo leur trouva du miel sauvage. Miam ! Puis Mowgli ramassa une longue plume de paon, bleue et verte, avec un œil doré au bout. « Pour toi, {mon frère|ma sœur} de la jungle. »",
      scene:
        "By a jungle river shining under a huge round silver full moon: Mowgli, the slim little boy with long tangled black hair, still dripping from the river, holds out a long blue-and-green peacock feather to {prenom}; {prenom} takes it with one hand, {doudou} under the other arm; Baloo, the big shaggy brown bear, sits on the riverbank licking honey from his paw; luminous moonlit blue.",
      presents: ["Mowgli", "Baloo"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, une plume de paon sur la couette. {parent} revint et regarda la page : une grosse lune ronde brillait au-dessus du Rocher. « Je ne me souvenais pas qu'elle était si belle », {dit_parent}. À la page suivante, une flèche était plantée dans un grand chêne.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a long blue-and-green peacock feather on the duvet; {parent}'s hand rests on the open old storybook, whose page shows a big round full moon above a flat rock with wolves, and in the corner of the next page an arrow stuck in the trunk of a big oak tree (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    lune: {
      consigne:
        "Une seule phrase : la lune dessinée a un petit détail (une forme, une tache, un éclat) qui rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Elle avait ».",
      defaut: "Elle avait une petite tache ronde, comme une miette de biscuit.",
      motsMax: 16,
    },
  },
};
