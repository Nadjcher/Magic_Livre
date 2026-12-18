import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-timidite",
  themeId: "timidite",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 3 ans (le square, les premiers copains).
  ageMin: 3,
  ageMax: 6,
  titre: "{prenom} et les bulles bonjour",
  ritournelle: "« Fffff… POP ! Bonjour ! »",
  resume:
    "Au square, {prenom} aimerait bien jouer avec les autres… mais son « bonjour » reste coincé tout au fond. Heureusement, {parent} a un petit pot de bulles magiques : ce qu'on leur chuchote, elles le portent pour vous. Et derrière le grand arbre, quelqu'un se cache, lui aussi…",
  faits:
    "Les bulles magiques de {parent} portent les mots qu'on leur chuchote. {prenom} a fait la connaissance de Nina, une petite fille timide comme {lui|elle}, au square. Le dernier bonjour, {prenom} l'a dit avec sa vraie voix, sans bulle.",
  tenueHeros: "a soft red cardigan over a white t-shirt with a small yellow star, blue trousers, white sneakers",
  remplacants: { Nina: "Lou" },
  reglesImage:
    "THE SAME small neighbourhood park on every outdoor page: a sandpit, a little red slide, a merry-go-round, a big chestnut tree, green benches; sunny afternoon light. " +
    "THE MAGIC BUBBLES: a small round glass pot with a blue lid and a little bubble wand; each magic bubble is big, round and iridescent, with one tiny warm golden spark floating inside; NEVER a face, a letter or a word inside a bubble. " +
    "The parent: always seen from behind, or only an arm and a hand; face never shown. Other children: only far in the background, small, faces not detailed, never dressed like the child. " +
    "The child's cuddly toy is the ONLY plush toy; when the child holds the pot and the wand, the cuddly toy sits on the bench or in the grass nearby. NO letters or numbers anywhere. Nothing sad or dark: soft, sunny and tender.",
  cast: [
    {
      nom: "Nina",
      visuel:
        "HUMAN GIRL: a little girl about the hero's age and height, curly red hair in two puffs, freckles, a yellow raincoat and green rubber boots; shy and sweet; never dressed like the hero.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny little park, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and a little bubble wand in the other hand, with a shy delighted smile; big round iridescent bubbles float all around, each with a tiny warm golden spark inside; a little red slide and a big chestnut tree behind; calm soft blue sky in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Au square, des enfants riaient près du toboggan. {prenom} voulait jouer aussi. Mais {il} restait derrière {parent}, avec {son_doudou} {doudou}. Son bonjour restait coincé, tout au fond.",
      scene:
        "A sunny little park: {prenom} stands half hidden behind the legs of {parent} (seen from behind, face not shown), hugging {doudou}, peeking shyly at a little red slide where a few children play far away (small, faces not detailed); big chestnut tree, sandpit.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} sortit un petit pot de sa poche. « Des bulles magiques. Chuchote-leur un mot : elles le portent pour toi. » Ça sentait le savon et la fraise.",
      scene:
        "Close-up in the sunny park: the hand of {parent} (only the arm and hand visible) holds out a small round glass pot with a blue lid and a little bubble wand to {prenom}, who looks at it with wide curious eyes, {doudou} in one arm; soft light.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{prenom} posa {doudou} sur le banc. {Il} chuchota « bonjour » dans le petit rond et souffla. Fffff… Une bulle s'envola. Dedans, une lumière dansait !",
      scene:
        "On a green park bench: {prenom} blows gently into a little bubble wand, holding the small glass pot with a blue lid; one big round iridescent bubble floats away with a tiny warm golden spark inside; {doudou} sits on the bench beside {prenom}; wonder; no other characters.",
    },
    {
      texte:
        "La bulle passa le bac à sable, le tourniquet, le grand arbre… Derrière l'arbre, une petite fille se cachait. POP ! La bulle éclata sur son nez : « Bonjour ! »",
      scene:
        "Behind the big chestnut tree in the sunny park: Nina, a little girl with curly red hair in two puffs and a yellow raincoat, hides against the trunk; a big iridescent bubble pops right on the tip of her nose in a tiny burst of golden sparkles; she looks surprised; no other characters.",
      presents: ["Nina"],
    },
    {
      texte:
        "La petite fille regarda partout, toute surprise. Elle se cachait, elle aussi ! {prenom} sourit. {Il} n'était pas {le seul|la seule} à avoir un bonjour coincé.",
      scene:
        "The sunny park seen from the bench: {prenom}, the bubble pot in the hands, smiles softly while looking toward the big chestnut tree, where Nina (little girl, curly red hair in two puffs, yellow raincoat) peeks out shyly from behind the trunk; {doudou} sits on the bench beside {prenom}.",
      presents: ["Nina"],
    },
    {
      texte:
        "Alors {prenom} souffla encore, plus fort. « Fffff… POP ! Bonjour ! » La petite fille éclata de rire. Elle fit un pas hors de sa cachette. Un tout petit pas.",
      scene:
        "In the park: {prenom} blows a stream of big iridescent bubbles with golden sparks toward the chestnut tree; Nina (little girl, curly red hair in two puffs, yellow raincoat, green boots) steps out from behind the trunk, laughing, one hand reaching for a bubble; {doudou} on the bench in the background; sunny.",
      presents: ["Nina"],
    },
    {
      texte:
        "{prenom} fit un pas, puis deux, puis trois. {Il} tendit le pot. « Tu veux essayer ? » La petite fille souffla : « Fffff… POP ! Bonjour ! Moi, c'est Nina. »",
      scene:
        "On the grass under the chestnut tree: {prenom} holds out the small glass pot with a blue lid to Nina (little girl, curly red hair in two puffs, yellow raincoat), who blows a big iridescent bubble through the little wand, cheeks puffed; both smile; no plush toy in this picture.",
      presents: ["Nina"],
    },
    {
      texte:
        "Les bulles volèrent partout. POP ! sur un pigeon : « Bonjour ! » Rrrou ? POP ! sur un chien : « Bonjour ! » Wouf ? POP ! sur le nez de {parent} !",
      scene:
        "Joyful chaos in the sunny park: big iridescent bubbles with golden sparks fly everywhere; one pops on a surprised pigeon, another on the ear of a small fluffy dog sitting on the path; {parent} (seen from behind, face not shown) stands in the foreground with a bubble popping at the side of the head; {prenom} and Nina laugh in the background.",
      presents: ["Nina", "{parent}"],
    },
    {
      texte:
        "Le pot était vide. Alors {prenom} prit son courage et cria, avec sa vraie voix : « Fffff… POP ! Bonjour ! » Près du toboggan, les enfants répondirent : « Bonjour ! »",
      scene:
        "Near the little red slide: {prenom} stands tall with the empty bubble pot in one hand, the other hand cupped beside the mouth, calling out proudly; Nina (little girl, curly red hair in two puffs, yellow raincoat) stands beside {prenom}, clapping; a few children on the slide wave back (small, faces not detailed); no plush toy in this picture.",
      presents: ["Nina"],
    },
    {
      texte:
        "Tout l'après-midi, {prenom} et Nina jouèrent ensemble : [[jeux]]. Au moment de partir, Nina fit un grand signe. « À demain ! »",
      scene:
        "Golden late-afternoon light in the park: {prenom}, {doudou} back in one arm, walks away holding the hand of {parent} (only the arm and hand visible) and waves; Nina (little girl, curly red hair in two puffs, yellow raincoat) waves back by the sandpit, where a little sandcastle stands.",
      presents: ["Nina", "{parent}"],
    },
    {
      texte:
        "Le soir, dans son lit, {prenom} chuchota « bonjour » à {doudou}. Sans bulle. Facile ! Demain, {il} le dirait à Nina. Et peut-être à quelqu'un d'autre…",
      scene:
        "A cosy child's bedroom at night in warm lamplight: {prenom} lies in bed and whispers into the ear of {doudou}, smiling, eyes half closed; on the bedside table, the small empty glass pot with a blue lid; no other characters.",
    },
  ],
  passages: {
    jeux: {
      consigne:
        "Deux ou trois jeux de square que l'enfant aime (toboggan, sable, cache-cache, balançoire…), en liste courte, sans verbe, sans nom propre.",
      defaut: "toboggan, château de sable et cache-cache",
      motsMax: 8,
    },
  },
};
