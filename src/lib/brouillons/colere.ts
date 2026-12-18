import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-colere",
  themeId: "colere",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 6,
  titre: "Le petit volcan {de_prenom}",
  ritournelle: "« Souffle, souffle, petit volcan ! »",
  resume:
    "Ce soir, la tour de cubes {de_prenom} est presque finie… quand {parent} dit : « C'est l'heure du dodo ! » NON ! Pouf, un petit volcan rouge surgit dans la chambre. Il gronde, il fume, il grandit ! Comment le calmer ?",
  faits:
    "Quand {prenom} se met en colère, un petit volcan rouge peut apparaître. Pour le calmer, {prenom} souffle dessus, saute sur le coussin et dit pourquoi {il} est {fâché|fâchée}. Le volcan s'est changé en petite pierre rouge toute tiède, qui dort sur la table de nuit.",
  tenueHeros: "soft green pyjamas with small white clouds, bare feet",
  reglesImage:
    "THE SAME cosy child's bedroom on every page: a bed with an orange duvet, a big round floor cushion, a rug, wooden toy blocks, a bedside lamp with warm light. " +
    "THE VOLCANO: a small friendly cartoon volcano, round and red-orange like a clay pot, with a cute grumpy little face (frowning eyebrows, puffed cheeks); it puffs soft pink smoke and spits soft red puffs like popcorn; NEVER fire, flames, lava or anything burning, never scary. Its size changes with the child's anger as each scene says (from a shoe to taller than the bed); it is never a real mountain. " +
    "At the end the volcano becomes a small smooth round red pebble, faintly glowing. " +
    "Evening lamplight, warm and clear; faces always clearly lit. The only characters are the child, the child's cuddly toy, the volcano and, on some pages, the parent (from behind); nobody else.",
  cast: [
    {
      nom: "Volcan",
      visuel:
        "VOLCANO: a small friendly cartoon volcano, round red-orange body like a clay pot with a crater on top, a cute grumpy little face (frowning eyebrows, puffed cheeks, small closed mouth), puffs of soft pink smoke; never fire, never lava, never scary.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a cosy bedroom in warm evening lamplight, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), cheeks puffed and blowing gently; beside {prenom}, the Volcan, a small round red-orange cartoon volcano with a grumpy little face, as tall as {prenom}'s knee, puffs a little curl of soft pink smoke and starts to smile; wooden toy blocks on the rug; a calm warm wall area in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir, {prenom} faisait une tour de cubes. Encore un cube, et la tour serait finie ! Mais {parent} dit : « On range, c'est l'heure du dodo. »",
      scene:
        "A cosy child's bedroom in warm evening lamplight: {prenom} kneels on the rug placing a block on a tall wobbly tower of wooden toy blocks, concentrating; {doudou} sits next to the tower; {parent} (seen from behind, face not shown) stands at the door; no other characters.",
    },
    {
      texte:
        "« NON ! » Ça chauffait dans son ventre. Et pouf ! Un petit volcan rouge surgit à côté {de_prenom}. Il grondait : grrrr ! Il fumait : pfff !",
      scene:
        "In the cosy bedroom: {prenom} shouts with clenched fists and a red angry face; right beside {prenom}, the Volcan, a small round red-orange cartoon volcano with a grumpy little face, as tall as a shoe, has just popped up in a puff of soft pink smoke; {doudou} on the rug; nothing scary.",
      presents: ["Volcan"],
    },
    {
      texte:
        "{prenom} tapa des pieds. Le volcan grandit. BOUM ! Il cracha des boules rouges, comme du pop-corn. Les cubes volèrent partout. Oups.",
      scene:
        "In the cosy bedroom: {prenom} stamps both feet; the Volcan, a round red-orange cartoon volcano with a grumpy face, now as tall as {prenom}, spits soft red puffs like popcorn into the air; wooden blocks fly everywhere, the tower tumbling; no fire, no lava; funny chaos; no plush toy in this picture.",
      presents: ["Volcan"],
    },
    {
      texte:
        "Le volcan était maintenant plus haut que le lit. {doudou} avait roulé dessous. {prenom} n'aimait pas ça du tout. Cette colère était trop grosse.",
      scene:
        "In the cosy bedroom: the Volcan, the round red-orange cartoon volcano with a grumpy face, is now taller than the bed, puffing pink smoke under the ceiling; {prenom} looks up at it, worried, arms dropped; {doudou} peeks out from under the bed; warm lamplight, nothing scary.",
      presents: ["Volcan"],
    },
    {
      texte:
        "Alors {prenom} eut une idée. Comme sur la soupe trop chaude, {il} souffla, tout doux : « Souffle, souffle, petit volcan ! » Pfffff… Il rapetissa.",
      scene:
        "In the cosy bedroom: {prenom}, cheeks puffed, blows a long gentle breath toward the Volcan, the round red-orange cartoon volcano, which shrinks back to {prenom}'s height, its pink smoke turning into a little swirl; {prenom} looks surprised and pleased; no plush toy in this picture.",
      presents: ["Volcan"],
    },
    {
      texte:
        "Mais il grondait encore. Alors {prenom} sauta sur le gros coussin. Boing ! Boing ! Boing ! À chaque saut, le volcan se dégonflait.",
      scene:
        "In the cosy bedroom: {prenom} jumps happily on a big round floor cushion, hair flying; beside it the Volcan, the round red-orange cartoon volcano, now only as tall as {prenom}'s knee, deflates with each jump, its grumpy face softening; no plush toy in this picture; warm lamplight.",
      presents: ["Volcan"],
    },
    {
      texte:
        "{prenom} récupéra {doudou} et alla voir {parent}. « J'étais {fâché|fâchée} parce que ma tour était pas finie. » {parent} fit un gros câlin.",
      scene:
        "In the cosy bedroom: {parent} (seen from behind, face not shown) kneels and hugs {prenom}, who holds {doudou} and talks with a calmer face; at their feet the Volcan, the round red-orange cartoon volcano, now as small as a shoe, listens with sleepy eyes; warm lamplight.",
      presents: ["Volcan"],
    },
    {
      texte:
        "« Je comprends, dit {parent}. On la finira demain matin. » {prenom} souffla une dernière fois : « Souffle, souffle, petit volcan ! » Pop !",
      scene:
        "On the rug of the cosy bedroom: with a soft pop and a few golden sparkles, the tiny Volcan turns into a small smooth round red pebble, faintly glowing; {prenom} crouches over it in wonder, {doudou} in one arm; nobody else in the picture; warm lamplight.",
    },
    {
      texte:
        "À sa place, il y avait une petite pierre rouge, toute ronde, toute tiède. {prenom} la prit et ramassa les cubes. Puis {il} la posa sur sa table de nuit.",
      scene:
        "In the cosy bedroom: {prenom} sets a small smooth round red pebble, faintly glowing, on the bedside table next to the lamp, with a calm smile; the wooden blocks are tidied in a box; {doudou} waits on the pillow; warm lamplight; no other characters.",
    },
    {
      texte:
        "Au lit, {prenom} serra {doudou} et chuchota : « Souffle, souffle, petit volcan. » La pierre dormait. La colère, {prenom} savait la calmer, maintenant !",
      scene:
        "The calm cosy bedroom at night: {prenom} lies in bed under the orange duvet hugging {doudou}, eyes closing with a proud little smile; on the bedside table the small round red pebble glows softly like a night light; peaceful soft colours; no other characters.",
    },
  ],
  passages: {},
};
