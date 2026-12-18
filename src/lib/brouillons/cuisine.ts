import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-cuisine",
  themeId: "cuisine",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "Le gâteau volant {de_prenom}",
  ritournelle: "« Touille, touille, et pouf ! »",
  resume:
    "Dimanche, {prenom} et {parent} font un gâteau. Mais la fin de la recette est cachée sous une tache de chocolat ! Alors {prenom} ajoute son ingrédient secret : un bisou. Et ce gâteau-là fait s'envoler jusqu'au plafond… Comment redescendre ?",
  faits:
    "L'ingrédient secret du gâteau {de_prenom} est un bisou : il rend si léger qu'on s'envole. Pour redescendre, il faut un gros câlin. La formule pour touiller : « Touille, touille, et pouf ! ».",
  tenueHeros: "a red-and-white checked apron over a yellow t-shirt and blue trousers, sleeves rolled up",
  reglesImage:
    "THE SAME bright cosy family kitchen on every page: a wooden table, a big blue mixing bowl, a wooden spoon, a white oven, a window with green plants, warm daylight. " +
    "THE RECIPE CARD: a small cream card with only wavy lines and a brown chocolate stain at the bottom, NO letters and NO numbers. " +
    "THE CAKE: a round golden sponge cake with a few sparkles of golden light. Floating is gentle and joyful, never dangerous: soft landings, nobody near the hot oven. " +
    "The only characters are the child, the child's cuddly toy and the parent; no other people, no pets. No letters or numbers anywhere.",
  cast: [],
  couverture:
    "Book cover, medium shot: in a bright cosy kitchen, {prenom} floats a little above the floor facing the viewer in a three-quarter front view, laughing, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and a slice of golden cake in the other hand; a little flour on the nose; a round golden cake with sparkles floats above the wooden table; calm light wall area in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Dimanche, {parent} sortit le grand saladier. « On fait un gâteau ? » {prenom} mit son tablier, et {doudou} s'installa sur la table, pour tout surveiller.",
      scene:
        "A bright cosy kitchen on a sunny Sunday: {prenom}, tying a red-and-white checked apron, smiles with excitement; {doudou} sits on the wooden table right next to {prenom}; {parent} (seen from behind, face not shown) puts a big blue mixing bowl on the table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "La farine fit POUF ! Un nuage tout blanc. {prenom} avait de la farine jusque sur le nez. {Il} touilla très fort : « Touille, touille, et pouf ! »",
      scene:
        "At the kitchen table: a soft white cloud of flour puffs up from the big blue mixing bowl; {prenom}, with flour on the nose, laughs and stirs with a wooden spoon in both hands; {doudou} sits on the table right next to the bowl, a little dusted with flour; no other characters.",
      presents: [],
    },
    {
      texte:
        "Sur la recette, la dernière ligne était cachée par une tache de chocolat. « Et pour finir… une pincée de quoi ? » demanda {parent}. Personne ne savait.",
      scene:
        "At the kitchen table: {prenom} and {parent} (seen from behind, face not shown) lean over a small recipe card with only wavy lines and a big brown chocolate stain at the bottom (no letters); {prenom} frowns, puzzled, {doudou} held in one arm.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{prenom} réfléchit. Puis {il} se pencha sur le saladier et fit un gros bisou dedans. Smack ! La pâte se mit à briller, pleine de petites étoiles.",
      scene:
        "Close-up at the kitchen table: {prenom} leans over the big blue mixing bowl and blows a kiss into the batter; the batter starts to sparkle with tiny golden stars of light; {doudou} sits on the table right next to the bowl, watching; no other characters.",
      presents: [],
    },
    {
      texte:
        "Dans le four, le gâteau gonfla, gonfla… DING ! Il était tout doré et sentait bon le beurre. Et il flottait au-dessus du plat, tout seul !",
      scene:
        "The kitchen: a round golden cake sparkling with tiny lights floats in the air above its baking dish on the wooden table; {prenom} stares at it with wide eyes and an open mouth, hugging {doudou}; the oven closed behind; no other characters.",
      presents: [],
    },
    {
      texte:
        "{parent} goûta la première part. Hop ! Ses pieds quittèrent le sol, et {parent} monta jusqu'au plafond. « Au secours ! » {dit_parent} en riant.",
      scene:
        "The kitchen: {parent} (seen from behind, face not shown) floats up near the ceiling, arms and legs wide, a slice of cake in one hand; {prenom}, on the floor, laughs with both hands over the mouth; {doudou} sits on the table right next to {prenom}.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{prenom} goûta à son tour. Hop ! {Il} s'envola aussi, avec {doudou}. Galipette au-dessus de la table, galipette devant la fenêtre ! Que c'était drôle !",
      scene:
        "The kitchen: {prenom} floats in the air doing a joyful somersault above the wooden table, holding {doudou} tight in both arms, laughing; sunlight from the window; no other characters.",
      presents: [],
    },
    {
      texte:
        "Mais l'heure du dîner arrivait. Comment redescendre ? {parent} pédalait dans le vide. {prenom} eut une idée : un bisou, ça rend léger… alors un câlin, ça rend lourd !",
      scene:
        "The kitchen near the ceiling: {parent} (seen from behind, face not shown) pedals in the air with a funny lost pose; {prenom}, floating nearby, has a bright idea and raises one finger, {doudou} held in the other arm; golden evening light.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{prenom} nagea dans l'air jusqu'à {parent} et lui fit un énorme câlin. « Touille, touille, et pouf ! » Tout doucement, comme des plumes, ils se posèrent sur le tapis.",
      scene:
        "The kitchen: {prenom} hugs {parent} (seen from behind, face not shown) very tight in mid-air, and they slowly float down like feathers toward the kitchen rug; {doudou} squeezed between them in the hug; golden evening light; no other characters.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au dessert, chacun eut une toute petite miette de gâteau. Juste de quoi flotter un peu au-dessus de sa chaise. « Touille, touille, et pouf ! » cria {prenom}.",
      scene:
        "The kitchen table in the evening with warm lamplight: {prenom} floats a few inches above the chair, laughing, holding {doudou} in one arm; a small plate with a tiny crumb of golden sparkling cake on the table; {parent}'s hand only at the edge of the picture, holding a fork; no faces other than the child.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au lit, {prenom} flottait encore un tout petit peu. {parent} lui fit un câlin, et {il} se posa sur l'oreiller, tout doux. « Demain, on refait le gâteau ? »",
      scene:
        "A cosy bedroom at night in warm lamplight: {prenom} lies in bed under the duvet, hugging {doudou}, eyes closing with a happy smile, the head gently settling on the pillow; {parent} (seen from behind, face not shown) bends over to give a hug; no other characters.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
