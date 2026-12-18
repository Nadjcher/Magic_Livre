import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-grand-lit",
  themeId: "grand-lit",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 2 ans.
  ageMin: 2,
  ageMax: 5,
  titre: "Le grand lit {de_prenom}",
  ritournelle: "« Grand lit, grand lit, vogue dans la nuit ! »",
  resume:
    "Ce soir, {prenom} dort pour la première fois dans son grand lit. Il est si grand ! Mais quand {prenom} dit les mots magiques, l'oreiller devient une voile, et le grand lit s'envole dans la nuit, jusqu'à une petite étoile qui n'arrive pas à dormir…",
  faits:
    "Le grand lit {de_prenom} devient un bateau quand on dit « Grand lit, grand lit, vogue dans la nuit ! ». {prenom} a bordé une petite étoile dans un nuage, comme {parent} le fait chaque soir. Depuis, l'étoile brille à sa fenêtre.",
  tenueHeros: "soft blue pyjamas with small white stars, bare feet",
  reglesImage:
    "THE SAME cosy child's bedroom: a NEW big wooden bed with a soft white pillow and a light blue duvet, a small round night light glowing warm orange on the bedside table, a door left slightly open with a thin line of warm hallway light, a window with the night sky. " +
    "THE BED BOAT: when it sails, it is the same big wooden bed floating gently in the sky, the white pillow standing up and puffed like a sail; never a real ship, never water, never falling. " +
    "LUMINOUS NIGHT on every page: moonlit blue sky, soft clouds, warm light from the night light or the stars; the child's face and the cuddly toy always clearly lit, never a dark muddy picture, nothing scary. " +
    "The rooftops below: small cosy houses with lit windows, seen from high above.",
  cast: [
    {
      nom: "Étoile",
      visuel:
        "STAR: a tiny five-pointed star as small as a child's hand, glowing soft golden yellow, with a sweet round little face (small closed-mouth smile or a little pout, two tiny dot eyes); light as a feather, floats in the air; never a plush toy, never a sticker.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} sits up in a big wooden bed floating gently among soft clouds in a moonlit blue night sky, facing the viewer in a three-quarter front view with a wide happy smile, holding {doudou} in both arms against the chest (the ONLY plush toy in the picture); the white pillow stands up behind {prenom}, puffed like a sail; small cosy rooftops with lit windows far below; calm deep-blue starry sky in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Ce soir, c'était la première nuit dans le grand lit. Il était grand, si grand ! Au milieu, {prenom} se sentait tout {petit|petite}, avec {son_doudou} {doudou}.",
      scene:
        "A cosy child's bedroom at night lit by a small warm orange night light: {prenom} sits in the middle of a NEW big wooden bed under a light blue duvet, looking very small in it, hugging {doudou} with a slightly unsure face; the door slightly open with a thin line of warm hallway light; no other characters.",
    },
    {
      texte:
        "{parent} borda la couette et fit un bisou. « Tu sais, les grands lits savent voyager. Il faut juste les mots magiques… » Et la porte resta un peu ouverte.",
      scene:
        "The cosy bedroom at night: {parent} (seen from behind, face not shown) leans over the big wooden bed to tuck the light blue duvet around {prenom}, who holds {doudou} and listens with curious eyes; the small night light glows warm orange; warm and tender.",
    },
    {
      texte:
        "{prenom} réfléchit. Puis {il} chuchota : « Grand lit, grand lit, vogue dans la nuit ! » Pouf ! L'oreiller se gonfla comme une voile.",
      scene:
        "Magical moment in the cosy bedroom: {prenom}, sitting up in the big wooden bed with {doudou} in one arm, watches wide-eyed as the white pillow stands up and puffs out like a sail; tiny golden sparkles swirl around the bed; the night light glows warm orange; no other characters.",
    },
    {
      texte:
        "« Grand lit, grand lit, vogue dans la nuit ! » Le lit glissa par la fenêtre, au-dessus des toits. Flic, flac, faisaient les nuages. Ça chatouillait le ventre !",
      scene:
        "High in the moonlit blue night sky: the big wooden bed floats gently over small cosy rooftops with lit windows, its white pillow puffed like a sail; {prenom} holds the edge of the bed and laughs, {doudou} tucked under one arm; soft clouds brush the light blue duvet; nothing scary; no other characters.",
    },
    {
      texte:
        "Sur un nuage, une petite étoile pleurait. « Le ciel est trop grand pour moi. Je n'arrive pas à dormir ! » Ça, {prenom} connaissait bien.",
      scene:
        "Among soft clouds in the moonlit night sky: Étoile, a tiny glowing golden star with a sweet little pouting face, sits alone on a small cloud with a shiny tear; the big wooden bed floats beside the cloud and {prenom} leans over the edge to look at her kindly, {doudou} in one arm; gentle light.",
      presents: ["Étoile"],
    },
    {
      texte:
        "{prenom} prit un bout de nuage tout doux et borda l'étoile, comme {parent} le fait chaque soir. Puis {il} lui fit un bisou. Smack !",
      scene:
        "In the moonlit night sky: {prenom}, kneeling at the edge of the floating bed, gently tucks a little piece of soft white cloud like a blanket around Étoile, a tiny glowing golden star, and gives her a kiss; {doudou} sits on the pillow behind {prenom}; tender soft light.",
      presents: ["Étoile"],
    },
    {
      texte:
        "« Ferme les yeux. Les grands lits, c'est fait pour rêver en grand. » L'étoile bâilla, sourit… et s'endormit en brillant tout doux.",
      scene:
        "In the moonlit night sky: Étoile, a tiny golden star, sleeps peacefully on her little cloud under her cloud blanket, glowing softly with a tiny smile; {prenom} watches from the edge of the floating bed, a finger on the lips, {doudou} in one arm; calm and tender.",
      presents: ["Étoile"],
    },
    {
      texte:
        "{prenom} bâilla aussi. « Grand lit, grand lit, vogue dans la nuit ! » Et le lit redescendit, tout doucement, jusqu'à la fenêtre.",
      scene:
        "The big wooden bed glides gently down through the moonlit blue sky toward a cosy lit bedroom window among small rooftops, its pillow sail softly deflating; {prenom} yawns, hugging {doudou}; behind, a tiny golden star glows high on a cloud; peaceful; no other characters close by.",
    },
    {
      texte:
        "Tout était là : la veilleuse, la porte entrouverte, la voix de {parent} dans le couloir. « Grand lit, grand lit… bonne nuit », murmura {prenom}.",
      scene:
        "The cosy bedroom at night: the big wooden bed is back in its place; {prenom} snuggles under the light blue duvet with {doudou}, eyes half closed, smiling; the small night light glows warm orange; the door slightly open with warm hallway light; no other characters.",
    },
    {
      texte:
        "{prenom} s'étira de tout son long, comme un{|e} {grand|grande}. Il y avait de la place pour rêver ! À la fenêtre, une petite étoile clignait. Dodo.",
      scene:
        "The calm cosy bedroom at night: {prenom} sleeps peacefully, stretched out across the big wooden bed with {doudou} against the cheek; through the window, one tiny golden star twinkles brighter than the others; the night light glows warm orange; peaceful soft night colours; no other characters.",
    },
  ],
  passages: {},
};
