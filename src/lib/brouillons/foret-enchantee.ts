import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-foret-enchantee",
  themeId: "foret-enchantee",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le cœur de la forêt",
  ritournelle: "« Toc, toc, toc, la forêt, ouvre-toi ! »",
  resume:
    "Pendant la promenade, {prenom} ramasse des trésors : une plume, une pomme de pin, un gland tout brillant… Puis {il} frappe à une toute petite porte, au pied d'un vieux chêne. De l'autre côté, la forêt chuchote, et sa clairière magique est en train de s'éteindre. Pour la sauver, il faudra résoudre une énigme !",
  faits:
    "La petite porte verte au pied du vieux chêne mène à la forêt enchantée. Pilou est une petite boule de mousse avec deux feuilles pour oreilles. Le gland brillant ramassé par {prenom} était le cœur de la forêt : {prenom} l'a rendu. Pilou lui a offert une feuille d'argent.",
  tenueHeros: "a cosy rust-red knitted jumper, navy corduroy trousers, small green rubber boots",
  reglesImage:
    "THE ORDINARY WOOD (pages 1, 2 and 10): an autumn wood in soft daylight, fallen leaves, a path, an old oak with a TINY green wooden door at its foot and a hazelnut doorknob. " +
    "THE ENCHANTED FOREST (pages 3 to 9): tall old trees leaning gently toward each other, mushrooms glowing like night-lights, lantern-flowers (tall flowers whose bell-shaped heads glow like small lanterns), soft mist; luminous and peaceful, never dark or scary. " +
    "THE ACORN: one shiny acorn with a little cap, softly glowing. THE SILVER LEAF: a small oak leaf made of shining silver. " +
    "Trees never have frightening faces: only the old hollow tree has two gentle eyes in its bark, and no mouth. The child's cuddly toy is the ONLY plush toy.",
  cast: [
    {
      nom: "Pilou",
      visuel:
        "MOSS CREATURE: a small round ball of soft green moss the size of a melon, two oak leaves for ears, two tiny shiny dark eyes and a small smile, tiny twig feet; rolls instead of walking; a living forest creature, never a plush toy.",
    },
    {
      nom: "Vieil Arbre",
      visuel:
        "TREE: a huge ancient oak with a wide hollow in its trunk, deep wrinkled bark covered in moss, and two gentle sleepy eyes in the bark above the hollow; kind, never scary, no mouth, no arms.",
    },
  ],
  couverture:
    "Book cover, medium shot: in an enchanted forest clearing full of glowing mushrooms and lantern-flowers, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in both arms against the chest (the ONLY plush toy in the picture), with a face full of wonder; at {prenom}'s feet, Pilou, a small round ball of green moss with two oak leaves for ears; tall gentle trees lean over them; calm misty sky between the treetops in the upper third for the title.",
  pages: [
    {
      texte:
        "Cet après-midi-là, {prenom} se promenait dans le bois avec {parent} et {son_doudou} {doudou}. {Il} ramassait des trésors : une plume, une pomme de pin, une feuille rouge… et un gland tout brillant, qu'{il} glissa au fond de sa poche.",
      scene:
        "An autumn wood in soft afternoon daylight: {prenom} crouches on the leafy path, picking up a shiny acorn, holding {doudou} in the other arm; a feather and a pine cone peek out of a jumper pocket; {parent} (seen from behind, face not shown) walks a little ahead on the path.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au pied d'un vieux chêne, il y avait une toute petite porte verte, avec une poignée en noisette. Pendant que {parent} refaisait son lacet, {prenom} frappa, juste pour voir : « Toc, toc, toc, la forêt, ouvre-toi ! » La porte grandit, grandit… jusqu'à être juste à sa taille.",
      scene:
        "At the foot of an old oak in the autumn wood: a tiny green wooden door with a hazelnut doorknob glows softly and grows; {prenom} knocks on it with one hand, {doudou} under the other arm, eyes wide; no other characters.",
    },
    {
      texte:
        "De l'autre côté, la forêt chuchotait. Les arbres se penchaient pour se dire des secrets : chhh, chhh. Des champignons s'allumaient comme des veilleuses. Et une petite boule de mousse, avec deux feuilles pour oreilles, roula jusqu'à ses pieds.",
      scene:
        "The enchanted forest: tall old trees leaning gently toward each other, mushrooms glowing like night-lights, soft mist; {prenom} steps through the little green door holding {doudou}, amazed; Pilou, a small round ball of green moss with two oak leaves for ears, rolls up to {prenom}'s feet.",
      presents: ["Pilou"],
    },
    {
      texte:
        "« Je m'appelle Pilou, dit-il tout bas. La clairière des lumières s'éteint ! Son cœur a disparu. » Autour d'un grand arbre creux, les fleurs-lanternes pâlissaient une à une. Plic… plic… À chaque plic, une lumière s'en allait.",
      scene:
        "A forest clearing around a huge hollow oak: the lantern-flowers are fading one by one, some already pale; Pilou, the small moss ball with oak-leaf ears, looks sad; {prenom}, holding {doudou}, looks around worried.",
      presents: ["Pilou"],
    },
    {
      texte:
        "Alors le vieil arbre ouvrit deux yeux d'écorce, très doux. « Pour rallumer la clairière, il faut retrouver mon cœur. Écoute bien : je suis petit et rond, je porte un chapeau, et dans mon ventre dort un arbre. Qui suis-je ? »",
      scene:
        "In the fading clearing: Vieil Arbre, the huge ancient oak with a wide hollow in its trunk, has opened two gentle sleepy eyes in its bark; {prenom} listens carefully, holding {doudou}; Pilou, the small moss ball, sits at {prenom}'s feet; nothing scary.",
      presents: ["Vieil Arbre", "Pilou"],
    },
    {
      texte:
        "{prenom} réfléchit très fort. « Un champignon ? » Non : les champignons n'ont pas d'arbre dans le ventre. « Pilou ? » Pilou rit si fort qu'il roula sur le dos, les feuilles en l'air. « Je n'ai pas de chapeau, moi ! »",
      scene:
        "In the clearing: Pilou, the small moss ball, rolls on his back laughing, his two oak-leaf ears in the air; {prenom} giggles, one finger on the chin, {doudou} under the other arm; a glowing mushroom nearby.",
      presents: ["Pilou"],
    },
    {
      texte:
        "{prenom} mit la main dans sa poche. Une plume, une feuille rouge… et quelque chose de petit, de rond, avec un chapeau. Le gland brillant ! Un gland, c'est un arbre qui dort. « C'est moi qui l'avais ramassé… »",
      scene:
        "Close-up in the clearing: {prenom} holds out an open palm with a shiny acorn glowing softly in it, surprised and a little embarrassed; Pilou, the small moss ball, looks up at the acorn with sparkling eyes; {doudou} under {prenom}'s other arm.",
      presents: ["Pilou"],
    },
    {
      texte:
        "{prenom} s'approcha de l'arbre creux et frappa trois fois. « Toc, toc, toc, la forêt, ouvre-toi ! » Le creux s'ouvrit comme une main. Tout doucement, {prenom} y déposa le gland.",
      scene:
        "At the trunk of Vieil Arbre, the huge ancient oak with gentle eyes in its bark: the hollow opens like a cupped hand; {prenom} gently places the glowing acorn inside with both hands; {doudou} sits among the roots beside {prenom}.",
      presents: ["Vieil Arbre"],
    },
    {
      texte:
        "Tic… tic… tic… Une lumière douce courut dans les racines, dans les branches, dans toutes les fleurs-lanternes. La clairière s'alluma d'un coup ! Les arbres chuchotèrent un grand merci : chhhhhh. Pilou fit dix roulades de joie.",
      scene:
        "The whole clearing lights up with soft glowing light running through the roots and branches and into all the lantern-flowers; {prenom} opens both arms with joy, holding {doudou}; Pilou, the small moss ball, tumbles happily in the grass.",
      presents: ["Pilou"],
    },
    {
      texte:
        "Pilou offrit à {prenom} une feuille d'argent, pour se souvenir. « Toc, toc, toc, la forêt, ouvre-toi ! » Hop ! {prenom} était de retour sous le vieux chêne. {parent} finissait juste son lacet. « Tu as trouvé des trésors ? »",
      scene:
        "Back in the ordinary autumn wood in soft daylight: {prenom} stands by the old oak holding a small shining silver leaf and {doudou}, with a secret smile; the tiny green door at the foot of the oak is closed again; {parent} (seen from behind, face not shown) bends to tie a shoelace.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Le soir, la feuille d'argent brillait sur la table de nuit, comme un petit bout de lune. {prenom} serra {doudou} contre sa joue. Le plus beau trésor de la journée, {il} l'avait rendu à la forêt. « Bonne nuit, Pilou… »",
      scene:
        "A cosy bedroom at night in soft lamplight: {prenom} falls asleep in bed under the duvet pulled up to the chin (no clothes visible), with {doudou} against the cheek; on the bedside table, a small silver leaf shines softly; through the window, the dark-blue edge of the wood with one tiny light twinkling among the trees; no other characters.",
    },
  ],
  passages: {},
};
