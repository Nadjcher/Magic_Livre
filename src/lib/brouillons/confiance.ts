import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-confiance",
  themeId: "confiance",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  // Réécrite le 18 déc. 2026 : sans vélo (le thème « vélo » a déjà son histoire), et l'enfant reste dans sa chambre.
  ouverte: false,
  ageMin: 4,
  ageMax: 7,
  titre: "{prenom} et la petite chouette",
  ritournelle: "« Pas encore… mais presque ! »",
  resume:
    "Ce soir, {prenom} n'arrive pas à faire le cri de la chouette. « Je n'y arriverai jamais ! » Mais à la fenêtre, un bébé chouette tombé du nid a besoin d'appeler sa maman, et sa voix est bien trop petite. À deux, et avec une idée de {prenom}, ils vont réussir.",
  faits:
    "{prenom} sait faire le cri de la chouette avec ses mains en coquille. Avec un cornet de papier, {prenom} a aidé un bébé chouette à appeler sa maman. {prenom} garde une petite plume grise de la maman chouette. « Pas encore » ne veut pas dire « jamais ».",
  tenueHeros: "soft blue pyjamas with small white stars, felt slippers",
  reglesImage:
    "THE SAME cosy child's bedroom on every page: a bed with a white duvet, a big window with a white wooden frame that opens onto a moonlit garden, a meadow and, far away, a dark wood with one big old oak tree; a small desk with crayons and drawing paper. " +
    "CUPPED HANDS: to hoot like an owl, the child holds both hands together in a hollow shell in front of the mouth, cheeks puffed. THE PAPER CONE: a big cone rolled from a sheet of drawing paper with colourful crayon doodles. " +
    "The sound of a hoot can be shown as soft silver ripples in the air. Night scenes in luminous moonlit blue, the child's face always clearly lit. " +
    "The owls are real living birds (never plush toys); the child's cuddly toy is the ONLY plush toy. Nothing scary in the night. The child never goes outside. NO letters or numbers anywhere.",
  cast: [
    {
      nom: "Chouette",
      visuel:
        "OWL CHICK: a small round fluffy baby tawny owl, as big as two fists, soft grey-brown down, big round golden eyes in proportion, tiny stubby wings, two little ear tufts; a real living bird, never a plush toy.",
    },
    {
      nom: "Maman Chouette",
      visuel:
        "OWL: a big gentle tawny owl, the owl chick's mother, soft brown and grey feathers, big kind golden eyes, wide wings; calm and kind, never scary.",
    },
  ],
  couverture:
    "Book cover, medium shot: at a big open window at night, {prenom} stands facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and smiling proudly; on the windowsill beside {prenom} sits a tiny fluffy baby owl with big golden eyes; behind them, a moonlit garden and, far away, a big old oak tree; soft silver ripples float in the air like a hoot; calm dark-blue starry sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, par la fenêtre ouverte, on entendit : « Hou-hou ! » « Une chouette, chuchota {parent}. On peut lui répondre. » {parent} mit ses mains en coquille et souffla : « HOU-HOU ! » {prenom} essaya aussi. Pfff… Rien que du vent. « Je n'y arriverai jamais ! » {parent} sourit : « Tu n'y arrives pas encore. Ce n'est pas pareil. »",
      scene:
        "A cosy bedroom at night with the big window open onto a moonlit garden: {parent} (seen from behind, face not shown) stands at the window, hands cupped in front of the mouth like an owl call; {prenom} stands beside, trying the same with cupped hands and puffed cheeks, frowning; {doudou} sits on the bed.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{parent} éteignit la lumière. Dans le noir, {prenom} souffla dans ses mains, tout bas. Pfff. « Je ne sais rien faire », murmura {prenom} à {doudou}. Toc, toc, toc ! Quelque chose frappait à la fenêtre. Sur le rebord, il y avait une petite boule de plumes, avec deux grands yeux ronds : un bébé chouette !",
      scene:
        "The bedroom at night in moonlight: {prenom} sits up in bed with {doudou}, looking toward the window in surprise; on the outside windowsill sits Chouette, a tiny round fluffy baby owl with big golden eyes, tapping on the glass with her beak.",
      presents: ["Chouette"],
    },
    {
      texte:
        "{prenom} ouvrit la fenêtre tout doucement. « Je suis tombée du nid, hoqueta la petite chouette. Ma maman me cherche dans le noir. Mais pour l'appeler, ma voix est trop petite. Je n'y arriverai jamais. » {prenom} faillit sourire. « Moi non plus, je n'y arrive pas. Pas encore. »",
      scene:
        "{prenom} kneels on the bed at the open window, listening kindly; Chouette, the tiny fluffy baby owl, stands on the inside of the windowsill, looking sad with big golden eyes; moonlit garden outside; {doudou} on the duvet beside {prenom}.",
      presents: ["Chouette"],
    },
    {
      texte:
        "La petite chouette sauta sur le lit, à côté de {doudou}. « On essaie ensemble ? » dit {prenom}. Mains en coquille, bec grand ouvert, ils soufflèrent de toutes leurs forces. Pfff ! fit {prenom}. Pi-pi ! fit la chouette. Ils se regardèrent… et pouffèrent de rire. « Pas encore… mais presque ! »",
      scene:
        "On the bed in moonlight: {prenom}, cheeks puffed, blows into cupped hands; next to {doudou}, Chouette the tiny baby owl opens her beak wide; both start to giggle; cosy and funny.",
      presents: ["Chouette"],
    },
    {
      texte:
        "Ils recommencèrent. Une fois : pfff. Deux fois : pfiou. Trois fois : hou… Un tout petit hou, tout tremblant ! La petite chouette sautilla de joie : « Pas encore… mais presque ! » Mais dehors, personne ne répondit. Le petit hou était bien trop petit pour aller jusqu'au bois.",
      scene:
        "At the open window: {prenom} blows into cupped hands, eyes wide with surprise at the first tiny hoot (one small silver ripple in the air); Chouette hops happily on the windowsill; outside, the dark-blue night over the garden and the faraway wood; {doudou} on the bed behind.",
      presents: ["Chouette"],
    },
    {
      texte:
        "« Pas encore… mais presque ! » répéta {prenom}, et {il} réfléchit très fort. Sur le bureau, il y avait une feuille de dessin. Une idée ! {prenom} la roula en un grand cornet, comme un porte-voix. [[dessin]] « Avec ça, même une toute petite voix devient grande ! »",
      scene:
        "At the small desk in lamplight: {prenom} rolls a big sheet of drawing paper covered in colourful crayon doodles into a large cone, with a bright 'I have an idea' smile; Chouette the tiny baby owl watches from the edge of the desk; no plush toy in this picture.",
      presents: ["Chouette"],
    },
    {
      texte:
        "{prenom} tendit le cornet à la petite chouette. Elle prit son souffle : « HOU-HOU ! » Le cri s'envola au-dessus du jardin, au-dessus du pré, jusqu'au bois. Alors {prenom} mit ses mains en coquille et souffla tout doucement… « HOU-HOU ! » Un vrai cri de chouette, pour la première fois !",
      scene:
        "At the open window at night: {prenom} holds the big paper cone in front of Chouette, the tiny baby owl perched on the windowsill, who hoots into it; big soft silver ripples fly out over the moonlit garden toward the faraway oak tree; no plush toy in this picture.",
      presents: ["Chouette"],
    },
    {
      texte:
        "Dans le noir, deux grands yeux dorés s'allumèrent. Des ailes immenses, sans un bruit… et la maman chouette se posa sur le rebord de la fenêtre. La petite se blottit sous son aile. « On l'a appelée ! cria-t-elle. On a réussi ! » {prenom} serra {doudou} très fort, le cœur qui faisait boum.",
      scene:
        "Moonlit window: Maman Chouette, a big gentle tawny owl, lands softly on the windowsill with wide wings; Chouette, the tiny fluffy baby owl, snuggles under her wing; {prenom}, inside, hugs {doudou} with an amazed happy face.",
      presents: ["Chouette", "Maman Chouette"],
    },
    {
      texte:
        "La maman chouette regarda {prenom} de ses yeux d'or. « Tu n'as jamais lâché. Et tu as eu une idée que personne n'avait eue. » Elle laissa tomber une petite plume grise sur l'oreiller. Puis la petite grimpa sur son dos, et elles s'envolèrent vers le grand chêne. « Hou-hou ! Merci ! »",
      scene:
        "Seen from the window at night: Maman Chouette flies away over the moonlit meadow toward the big old oak tree, with Chouette the tiny baby owl riding on her back; a small grey feather drifts down onto the pillow; {prenom} waves from the window, {doudou} in one arm.",
      presents: ["Chouette", "Maman Chouette"],
    },
    {
      texte:
        "Le lendemain matin, {prenom} courut voir {parent}, mit ses mains en coquille et souffla : « HOU-HOU ! » {parent} ouvrit de grands yeux. « Mais tu y arrives ! » {prenom} montra la plume grise et sourit. « Hier, je n'y arrivais pas encore. Aujourd'hui, si ! »",
      scene:
        "The bedroom in bright morning light: {prenom}, standing on the bed, hoots proudly into cupped hands; a small grey feather on the pillow; {doudou} on the duvet; {parent} (seen from behind, face not shown) at the door, arms open in surprise.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    dessin: {
      consigne:
        "Une seule phrase : sur la feuille roulée en cornet, il y avait déjà un dessin de l'enfant, tiré de ce qu'il aime dessiner ou de son doudou. Commence par « Dessus ».",
      defaut: "Dessus, il y avait déjà un soleil et deux nuages.",
      motsMax: 14,
    },
  },
};
