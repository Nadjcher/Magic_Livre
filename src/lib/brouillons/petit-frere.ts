import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-petit-frere",
  themeId: "petit-frere",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 2 ans.
  ageMin: 2,
  ageMax: 6,
  titre: "{prenom} et les bulles du bébé",
  ritournelle: "« Coucou, bébé ! C'est moi ! »",
  resume:
    "Aujourd'hui, le bébé arrive à la maison. Quand sa toute petite main attrape le doigt {de_prenom}, pop ! une bulle dorée s'envole. Mais le bébé prend beaucoup de place, et il pleure si fort… Avec {doudou}, {prenom} va trouver ce que personne d'autre ne sait faire.",
  faits:
    "Quand le bébé est content, des bulles dorées s'envolent : c'est un secret entre {prenom} et le bébé. Le bébé ne s'arrête de pleurer que pour {prenom}, qui lui fait « Coucou, bébé ! C'est moi ! » avec {doudou}. {parent} l'a dit : le cœur ne se coupe pas en deux, il grandit.",
  tenueHeros: "a soft blue jumper with a small white star, beige trousers, red slippers",
  reglesImage:
    "THE SAME cosy family home on every page: a bright living room with a sofa, a soft rug and a low wooden table, a white wooden cradle with a pale-yellow blanket. " +
    "THE GOLDEN BUBBLES: round shimmering golden bubbles, like soap bubbles made of light, the size of a ping-pong ball, floating up softly; only around the baby and the child. " +
    "THE BABY: always a newborn wrapped in the same pale-yellow knitted blanket with a pale-yellow knitted bonnet, held in an adult's arms or lying in the white cradle; tiny, never older than a few weeks. " +
    "The child's cuddly toy is the ONLY plush toy: no toys in the cradle. Faces always clearly lit.",
  cast: [
    {
      nom: "Bébé",
      visuel:
        "HUMAN BABY: a tiny newborn baby wrapped in a soft pale-yellow knitted blanket, a pale-yellow knitted bonnet, round pink cheeks and tiny hands; the same skin tone as the hero; never older than a few weeks, never looks like the hero.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a bright cosy living room, {prenom} kneels beside a white wooden cradle in a three-quarter view facing the viewer, smiling with wonder, holding {doudou} in one arm (the ONLY plush toy); in the cradle, a tiny newborn Bébé in a pale-yellow blanket and bonnet holds {prenom}'s finger, and round shimmering golden bubbles float up between them; a calm warm cream wall in the upper third for the title.",
  pages: [
    {
      texte:
        "C'était un grand jour. Le petit berceau était prêt, les minuscules chaussettes aussi. {prenom} attendait à la fenêtre avec {doudou}. Le bébé arrivait !",
      scene:
        "A bright cosy living room: {prenom} kneels on the sofa looking out of the window, holding {doudou}, excited; the white wooden cradle with a pale-yellow blanket ready nearby, tiny socks on its edge; daylight; no other characters.",
      presents: [],
    },
    {
      texte:
        "La porte s'ouvrit. Dans les bras de {parent}, il y avait un tout petit bébé, tout chaud, tout doux. {prenom} tendit un doigt. Le bébé l'attrapa, très fort.",
      scene:
        "In the entrance: {parent} (seen from behind, face not shown) crouches down holding the newborn Bébé wrapped in a pale-yellow blanket; {prenom} holds out one finger, and the baby's tiny hand grips it; {doudou} in {prenom}'s other arm; soft daylight.",
      presents: ["{parent}", "Bébé"],
    },
    {
      texte: "Et pop ! Une bulle dorée s'envola. Puis une autre. Pop, pop ! {prenom} ouvrit de grands yeux. C'était un secret, rien qu'à eux deux.",
      scene:
        "Close-up by the white cradle: the newborn Bébé in a pale-yellow blanket holds {prenom}'s finger; round shimmering golden bubbles float up between them; {prenom} looks at them with wide eyes of wonder, {doudou} in the other arm; warm light; no other characters.",
      presents: ["Bébé"],
    },
    {
      texte:
        "Mais le bébé prenait beaucoup de place. {parent} le berçait, le changeait, le nourrissait… {prenom} se cacha sous la table avec {doudou}. « Et moi ? »",
      scene:
        "The living room: in the background, {parent} (seen from behind, face not shown) rocks the baby wrapped in a pale-yellow blanket; in the foreground, {prenom} sits under the low wooden table hugging {doudou}, a little sad; soft light.",
      presents: ["{parent}", "Bébé"],
    },
    {
      texte:
        "{parent} se glissa sous la table. « Mon cœur ne se coupe pas en deux. Il grandit, pour vous deux. » Et ce fut un câlin géant.",
      scene:
        "Under the low wooden table: {parent} (seen from behind, face not shown, an adult much bigger than the child) has crawled under too, a funny tight fit, and wraps {prenom} in a huge hug; {prenom} smiles, holding {doudou}; cosy light.",
      presents: ["{parent}"],
    },
    {
      texte: "Ouin ! Ouiiin ! Le bébé pleurait. {parent} le berça, chanta, marcha. Rien à faire : le bébé pleurait encore plus fort.",
      scene:
        "The living room: {parent} (seen from behind, face not shown) walks up and down rocking the crying Bébé in a pale-yellow blanket; {prenom} watches from the sofa with {doudou}, thinking hard; no bubbles; soft daylight.",
      presents: ["{parent}", "Bébé"],
    },
    {
      texte: "{prenom} eut une idée. {Il} se cacha derrière {doudou}… et surgit d'un coup : « Coucou, bébé ! C'est moi ! »",
      scene:
        "By the white cradle: {prenom} pops out from beside {doudou}, held up next to the face, playing peekaboo with a big funny face, the face clearly visible; in the cradle, the Bébé in a pale-yellow blanket stops crying, surprised; no other characters.",
      presents: ["Bébé"],
    },
    {
      texte: "Le bébé ouvrit de grands yeux. « Coucou, bébé ! C'est moi ! » Le bébé rit. Pop, pop, pop ! Des bulles dorées remplirent toute la maison.",
      scene:
        "The living room filled with round shimmering golden bubbles floating everywhere: {prenom}, leaning over the white cradle with {doudou} in one arm, laughs; the Bébé in a pale-yellow blanket laughs back, tiny hands up; warm golden light; no other characters.",
      presents: ["Bébé"],
    },
    {
      texte:
        "« Il n'y a que toi pour le faire rire comme ça ! » dit {parent}. {prenom} se redressa, {tout fier|toute fière}. {Il} était {le grand frère|la grande sœur} !",
      scene:
        "The living room with a few golden bubbles still floating: {prenom} stands very straight and proud, chest out, holding {doudou}; behind, {parent} (seen from behind, face not shown) holds the calm smiling Bébé in a pale-yellow blanket; warm light.",
      presents: ["{parent}", "Bébé"],
    },
    {
      texte: "Le soir, {prenom} se pencha sur le berceau. « Coucou, bébé ! C'est moi. Bonne nuit. » Une petite bulle dorée monta, monta… jusqu'à la lune.",
      scene:
        "Night, soft lamplight: {prenom}, with {doudou} under one arm, leans over the white cradle where the Bébé sleeps in a pale-yellow blanket; one small golden bubble floats up toward the window and the moon; calm; no other characters.",
      presents: ["Bébé"],
    },
    {
      texte: "Puis {parent} borda {prenom} dans son lit. Un bisou pour le bébé, un bisou pour {prenom}. Les cœurs, ça grandit toujours.",
      scene:
        "A cosy child's bedroom at night: {prenom} lies in bed hugging {doudou}, smiling with eyes closing; {parent} (seen from behind, face not shown) bends to tuck in the duvet; a little golden bubble floats near the night light; calm and warm.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
