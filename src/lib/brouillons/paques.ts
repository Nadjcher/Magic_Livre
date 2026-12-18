import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-paques",
  themeId: "paques",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "La chasse aux œufs {de_prenom}",
  ritournelle: "« Ding, dong, petit œuf, où es-tu ? »",
  resume:
    "Le matin de Pâques, une petite cloche dorée tombe dans le jardin, toute essoufflée : elle a perdu ses œufs en route ! Avec {doudou}, {prenom} part à leur recherche. Il suffit de dire la formule… et les œufs répondent : ding !",
  faits:
    "Le matin de Pâques, {prenom} a retrouvé les œufs perdus de la petite cloche : dans une tulipe, dans l'arrosoir et sous la haie, où un lapoussin (moitié poussin, moitié lapin) couvait le grand œuf doré. Dans l'œuf doré, il y avait plein de petits œufs : {prenom} les a partagés, et a volé avec la cloche au-dessus des jardins pour en donner à tous les enfants de la rue.",
  tenueHeros: "a light-green spring jumper with a small yellow flower, blue dungarees, yellow rubber boots",
  reglesImage:
    "THE SAME spring garden on every page: a green lawn, a bed of red and yellow tulips, a green metal watering can, a low green hedge, a cherry tree in pink blossom, a small white fence, the family house with a blue door. Sunny spring day, bright and fresh. " +
    "THE EGGS: shiny chocolate eggs wrapped in plain coloured foil (blue, pink, yellow, green), with no letters, no drawings; the big golden egg is twice as big as the others, shiny gold. The child's small wicker basket fills up page after page. " +
    "THE BELL: Cloche is a small golden bell with little white wings, the size of a teapot; only on the flying pages does it grow as big as an armchair, the child sitting safely on top, holding its pink ribbon, low above the gardens. " +
    "Lapoussin is a real living tiny creature, never a plush toy. Nothing scary.",
  cast: [
    {
      nom: "Cloche",
      visuel:
        "BELL: a small shiny golden bell the size of a teapot, with two little white feathered wings, a pink ribbon bow on top, two small round friendly eyes and a tiny smile on its golden body; it flies; never a person, never a plush toy.",
    },
    {
      nom: "Lapoussin",
      visuel:
        "CREATURE: a tiny fluffy pale-yellow chick, the size of a teacup, with two long soft white rabbit ears, a little white pompom tail, round black eyes and a small orange beak; a real living creature, never a plush toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny spring garden full of red and yellow tulips and a cherry tree in pink blossom, {prenom} stands in a three-quarter view facing the viewer with a delighted smile, a small wicker basket full of shiny foil-wrapped eggs on one arm and {doudou} held in the other arm (the ONLY plush toy); beside {prenom} flies Cloche, a small shiny golden bell with little white wings and a pink ribbon bow; a calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "C'était le matin de Pâques. {prenom} courut au jardin avec son panier et {doudou}. Ding… dong… Une petite cloche dorée tomba dans les tulipes, toute essoufflée !",
      scene:
        "A sunny spring garden in the morning: {prenom} runs across the green lawn with a small empty wicker basket in one hand and {doudou} in the other arm, eyes wide; in the tulip bed, Cloche, a small shiny golden bell with little white wings and a pink ribbon bow, lands with a bump, out of breath; cherry tree in pink blossom; bright morning light.",
      presents: ["Cloche"],
    },
    {
      texte:
        "« Oh là là ! soupira la cloche. J'ai volé trop vite, et tous mes œufs sont tombés dans le jardin. Sans eux, pas d'œufs pour les enfants de la rue ! »",
      scene:
        "In the tulip bed: Cloche, the little golden bell with white wings, looks sad with one tiny tear; {prenom} kneels close to listen, the empty wicker basket on the grass and {doudou} sitting right next to {prenom}; sunny garden, the low hedge and the watering can in the background.",
      presents: ["Cloche"],
    },
    {
      texte:
        "« Je vais les trouver ! » dit {prenom}. « Dis la formule », souffla la cloche. {prenom} cria : « Ding, dong, petit œuf, où es-tu ? » Dans les fleurs, quelque chose fit : ding !",
      scene:
        "{prenom} stands in the middle of the garden, hands cupped around the mouth, calling out loud; the wicker basket at the feet with {doudou} sitting beside it; Cloche, the little golden bell, hovers next to {prenom} flapping its white wings; among the tulips, a tiny golden sparkle shines; sunny.",
      presents: ["Cloche"],
    },
    {
      texte:
        "Dans une tulipe rouge, il y avait un œuf bleu… et une abeille qui dormait dessus ! Bzzz… {prenom} souffla tout doucement. L'abeille s'envola, et l'œuf sauta dans le panier.",
      scene:
        "Close-up in the tulip bed: {prenom} crouches and gently blows toward a big red tulip where a shiny blue foil egg is nestled, a sleepy fuzzy bumblebee lifting off from it; {doudou} sits on the grass right next to {prenom}; the wicker basket nearby; soft morning light; no other characters.",
      presents: [],
    },
    {
      texte:
        "« Ding, dong, petit œuf, où es-tu ? » Glou, glou, ding ! Ça venait de l'arrosoir. Un œuf rose flottait dedans, comme un petit canard. {prenom} le pêcha, splash !",
      scene:
        "By the green metal watering can full of water: {prenom} reaches in with one hand, laughing, and fishes out a shiny pink foil egg that floated like a little duck, a few drops splashing; {doudou} sits on the grass right next to {prenom}, beside the wicker basket holding the blue egg; Cloche, the little golden bell, hovers above, flapping happily.",
      presents: ["Cloche"],
    },
    {
      texte:
        "« Ding, dong, petit œuf, où es-tu ? » Cui-ding ! Sous la haie, un drôle d'animal couvait un gros œuf doré. Un poussin ? Un lapin ? Les deux : un lapoussin !",
      scene:
        "Under the low green hedge: Lapoussin, a tiny fluffy pale-yellow chick with long white rabbit ears and a white pompom tail, sits proudly on a big shiny golden egg twice its size; {prenom} crouches on hands and knees peeking under the hedge, amazed; {doudou} on the grass right next to {prenom}; dappled sunlight.",
      presents: ["Lapoussin"],
    },
    {
      texte:
        "« C'est mon œuf, je le couve ! » piailla le lapoussin. {prenom} réfléchit, puis dit tout doucement : « Et si on le partageait ? » Crac ! L'œuf doré s'ouvrit en deux.",
      scene:
        "Under the hedge: the big golden egg has cracked open in two halves like a treasure box; Lapoussin, the tiny yellow chick with rabbit ears, jumps back in surprise; {prenom}, kneeling, holds out both open hands with a gentle smile; {doudou} sits on the grass right next to {prenom}; dappled sunlight.",
      presents: ["Lapoussin"],
    },
    {
      texte:
        "Dedans, il y avait plein de petits œufs de toutes les couleurs ! Le lapoussin prit le plus petit et se remit à couver, tout content. Les autres, c'était pour les enfants de la rue.",
      scene:
        "Under the hedge: the open golden egg is full of many tiny shiny foil eggs of all colours; Lapoussin, the tiny yellow chick with rabbit ears, sits happily on the smallest one, eyes closed with joy; {prenom} fills the wicker basket with the tiny eggs, laughing; {doudou} on the grass right next to {prenom}.",
      presents: ["Lapoussin"],
    },
    {
      texte:
        "« Merci ! dit la cloche. Viens, on va les porter ! » Elle grandit, grandit, grandit… {prenom} grimpa dessus avec le panier et {doudou}. Ding, dong ! Ils s'envolèrent !",
      scene:
        "In the garden: Cloche, the golden bell with white wings, has grown as big as an armchair and lifts off from the lawn; {prenom} sits safely on top, holding its pink ribbon with one hand and the full wicker basket in the lap, with {doudou} sitting in the basket among the eggs; delighted laughter; tulips and cherry blossom petals swirling; bright blue sky.",
      presents: ["Cloche"],
    },
    {
      texte:
        "Au-dessus des jardins, {prenom} lançait les petits œufs. Plop dans le bac à sable, plop dans la brouette, plop dans une botte ! En bas, les enfants criaient de joie.",
      scene:
        "Flying low above a row of little sunny gardens: {prenom} sits on top of Cloche, the big golden bell with white wings, and tosses a tiny shiny egg down with a big smile, the wicker basket in the lap with {doudou} sitting in it; below, tiny eggs land in a sandpit, a wheelbarrow and a rubber boot; a few small children far below cheer, seen from above, faces not detailed.",
      presents: ["Cloche"],
    },
    {
      texte:
        "Le soir, il restait un dernier œuf. {prenom} le cassa en deux : « Un bout pour toi, {parent}, un bout pour moi. » Et tout là-haut, dans le ciel, quelqu'un chantait : ding… dong…",
      scene:
        "A cosy room at dusk by an open window: {prenom}, with {doudou} in one arm, holds out half of a chocolate egg to {parent} (seen from behind, face not shown), keeping the other half; far away in the pink evening sky, a tiny golden bell with white wings flies off; warm golden light.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
