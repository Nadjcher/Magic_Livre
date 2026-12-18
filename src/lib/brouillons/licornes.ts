import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-licornes",
  themeId: "licornes",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "L'arc-en-ciel {de_prenom}",
  ritournelle: "« Plouf, plouf, arc-en-ciel ! »",
  resume:
    "Il a plu toute la journée, et le ciel est resté tout gris. Soudain, une petite licorne grise tombe dans le jardin : sans arc-en-ciel, elle ne peut pas rentrer chez elle ! Avec ses bottes et {doudou}, {prenom} a une idée… Plouf, plouf, arc-en-ciel !",
  faits:
    "La licorne Pastille est tombée du ciel un jour de pluie. {prenom} a rallumé l'arc-en-ciel en sautant dans les flaques, puis a glissé dessus comme sur un toboggan. Les bottes {de_prenom} sont pleines de boue de toutes les couleurs.",
  tenueHeros: "a light blue raincoat with the hood down, red rubber rain boots",
  reglesImage:
    "THE SAME family garden on every outdoor page: a green lawn, a small wooden bench, a little slide, flower beds, a house door with a step. " +
    "THE PUDDLES: round shallow rain puddles on the lawn and path; before the jumps each one has a soft colour glowing at its bottom (red, orange, yellow, green, blue, violet). " +
    "Before the rainbow comes back (pages 2 to 8) the garden and the sky are washed-out grey and pale; from page 9 the sky is bright with a big rainbow. " +
    "PASTILLE THE UNICORN: a fairy-tale unicorn foal with natural horse proportions, never a toy-like cartoon pony, never wings, never any mark or symbol on its body; grey on pages 3 to 8, white and pink with a rainbow mane from page 9. " +
    "The child's cuddly toy is the ONLY plush toy. Nothing scary, soft and joyful.",
  cast: [
    {
      nom: "Pastille",
      visuel:
        "UNICORN: a young unicorn foal the size of a pony, slender like a real horse foal, a short pearly spiral horn, big gentle dark eyes; pale grey like a rain cloud with a grey mane until the rainbow comes back, then white with a soft pink tint and a mane in all the rainbow colours; no wings, no marks on its body, never a plush toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view in a garden after the rain, in a light blue raincoat and red rain boots, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), with colourful splashes around the boots; beside {prenom} stands Pastille, a young white-and-pink unicorn foal with a rainbow mane and a pearly horn; a big soft rainbow behind them; calm pale sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Il pleuvait depuis ce matin. {prenom} avait mis son ciré et ses bottes. Mais {parent} disait : « Attends que la pluie s'arrête. » Alors {prenom} attendait, le nez contre la vitre.",
      scene:
        "Inside the house on a rainy day: {prenom}, in a light blue raincoat and red rain boots, stands with the nose pressed against a window streaked with raindrops, holding {doudou} in one arm; outside, the grey rainy garden; no other characters.",
    },
    {
      texte:
        "Enfin, la pluie s'arrêta. Mais le ciel resta tout gris. Gris le jardin, gris les fleurs, gris le toboggan… Même les gouttes avaient l'air de s'ennuyer.",
      scene:
        "{prenom} stands on the doorstep of the house holding {doudou}, looking disappointed at the garden after the rain: the lawn, the flowers, the little slide and the sky are all washed-out grey and pale; raindrops hang from the leaves; no other characters.",
    },
    {
      texte:
        "Soudain, POF ! Quelque chose tomba sur la pelouse. C'était une petite licorne, grise comme un nuage de pluie. Elle avait les yeux pleins de larmes.",
      scene:
        "In the grey garden: Pastille, a young grey unicorn foal with a grey mane and a pearly horn, has just landed on the wet lawn in a soft puff of sparkles, sitting with teary eyes; {prenom} runs toward her across the grass, holding {doudou}, amazed.",
      presents: ["Pastille"],
    },
    {
      texte:
        "« Je m'appelle Pastille, renifla-t-elle. La pluie a lavé les couleurs du ciel. Sans arc-en-ciel, je ne peux pas rentrer chez moi ! »",
      scene:
        "On the grey lawn: {prenom} kneels beside Pastille, the young grey unicorn foal, gently stroking her neck; Pastille sniffles, looking up at the empty grey sky; {doudou} tucked under {prenom}'s arm.",
      presents: ["Pastille"],
    },
    {
      texte:
        "{prenom} regarda les flaques. Au fond de chacune, une couleur brillait ! {Il} posa {doudou} au sec sur le banc. « J'ai une idée ! »",
      scene:
        "The grey garden with several round rain puddles on the lawn, each with a soft colour glowing at its bottom (red, orange, yellow, green, blue, violet); {prenom} sets {doudou} down on the dry wooden bench with a bright idea on the face; Pastille, the young grey unicorn foal, watches curiously.",
      presents: ["Pastille"],
    },
    {
      texte:
        "{prenom} prit son élan et sauta. PLOUF ! Une gerbe rouge monta jusqu'au ciel. « Plouf, plouf, arc-en-ciel ! » Là-haut, une bande rouge s'alluma.",
      scene:
        "{prenom} jumps with both red rain boots into a puddle: a big splash of bright red water flies up into the grey sky and becomes a red stripe up there; {prenom} laughs, arms wide; {doudou} watches from the dry bench in the background; Pastille, the young grey unicorn foal, stares in wonder.",
      presents: ["Pastille"],
    },
    {
      texte:
        "PLOUF ! De l'orange. PLOUF ! Du jaune. Pastille voulut sauter aussi. Mais elle était si légère qu'elle fit juste… plic. {prenom} éclata de rire.",
      scene:
        "Pastille, the young grey unicorn foal, lands very lightly in a small puddle making only a tiny drop; {prenom}, beside her in red rain boots, bursts out laughing; red, orange and yellow stripes now glow in the grey sky; no plush toy in this picture.",
      presents: ["Pastille"],
    },
    {
      texte:
        "Il restait la plus grosse flaque. {prenom} recula, recula, recula… « Plouf, plouf, arc-en-ciel ! » SPLAAASH ! Du vert, du bleu, du violet, partout ! Même sur son nez.",
      scene:
        "{prenom} lands with both boots in the biggest puddle: a huge joyful splash of green, blue and violet water flies up to the sky, a few coloured drops on {prenom}'s nose; Pastille, the young grey unicorn foal, jumps back in surprise; {doudou} safe on the dry bench in the background.",
      presents: ["Pastille"],
    },
    {
      texte:
        "Là-haut, un grand arc-en-ciel brillait. Pastille devint toute blanche et rose, avec une crinière de toutes les couleurs. « Monte ! » {prenom} prit {doudou} et grimpa sur son dos.",
      scene:
        "The garden is bright and colourful again under a big rainbow: Pastille, now a white unicorn foal with a soft pink tint and a rainbow mane, lowers her head; {prenom} climbs onto her back, holding {doudou} in one arm; sparkles in the air.",
      presents: ["Pastille"],
    },
    {
      texte:
        "Pastille galopa sur l'arc-en-ciel jusqu'en haut. Puis {prenom} glissa tout le long, comme sur un toboggan. Wiiiiz ! « Merci ! Plouf, plouf, arc-en-ciel ! » cria Pastille.",
      scene:
        "{prenom} slides down the big rainbow like a playground slide, laughing, holding {doudou} tight; at the top of the rainbow, Pastille, the white-and-pink unicorn foal with a rainbow mane, waves goodbye with a hoof; the bright garden far below.",
      presents: ["Pastille"],
    },
    {
      texte:
        "Le soir, {parent} regarda les bottes. « Mais d'où vient cette boue de toutes les couleurs ? » {prenom} sourit, {doudou} contre sa joue. Dans le ciel, une étoile rose clignait de l'œil.",
      scene:
        "The cosy entrance of the house in the evening: {parent} (seen from behind, face not shown) holds up one red rain boot covered in mud of all the rainbow colours; {prenom} hugs {doudou} with a secret smile; through the window, one small pink star twinkles in the evening sky.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
