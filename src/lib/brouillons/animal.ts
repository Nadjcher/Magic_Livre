import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-animal",
  themeId: "animal",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases très courtes : dès 3 ans (le chat de la maison, le soir au lit).
  ageMin: 3,
  ageMax: 7,
  titre: "{prenom} et le ronron des étoiles",
  ritournelle: "« Ronron, ronron… allumez-vous ! »",
  resume:
    "Chaque nuit, c'est le ronron de Mistigri, le chat de la maison, qui allume les étoiles. Mais ce soir, Mistigri est enrhumé : plus de ronron, et plus une étoile dans le ciel ! Avec {doudou}, {prenom} va soigner son ami… et rallumer la nuit.",
  faits:
    "Mistigri, le chat de la maison, dort chaque soir sur le lit {de_prenom}. Son ronron allume les étoiles. Le soir où il était enrhumé, il a parlé à {prenom}, qui l'a soigné avec une couverture et des caresses. C'est un secret entre eux.",
  tenueHeros: "soft light-green pyjamas with small white clouds, felt slippers",
  reglesImage:
    "THE SAME cosy child's bedroom on every page: a bed with a blue duvet, a big window with light curtains open on the night sky over the roofs, a bedside lamp, a soft knitted blanket in pale blue. " +
    "MISTIGRI: a real living cat, walks on four paws, never wears clothes, never stands up like a person, never a plush toy; he only opens his mouth a little when he talks. " +
    "THE SKY through the window: completely starless and deep blue on pages 3 and 4 (only one tiny star that goes out on page 4); then stars light up little by little: one star on page 6, a shooting star on page 7, many stars on page 8, a sky full of stars on pages 9 and 10. " +
    "LUMINOUS NIGHT on every page: warm lamplight and moonlit blue, the child's face and the cat always clearly lit, never a dark muddy picture. " +
    "The child's cuddly toy is the ONLY plush toy. The parent only on page 2, seen from behind. Nothing scary.",
  cast: [
    {
      nom: "Mistigri",
      visuel:
        "CAT: a real round fluffy house cat with long cream fur and soft orange patches, a white belly, a pink nose, long white whiskers, big amber eyes, a little blue collar with a tiny silver bell; the size of a real cat; never clothes, never a plush toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: a cosy bedroom at night; {prenom} sits up in bed under the blue duvet, facing the viewer in a three-quarter front view, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture) and smiling; curled on the duvet beside {prenom}, Mistigri, a fluffy cream-and-orange cat with a blue collar and a tiny silver bell, purrs with closed eyes; through the big window, a deep blue night sky full of twinkling stars fills the upper third, calm for the title.",
  pages: [
    {
      texte:
        "Chaque soir, Mistigri, le chat de la maison, dormait sur le lit {de_prenom}. Il ronronnait comme un petit moteur. Mais ce soir, pas de ronron. Juste… « Atchoum ! »",
      scene:
        "A cosy bedroom in warm lamplight: {prenom} sits in bed hugging {doudou} and looks with surprise at Mistigri, a fluffy cream-and-orange cat with a blue collar, curled on the blue duvet and sneezing a tiny sneeze; the big window shows a deep blue evening sky.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "{parent} éteignit la lumière. « Bonne nuit, tous les trois. » Alors Mistigri ouvrit un œil et… parla ! « Psst, {prenom}. J'ai un gros problème. »",
      scene:
        "The bedroom at night: {parent} (seen from behind, face not shown) stands at the door, a hand on the light switch; in bed, {prenom} hugs {doudou} with wide astonished eyes while Mistigri (fluffy cream-and-orange cat, blue collar) has opened one amber eye and looks straight at {prenom}; soft moonlight.",
      presents: ["Mistigri", "{parent}"],
    },
    {
      texte:
        "« Chaque nuit, mon ronron allume les étoiles. Mais je suis enrhumé. Regarde ! » Par la fenêtre, le ciel était tout noir. Pas une seule étoile !",
      scene:
        "The bedroom at night: Mistigri (fluffy cream-and-orange cat, blue collar) sits on the windowsill, a paw pointing at the window; outside, the deep blue sky over the roofs has NO star at all; {prenom} kneels on the bed beside the window, holding {doudou}, looking out; the room softly lit by the bedside lamp.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "{prenom} essaya de ronronner à sa place : « Rrrrrr ! » Une étoile minuscule s'alluma… et s'éteignit. Pfuit ! Mistigri pouffa : « Pas mal, pour un humain. »",
      scene:
        "The bedroom at night: {prenom} kneels on the bed, eyes closed and cheeks puffed, trying hard to purr; through the window, one single tiny star flickers out in the empty deep blue sky; Mistigri (fluffy cream-and-orange cat, blue collar) watches with an amused look; {doudou} on the pillow.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "{prenom} réfléchit. Quand {il} avait un rhume, {parent} lui faisait un câlin, bien au chaud. Alors {prenom} enroula Mistigri dans sa couverture toute douce.",
      scene:
        "On the bed in warm lamplight: {prenom} carefully wraps Mistigri (fluffy cream-and-orange cat, blue collar) in a soft pale blue knitted blanket, only his head and pink nose peeking out; {doudou} sits on the pillow beside; tender moment; no other characters.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "Puis {il} le gratta derrière les oreilles, tout doucement. Rrr… rrr… « Ronron, ronron… allumez-vous ! » chuchota {prenom}. Une étoile s'alluma !",
      scene:
        "On the bed: {prenom} gently scratches behind the ears of Mistigri (fluffy cream-and-orange cat, blue collar), wrapped in the pale blue blanket, eyes closed with pleasure; through the window, one bright star has just lit up in the deep blue sky; {doudou} on the pillow beside.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "ATCHOUM ! Une étoile filante traversa le ciel, toute surprise. {prenom} éclata de rire. Mistigri aussi. Et quand un chat rit… il ronronne !",
      scene:
        "The bedroom at night: Mistigri (fluffy cream-and-orange cat, blue collar), wrapped in the pale blue blanket, sneezes; through the window a sparkling shooting star zips across the sky; {prenom} laughs with both hands on the tummy; {doudou} on the pillow beside; joyful.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "{prenom} et Mistigri chantèrent ensemble : « Ronron, ronron… allumez-vous ! » Dix étoiles, cent étoiles, mille étoiles s'allumèrent !",
      scene:
        "On the bed by the window: {prenom}, hugging {doudou}, and Mistigri (fluffy cream-and-orange cat, blue collar) side by side, both looking up; outside, dozens and dozens of stars light up all over the deep blue sky above the roofs; wonder; warm light on their faces.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "Le ronron devint énorme, comme un gros camion très gentil. Tout le ciel brillait. « Merci, dit Mistigri. Tu es {le meilleur docteur|la meilleure docteure} des chats. »",
      scene:
        "The bedroom bathed in starlight: Mistigri (fluffy cream-and-orange cat, blue collar), out of the blanket, rubs his head against {prenom}'s cheek, purring happily; {prenom} giggles, holding {doudou}; through the window the sky is full of twinkling stars.",
      presents: ["Mistigri"],
    },
    {
      texte:
        "Mistigri se roula en boule sur les pieds {de_prenom}. {prenom} serra {doudou} et souffla, tout bas : « Ronron, ronron… allumez-vous ! » Et {il} s'endormit.",
      scene:
        "The calm bedroom at night: {prenom} sleeps in bed under the blue duvet with {doudou} against the cheek; Mistigri (fluffy cream-and-orange cat, blue collar) sleeps curled in a ball on the duvet over {prenom}'s feet; through the window, a sky full of stars; peaceful soft moonlit blue.",
      presents: ["Mistigri"],
    },
  ],
  passages: {},
};
