import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-pot",
  themeId: "pot",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 2 ans.
  ageMin: 2,
  ageMax: 4,
  titre: "Le pot coccinelle {de_prenom}",
  ritournelle: "« Toc, toc, toc… vite, au pot ! »",
  resume:
    "Ce matin, un pot tout rouge à pois noirs attend {prenom}, rond comme une coccinelle. Mais il ne se passe rien ! Puis ses pois se mettent à briller, et une petite voix chuchote un secret… Toc, toc, toc… vite, au pot !",
  faits:
    "Le pot {de_prenom} ressemble à une coccinelle : rouge à pois noirs. Quand {prenom} fait pipi dedans, ses pois brillent comme des étoiles et il chante « Tirelipot ! ». Les couches {de_prenom} sont parties en volant chez les bébés qui en ont encore besoin.",
  tenueHeros: "a soft green t-shirt with a small yellow sun, comfy red trousers, bare feet",
  reglesImage:
    "THE SAME bright cosy child's bedroom on every page: a wooden toy shelf, a soft blue round rug, a low bed with a yellow duvet, a big window with white curtains. " +
    "THE LADYBIRD POTTY: always the same small round shiny red plastic potty with big black polka dots, shaped like a ladybird, standing in a corner of the bedroom; it NEVER has a face, eyes or a mouth; when it is happy its black dots glow softly golden like little stars. " +
    "The child is ALWAYS fully dressed: NEVER show the child sitting bare on the potty, never a bottom, never underwear, never pee or a puddle, never a toilet. " +
    "The nappies (only on pages 8 and 9): plain soft white folded nappies with no print, floating like little clouds. " +
    "The only characters are the child, the child's cuddly toy and, on some pages, the parent; nobody else.",
  cast: [],
  couverture:
    "Book cover, medium shot: in a bright cosy bedroom, {prenom} stands facing the viewer in a three-quarter front view with a huge proud smile, one arm raised in victory and {doudou} held in the other arm against the chest (the ONLY plush toy in the picture); beside {prenom} stands a small round shiny red potty with big black polka dots like a ladybird, its dots glowing softly golden like little stars (no face on the potty); a soft blue round rug and a wooden toy shelf behind; a calm pale wall area in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Ce matin, dans la chambre, il y avait un cadeau : un pot rouge à pois noirs, rond comme une coccinelle. « C'est ton pot de {grand|grande} », {dit_parent}.",
      scene:
        "Bright morning in the cosy bedroom: {prenom} discovers a small round shiny red potty with big black polka dots like a ladybird standing on the soft blue rug, eyes wide with delight, {doudou} in one arm; {parent} (seen from behind, face not shown) kneels beside it; sunlight through the white curtains.",
    },
    {
      texte:
        "{prenom} s'assit dessus. Rien. {Il} se releva. Rien. « Il marche pas, ce pot ! » {parent} éclata de rire : « Il attend ton pipi ! »",
      scene:
        "In the cosy bedroom: {prenom}, fully dressed, sits on the closed red ladybird potty and looks down at it with a puzzled frown, chin in hands; {doudou} sits on the rug next to the potty; funny and tender; bright daylight; no other characters.",
    },
    {
      texte:
        "Alors {prenom} joua aux cubes, au camion, à la dînette… Oh oh. Trop tard ! « C'est pas grave, {dit_parent}. Ça arrive à tous les grands. »",
      scene:
        "In the cosy bedroom among scattered toys (blocks, a toy truck, a little tea set): {prenom}, fully dressed, stands still with both hands over the mouth, a surprised 'oh oh' face; {parent} (seen from behind, face not shown) comes in kindly holding a folded pair of clean trousers; {doudou} lies on the rug among the toys; nothing else shown; warm light.",
    },
    {
      texte:
        "{prenom} s'assit près du pot, un peu triste. Soudain, ses pois noirs brillèrent. Une petite voix chuchota : « Toc, toc, toc… vite, au pot ! »",
      scene:
        "Magical moment in the cosy bedroom: {prenom}, fully dressed, sits on the rug next to the red ladybird potty, hugging {doudou}, looking at it in wonder; the potty's black polka dots glow softly golden like little stars, a few tiny golden sparkles float above it; no face on the potty; soft daylight; no other characters.",
    },
    {
      texte:
        "Plus tard, le ventre {de_prenom} gargouilla. {Il} cria : « Toc, toc, toc… vite, au pot ! » {Il} courut… et pssss ! Les pois brillèrent : « Tirelipot ! »",
      scene:
        "In the cosy bedroom: {prenom}, fully dressed, jumps up next to the red ladybird potty with both arms raised in victory and a huge open smile; all the potty's black polka dots glow bright golden like little stars and tiny golden musical sparkles rise from it; {doudou} on the rug nearby; no face on the potty; joyful daylight; no other characters.",
    },
    {
      texte:
        "{prenom} dansa autour du pot. « J'ai réussi ! J'ai réussi ! » {parent} applaudit si fort que {doudou} sauta en l'air. Hop !",
      scene:
        "In the cosy bedroom: {prenom}, fully dressed, dances around the red ladybird potty, its dots still glowing; {doudou} bounces up in the air with joy; {parent} (seen from behind, face not shown) claps hands at the edge of the picture; joyful daylight.",
    },
    {
      texte:
        "Après, {doudou} voulut essayer. {prenom} l'installa sur le pot. « Écoute ton ventre… » Rien. {prenom} rit : « Les doudous, ça fait pas pipi ! »",
      scene:
        "In the cosy bedroom: {doudou} sits on the closed red ladybird potty looking very serious; {prenom}, fully dressed, kneels in front of it laughing, one finger raised like a teacher; bright daylight; no other characters.",
    },
    {
      texte:
        "L'après-midi, {prenom} faisait une tour très haute. Oh ! « Toc, toc, toc… vite, au pot ! » {Il} posa son cube et courut. Tirelipot !",
      scene:
        "In the cosy bedroom: {prenom}, fully dressed, sets down a block next to a tall wobbly block tower and runs toward the red ladybird potty in the corner, whose dots start to glow golden; determined little face; no plush toy in this picture; afternoon light; no other characters.",
    },
    {
      texte:
        "Le soir, {prenom} regarda le paquet de couches. « Moi, j'en ai plus besoin. » {Il} ouvrit la fenêtre. Et pouf ! Les couches s'envolèrent.",
      scene:
        "Golden evening at the open bedroom window: {prenom}, fully dressed, holds the window open and watches in wonder as plain soft white folded nappies float up out of an open package and drift out of the window like little clouds; {doudou} sits on the windowsill; pink and golden sky; no other characters.",
    },
    {
      texte:
        "Elles volaient chez les bébés, comme des petits nuages. « Au revoir, les couches ! » {prenom} se coucha, tout {fier|fière}. Dans le coin, le pot brillait.",
      scene:
        "The cosy bedroom at dusk: {prenom} lies in the low bed under the yellow duvet pulled up to the chin (no clothes visible) hugging {doudou}, smiling proudly with sleepy eyes; through the window, small white nappies float away in the sky like little clouds; in the corner, the red ladybird potty's dots glow softly golden like a night light; peaceful; no other characters.",
    },
  ],
  passages: {},
};
