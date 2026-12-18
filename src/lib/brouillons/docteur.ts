import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-docteur",
  themeId: "docteur",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 2 ans.
  ageMin: 2,
  ageMax: 5,
  titre: "{prenom}, cœur de lion",
  ritournelle: "« Boum, boum, cœur de lion ! »",
  resume:
    "Aujourd'hui, {prenom} va chez le docteur… et {doudou} a un peu peur. Heureusement, {prenom} connaît le cri des braves. Et dans le stéthoscope du docteur, une drôle de surprise attend : boum, boum, boum !",
  faits:
    "Chez le docteur, {prenom} a entendu battre le cœur {de_doudou} dans le stéthoscope. Le docteur a cherché des papillons dans ses oreilles. {prenom} et {doudou} ont chacun un pansement à étoile. Le cri des braves : « Boum, boum, cœur de lion ! »",
  tenueHeros: "a soft red sweater with a small golden lion face, blue jeans, little brown boots",
  reglesImage:
    "THE DOCTOR'S OFFICE: a bright cheerful room with sunny yellow walls, a small examination table with a white paper sheet, a big window with a potted plant, a jar of star-shaped plasters, a little fish tank in the waiting room. " +
    "NEVER show a needle, a syringe, blood or a wound: the vaccine is shown only by the doctor's gentle hand on the child's upper arm and a small round plaster with a yellow star. " +
    "The stethoscope: a friendly blue stethoscope. Bright soft daylight, faces clearly lit, nothing scary. " +
    "The only characters are the child, the child's cuddly toy, the doctor and, on some pages, the parent (from behind); no other patients.",
  cast: [
    {
      nom: "Docteur",
      visuel:
        "HUMAN MAN: a kind smiling family doctor around fifty, round red glasses, short curly grey hair and a short grey beard, a white coat over a green sweater, a blue stethoscope around his neck; gentle and funny.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a bright cheerful doctor's office with sunny yellow walls, {prenom} stands facing the viewer in a three-quarter front view with a proud brave smile, one fist on the hip, holding {doudou} in the other arm against the chest (the ONLY plush toy in the picture); a friendly blue stethoscope hangs around {prenom}'s neck, much too big; a small round plaster with a yellow star on {doudou}; a calm pale yellow wall area in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Aujourd'hui, {prenom} allait chez le docteur. Dans ses bras, {doudou} tremblait un peu. « N'aie pas peur, chuchota {prenom}. Je suis là. »",
      scene:
        "On a sunny street in front of a little doctor's house with a green door: {prenom} walks holding {doudou} tight in both arms and whispers to it reassuringly; {parent} (seen from behind, face not shown) holds the door open; bright morning light.",
    },
    {
      texte:
        "Dans la salle d'attente, il y avait un poisson rouge. Blop, blop. {prenom} apprit à {doudou} le cri des braves : « Boum, boum, cœur de lion ! »",
      scene:
        "A cheerful waiting room with a little fish tank and a goldfish: {prenom} sits on a small chair and shows {doudou} how to puff out the chest like a brave lion, both little fists up; the goldfish watches from the tank; bright daylight; no other characters.",
    },
    {
      texte:
        "Le docteur avait des lunettes rouges et une barbe toute frisée. « Bonjour, {prenom} ! Tu m'aides à soigner {doudou} ? » {prenom} fit oui, très {sérieux|sérieuse}.",
      scene:
        "In the bright doctor's office with sunny yellow walls: the Docteur, a kind man with round red glasses, a curly grey beard and a white coat, crouches to greet {prenom} with a warm smile; {prenom}, holding {doudou}, nods very seriously; a jar of star-shaped plasters on the desk.",
      presents: ["Docteur"],
    },
    {
      texte:
        "Le docteur posa son stéthoscope sur {doudou}. {prenom} écouta dans les tuyaux… Boum, boum ! Le cœur {de_doudou} battait, tout petit, tout doux !",
      scene:
        "In the doctor's office: {doudou} sits on the small examination table; the Docteur (round red glasses, curly grey beard, white coat) holds the round end of a blue stethoscope on {doudou}'s tummy while {prenom} wears the earpieces, eyes wide with wonder; a few tiny golden sparkles around {doudou}'s chest; magical and funny.",
      presents: ["Docteur"],
    },
    {
      texte:
        "« À toi ! » Le docteur posa le stéthoscope sur le cœur {de_prenom}. BOUM, BOUM ! Comme un tambour ! « Boum, boum, cœur de lion ! » cria {prenom}.",
      scene:
        "In the doctor's office: {prenom} sits on the examination table, wearing the blue stethoscope earpieces, listening to the heartbeat with a delighted open smile, fists raised like a little lion; the Docteur (round red glasses, curly grey beard, white coat) holds the round end on {prenom}'s chest, laughing; {doudou} sits beside {prenom}.",
      presents: ["Docteur"],
    },
    {
      texte:
        "Avec sa petite lampe, le docteur regarda dans ses oreilles. « Je cherche des papillons. » Ça chatouillait ! Puis : « Dis AAAAH ! » AAAAAAH !",
      scene:
        "In the doctor's office: the Docteur (round red glasses, curly grey beard, white coat) gently looks into {prenom}'s ear with a small light; {prenom} giggles, shoulders up because it tickles; {doudou} on the table beside; bright and funny.",
      presents: ["Docteur"],
    },
    {
      texte:
        "Puis vint le vaccin. « Ça pique un tout petit peu, comme une fourmi. Et après, ça te protège. » Et {doudou} se cacha les yeux.",
      scene:
        "In the doctor's office: the Docteur (round red glasses, curly grey beard, white coat) explains kindly, sitting at {prenom}'s height, his empty hands open; {prenom} listens bravely on the examination table, holding {doudou}, whose paws cover its eyes; no needle, no syringe anywhere; soft bright light.",
      presents: ["Docteur"],
    },
    {
      texte:
        "{prenom} serra {doudou} très fort et respira : « Boum, boum, cœur de lion ! » Pic ! Une petite fourmi… et c'était déjà fini !",
      scene:
        "Close-up in the doctor's office: {prenom}, on the examination table, hugs {doudou} tight with a brave face, eyes squeezed shut and cheeks puffed; the Docteur's gentle hand rests on {prenom}'s upper arm (only his hand and white sleeve visible); NO needle, NO syringe in the picture; soft bright light.",
      presents: ["Docteur"],
    },
    {
      texte:
        "Le docteur colla un pansement à étoile sur le bras {de_prenom}. Et un autre, tout petit, sur {doudou}. « Deux cœurs de lion le même jour ! »",
      scene:
        "In the doctor's office: the Docteur (round red glasses, curly grey beard, white coat) sticks a tiny round plaster with a yellow star on {doudou}; {prenom} beams with pride, showing a matching star plaster on the upper arm; a jar of star plasters on the desk; joyful light.",
      presents: ["Docteur"],
    },
    {
      texte:
        "Le soir, au lit, {prenom} posa la main sur son cœur. Boum, boum. Puis sur {doudou}. Boum, boum. Même pas peur ! {Il} s'endormit, tout {fier|fière}.",
      scene:
        "A cosy child's bedroom at night in warm lamplight: {prenom} lies in bed under the duvet pulled up to the chest (no clothes visible), one hand on the chest and the other on {doudou}, smiling proudly with sleepy eyes; a small round plaster with a yellow star on {doudou} and one on {prenom}'s arm; peaceful; no other characters.",
    },
  ],
  passages: {},
};
