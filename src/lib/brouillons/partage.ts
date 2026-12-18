import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-partage",
  themeId: "partage",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 3 ans (le square, « c'est à moi »).
  ageMin: 3,
  ageMax: 6,
  titre: "{prenom} et le ballon qui rit",
  ritournelle: "« Boing, boing, à toi ! »",
  resume:
    "{parent} a offert à {prenom} un ballon rouge à pois blancs… un ballon qui rit quand il rebondit ! Mais au square, quand {prenom} le garde rien que pour {lui|elle}, le ballon rapetisse, rapetisse… Comment lui rendre son rire ?",
  faits:
    "Le ballon rouge à pois blancs de {prenom} rit quand il rebondit, et il grossit à chaque fois qu'on se le passe. Au square, {prenom} a joué avec Sacha et d'autres enfants. Le soir, le ballon redevient petit et dort au pied du lit.",
  tenueHeros: "a green t-shirt with a small white star, denim dungarees, red sneakers",
  remplacants: { Sacha: "Timéo" },
  reglesImage:
    "THE SAME small neighbourhood park on every outdoor page: a sandpit, a little red slide, a big chestnut tree, green benches, a few pigeons; sunny afternoon light. " +
    "THE BALL: a shiny bright red ball with round white polka dots; it NEVER has a face, eyes or a mouth. Its size follows the story exactly: like a football on pages 1 to 3; small as an orange and pale faded pink on page 4; back to a bright red football on page 6; big as a pumpkin on page 7; huge, taller than the children, on pages 8 and 9; football size again on page 10. " +
    "The parent: always seen from behind, face never shown. Other children: only a few, small, faces not detailed, never dressed like the child. " +
    "The child's cuddly toy is the ONLY plush toy; when the child plays, it waits in a small canvas tote bag, head peeking out, or on the bench. NO letters or numbers anywhere.",
  cast: [
    {
      nom: "Sacha",
      visuel:
        "HUMAN BOY: a little boy about the hero's age and height, short curly black hair, a blue and white striped sweater, yellow shorts, green sneakers; cheerful; never dressed like the hero.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny little park, {prenom} stands facing the viewer in a three-quarter front view, laughing, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); a shiny bright red ball with white polka dots bounces high in the air beside {prenom}, a few joyful motion lines under it (no face on the ball); a big chestnut tree and a little red slide behind; calm soft blue sky in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "{parent} offrit à {prenom} un ballon tout neuf, rouge à pois blancs. {prenom} le fit rebondir. BOING ! Et le ballon… rigola : « Hi hi hi ! » Un ballon qui rit !",
      scene:
        "A bright living room: {prenom} watches with open mouth and delight a shiny bright red ball with white polka dots bouncing high off the floor, little joyful motion lines around it (no face on the ball); {parent} (seen from behind, face not shown) kneels nearby beside torn gift wrap; {doudou} sits on the rug.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au square, {prenom} serra le ballon contre son ventre, très fort. « Il est à moi. Rien qu'à moi. » Dans le sac, {doudou} regardait, la tête dehors.",
      scene:
        "In the sunny park: {prenom} squeezes the red ball with white polka dots tight against the tummy with both arms, chin up, a little frown; {doudou} peeks out of a small canvas tote bag on the bench beside; the little red slide behind; no other characters.",
    },
    {
      texte:
        "Un garçon s'approcha. « On joue ensemble ? » {prenom} cacha le ballon dans son dos. Pfffiou… Le ballon se mit à rapetisser !",
      scene:
        "In the sunny park: Sacha, a little boy with short curly black hair and a blue and white striped sweater, stands with a hopeful smile; {prenom} turns away a little, hiding the red ball with white polka dots behind the back, where it is visibly shrinking with a small puff of air; no plush toy in this picture.",
      presents: ["Sacha"],
    },
    {
      texte:
        "Pfffiou… Pfffiou… Le ballon devint petit comme une orange. Tout pâle. Il ne riait plus du tout. « Qu'est-ce que tu as ? » chuchota {prenom}.",
      scene:
        "Close-up on the park bench: {prenom} looks with worry at a tiny ball, small as an orange, pale faded pink with faded white dots, resting in the open palms; {doudou} peeks out of the canvas tote bag beside; soft light; no other characters.",
    },
    {
      texte:
        "{prenom} réfléchit très fort. Le ballon riait quand il sautait. Pas quand il était caché ! Alors {prenom} le lança au garçon : « Boing, boing, à toi ! »",
      scene:
        "In the sunny park: {prenom} throws the small pale ball toward Sacha (little boy, short curly black hair, blue and white striped sweater), who opens his arms to catch it; the ball already turns redder in mid-air; no plush toy in this picture.",
      presents: ["Sacha"],
    },
    {
      texte:
        "BOING ! « Hi hi hi ! » Le ballon rit si fort qu'il grossit d'un coup. Le garçon le renvoya : « Boing, boing, à toi ! Moi, c'est Sacha ! »",
      scene:
        "In the sunny park: Sacha (little boy, short curly black hair, blue and white striped sweater) bounces the ball back to {prenom}; the ball is a shiny bright red football with white polka dots again, with joyful motion lines (no face on the ball); {prenom} laughs, arms open; no plush toy in this picture.",
      presents: ["Sacha"],
    },
    {
      texte:
        "Le ballon devint grand comme une citrouille. BOING sur le toboggan ! BOING sur le banc ! Et BOING… sur la tête de {parent} ! Tout le monde riait.",
      scene:
        "In the sunny park: a red ball with white polka dots as big as a pumpkin bounces gently off the head of {parent} (seen from behind, face not shown); {prenom} and Sacha (little boy, short curly black hair, blue and white striped sweater) laugh, holding their tummies; the little red slide behind.",
      presents: ["Sacha", "{parent}"],
    },
    {
      texte:
        "Une petite fille arriva, puis une autre, puis un garçon. {prenom} leur lança le ballon : « Boing, boing, à toi ! » À chaque passe, il grossissait encore.",
      scene:
        "In the sunny park: {prenom} throws a huge red ball with white polka dots, already taller than the children, toward three other small children in the background (faces not detailed); Sacha (little boy, short curly black hair, blue and white striped sweater) cheers; no plush toy in this picture.",
      presents: ["Sacha"],
    },
    {
      texte:
        "Le ballon était si gros qu'il fallait le pousser tous ensemble. « Hi hi hi ! » Les feuilles tremblaient, les pigeons s'envolaient. Quelle partie !",
      scene:
        "In the sunny park: {prenom}, Sacha (little boy, short curly black hair, blue and white striped sweater) and a few small children (faces not detailed) push together a giant red ball with white polka dots, much taller than them; leaves shake on the chestnut tree; pigeons fly up; pure joy; no plush toy in this picture.",
      presents: ["Sacha"],
    },
    {
      texte:
        "Le soir, le ballon redevint petit comme avant. {prenom} le posa au pied du lit et serra {doudou}. « Demain, on joue avec Sacha ? » Et le ballon gloussa : « Hi hi… »",
      scene:
        "A cosy child's bedroom at night in warm lamplight: {prenom} lies in bed hugging {doudou}, smiling sleepily; at the foot of the bed rests the shiny red ball with white polka dots, football size again, glowing very softly; no other characters.",
    },
  ],
  passages: {},
};
