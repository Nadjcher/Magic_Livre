import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-dinosaures",
  themeId: "dinosaures",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Voyage dans le temps, un peu plus de texte : de 4 à 8 ans.
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le petit dinosaure trompette",
  ritournelle: "« Tou-tou-touuut ! Par ici ! »",
  resume:
    "En creusant dans le bac à sable, {prenom} découvre une empreinte géante… et hop, {doudou} dans les bras, {il} saute dedans ! Au temps des dinosaures, un bébé à crête a perdu sa famille : sa petite trompette ne fait que « touit ». Comment se faire entendre jusqu'au grand lac ?",
  faits:
    "En sautant dans une empreinte géante du bac à sable, {prenom} est {allé|allée} au temps des dinosaures. {prenom} a aidé Trompette, un bébé dinosaure à crête, à retrouver sa maman grâce à une grande tige creuse, comme le rouleau en carton de la maison. Trompette lui a donné un caillou tacheté.",
  tenueHeros: "an orange t-shirt with a small green leaf, beige shorts, blue sandals",
  reglesImage:
    "THE TIME OF THE DINOSAURS, gentle and sunny: giant ferns taller than houses, horsetail plants, a sparkling stream, a big calm lake, two or three sleeping volcanoes far away puffing little round PINK clouds (never lava, never fire, never eruption). " +
    "THE DINOSAURS: invented friendly plant-eaters with rounded shapes and kind eyes; NEVER sharp teeth, claws, roaring or a meat-eater; nothing from any film (no jeep, no fence, no amber, no famous dinosaur character). Other dinosaurs only as tiny far-away silhouettes. " +
    "THE FOOTPRINT: a huge three-toed footprint as big as a bathtub, in the sand of the garden sandpit and in the mud by the lake. THE HOLLOW STEM: a long pale-green hollow plant stem, like a big straw as long as the child. " +
    "The child's cuddly toy is the ONLY plush toy. Bright clear daylight, faces clearly lit. NO letters or numbers anywhere.",
  cast: [
    {
      nom: "Trompette",
      visuel:
        "DINOSAUR: a baby crested plant-eating dinosaur exactly as tall as the hero, walking on two legs, sky-blue skin with a pale cream belly and small yellow freckles on the back, a curved hollow crest on the back of the head shaped like a little trumpet, big kind brown eyes, rounded friendly shape; no teeth showing, no claws.",
    },
    {
      nom: "Maman Trompette",
      visuel:
        "DINOSAUR: a big gentle mother crested plant-eating dinosaur, three times taller than the hero, the same sky-blue skin with yellow freckles and a long curved trumpet-like crest, big kind eyes; calm and tender, never scary, no teeth showing.",
    },
  ],
  couverture:
    "Book cover, medium shot: among giant ferns in bright sunlight, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), laughing; beside {prenom} stands Trompette, a baby sky-blue dinosaur with yellow freckles and a curved trumpet-shaped crest, the same height as {prenom}, tooting happily; far behind, two sleeping volcanoes puff little pink clouds; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce matin-là, {prenom} creusait dans le bac à sable avec sa pelle rouge. Gratte, gratte… Tiens ? Sous le sable, il y avait un grand creux avec trois énormes doigts. Une empreinte, grande comme une baignoire ! « Une empreinte de dinosaure ! » souffla {prenom}.",
      scene:
        "A sunny garden sandpit: {prenom} kneels with a little red shovel at the edge of a huge three-toed footprint as big as a bathtub, freshly uncovered in the sand, mouth open with amazement; {doudou} sits on the edge of the sandpit next to a bucket; no other characters.",
    },
    {
      texte:
        "{prenom} prit {doudou} dans ses bras et sauta dedans, à pieds joints. POUF ! Le sable tourbillonna, chatouilla, siffla… Quand {prenom} rouvrit les yeux, le jardin avait disparu. Il faisait chaud. Ça sentait la fougère mouillée et la terre tiède.",
      scene:
        "Magical moment: {prenom}, hugging {doudou}, lands with feet together in a whirl of golden sand and sparkles; around {prenom}, the garden fades away and giant green ferns appear; warm bright light; no other characters.",
    },
    {
      texte:
        "Tout autour, des fougères plus hautes que des maisons. Une libellule grande comme [[comparaison]] passa en vrombissant : bzzzz ! Au loin, des volcans endormis ronflaient de petits nuages roses, pff… pff… « Je suis au temps des dinosaures ! » chuchota {prenom}.",
      scene:
        "A wide sunny prehistoric landscape: {prenom}, holding {doudou}, stands small among giant ferns taller than houses, looking up at a huge shimmering blue dragonfly flying overhead; far away, two sleeping volcanoes puff little round pink clouds; a sparkling stream; no other characters.",
    },
    {
      texte:
        "Soudain, un tout petit bruit sortit des fougères : « Touit… touit… » Un bébé dinosaure apparut, bleu ciel, avec une crête recourbée sur la tête, comme une trompette. Il reniflait. « Ma famille est partie vers le lac. Je l'appelle, mais ma trompette est trop petite. Touit ! »",
      scene:
        "Among giant ferns: Trompette, a baby sky-blue dinosaur with yellow freckles and a curved trumpet-shaped crest, exactly as tall as {prenom}, peeks out of the leaves, sniffling, a tiny puff coming out of his crest; {prenom}, holding {doudou}, kneels to look at him kindly.",
      presents: ["Trompette"],
    },
    {
      texte:
        "« Moi, c'est {prenom}. Et toi ? — Trompette. » {prenom} mit ses mains autour de sa bouche : « Ohé ! Par ici ! » Rien. Trompette souffla si fort dans sa crête qu'il éternua : POUÊÊT ! {prenom} éclata de rire, et Trompette aussi. Mais personne ne répondit.",
      scene:
        "By the sparkling stream: Trompette (baby sky-blue dinosaur, yellow freckles, trumpet-shaped crest) sneezes a funny little cloud out of his crest, eyes squeezed shut; {prenom} bursts out laughing, hands still cupped around the mouth; {doudou} sits on a mossy stone beside; sunny.",
      presents: ["Trompette"],
    },
    {
      texte:
        "{prenom} réfléchit. À la maison, quand {il} parlait dans le rouleau en carton de l'essuie-tout, sa voix devenait énorme ! Près du ruisseau traînait une grande tige creuse, comme une paille géante. {prenom} la ramassa et la tint devant la crête de Trompette. « Souffle là-dedans ! »",
      scene:
        "By the stream: {prenom} holds up with both hands a long pale-green hollow plant stem, like a giant straw, its end placed right at the tip of Trompette's crest (baby sky-blue dinosaur, yellow freckles); Trompette takes a deep breath, cheeks puffed; no plush toy in this picture.",
      presents: ["Trompette"],
    },
    {
      texte:
        "TOU-TOU-TOUUUUT ! Le son roula sur les fougères et rebondit jusqu'aux volcans… qui ne se réveillèrent même pas. Puis, de très loin, une grosse voix répondit : TOUUUUUT ! « C'est ma maman ! » Alors {prenom} et Trompette crièrent ensemble : « Tou-tou-touuut ! Par ici ! »",
      scene:
        "By the stream: Trompette (baby sky-blue dinosaur, yellow freckles, trumpet-shaped crest) toots through the long hollow stem held by {prenom}; big joyful sound rings ripple out over the ferns; far away, the sleeping volcanoes still puff little pink clouds; {prenom} cheers; no plush toy in this picture.",
      presents: ["Trompette"],
    },
    {
      texte:
        "Ils suivirent la grosse voix à travers les fougères. Ils sautèrent sur des pierres plates, passèrent près d'un nid d'œufs tachetés gros comme des ballons. Au loin, un dinosaure au très long cou leur fit coucou avec sa queue. À chaque pas, ils appelaient : « Tou-tou-touuut ! Par ici ! »",
      scene:
        "A sunny prehistoric trail: {prenom}, holding {doudou} in one arm, hops from one flat stone to the next across a stream beside Trompette (baby sky-blue dinosaur, yellow freckles, trumpet-shaped crest); a nest of big speckled eggs among the ferns; very far away, the tiny silhouette of a long-necked dinosaur waving its tail.",
      presents: ["Trompette"],
    },
    {
      texte:
        "Au bord du grand lac, une immense maman dinosaure tournait la tête de tous les côtés. Trompette courut se blottir contre elle. La maman baissa son long cou et frotta doucement son museau contre la joue {de_prenom}. « Merci… » Puis Trompette donna à {prenom} un petit caillou tout rond, tacheté comme lui.",
      scene:
        "On the shore of a big calm lake: Maman Trompette, a big gentle sky-blue dinosaur with yellow freckles and a long trumpet-shaped crest, lowers her long neck to softly nuzzle {prenom}'s cheek; Trompette (baby sky-blue dinosaur, yellow freckles) presses against her leg, holding out a small round speckled pebble to {prenom}; {doudou} in {prenom}'s arm; a huge three-toed footprint in the mud nearby.",
      presents: ["Trompette", "Maman Trompette"],
    },
    {
      texte:
        "Dans la boue, au bord du lac, il y avait une grande empreinte à trois doigts. {prenom} serra {doudou}, fit un signe de la main, et cria une dernière fois : « Tou-tou-touuut ! Par ici ! » Puis {il} sauta dedans. POUF ! Le jardin, le seau, la pelle rouge : tout était là.",
      scene:
        "Back in the sunny garden: {prenom}, hugging {doudou}, lands with feet together in the sandpit amid a last swirl of golden sand and sparkles, smiling, a small round speckled pebble in one hand; the red shovel and the bucket nearby; no other characters.",
    },
    {
      texte:
        "Le soir, {parent} trouva du sable plein les poches {de_prenom}. Et un petit caillou tacheté, tout rond, tout tiède. « D'où vient-il ? » {prenom} sourit, {doudou} contre sa joue. « D'un ami. Il habite très, très loin… il y a très, très longtemps. »",
      scene:
        "A cosy bedroom in the evening, warm lamplight: {prenom} lies in bed with {doudou} against the cheek, smiling sleepily; {parent} (seen from behind, face not shown) sits on the edge of the bed holding a small round speckled pebble, a little sand on the duvet; no other characters.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    comparaison: {
      consigne:
        "Comparer la taille de la libellule géante à une chose GRANDE et familière que l'enfant aime ou connaît (un jouet, un objet de la maison, un véhicule). Commence par « un » ou « une ».",
      defaut: "un cerf-volant",
      motsMax: 6,
    },
  },
};
