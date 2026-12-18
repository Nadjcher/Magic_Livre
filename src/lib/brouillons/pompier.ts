import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-pompier",
  themeId: "pompier",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 6,
  titre: "{prenom}, petit pompier",
  ritournelle: "« Pin-pon, pin-pon, on arrive ! »",
  resume:
    "Ce matin, {prenom} a mis son costume de pompier. Dans le jardin, son petit camion rouge se met à grandir, grandir… jusqu'à devenir un vrai camion ! Des fleurs qui ont soif, un chaton coincé tout en haut d'un arbre : pin-pon, pin-pon, {prenom} et {doudou} arrivent !",
  faits:
    "Le petit camion rouge {de_prenom} grandit pour de vrai quand on dit « Pin-pon ». {prenom} a arrosé les tulipes de Madame Rose, la voisine, et a fait descendre Caramel, son chaton, du grand cerisier. Le soir, le camion est redevenu tout petit.",
  tenueHeros:
    "a child's red firefighter costume: a red jacket with yellow reflective stripes (no letters, no badge), navy trousers, small black rubber boots, a shiny red helmet",
  reglesImage:
    "THE SAME sunny family garden: green lawn, a low hedge with the neighbour's garden behind it, red and yellow tulips, a big cherry tree with green leaves and red cherries. " +
    "THE FIRE TRUCK: a cheerful round red toy-like fire truck with a silver ladder, a coiled yellow hose and one big red button; small as a toy on pages 1 and 10, as big as a car on pages 2 to 9; no letters, no numbers, no logo. " +
    "Gentle rescue only: NO fire, no smoke, no flames, no danger, no siren lights at night. " +
    "Caramel: a real living kitten, never a plush toy; the child's cuddly toy is the ONLY plush toy. No letters or numbers anywhere.",
  cast: [
    {
      nom: "Madame Rose",
      visuel:
        "HUMAN OLD WOMAN: a kind cheerful old lady with white curly hair, round glasses, a flowery pink dress, a green gardening apron and a wide straw hat.",
    },
    {
      nom: "Caramel",
      visuel:
        "KITTEN: a real living little ginger kitten with a white chest, big round green eyes and a short fluffy tail; never a plush toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny garden, {prenom} stands facing the viewer in a three-quarter front view, proud and smiling, wearing a red firefighter costume and a shiny red helmet, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); behind {prenom}, a cheerful round red fire truck as big as a car with a silver ladder and a coiled yellow hose; tulips and a big cherry tree; calm blue sky in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Ce matin, {prenom} avait mis son costume de pompier : veste rouge, bottes noires et casque qui brille. Dans le jardin, {il} fit rouler son petit camion. « Pin-pon ! »",
      scene:
        "A sunny family garden in the morning: {prenom}, in a red firefighter costume with a shiny red helmet, kneels on the lawn pushing a small red toy fire truck (toy size, as long as a shoe) through the grass; {doudou} sits on the grass right next to {prenom}; tulips and a big cherry tree behind; no other characters.",
      presents: [],
    },
    {
      texte:
        "Le camion se mit à trembler. Puis il grandit, grandit, GRANDIT… Il était aussi grand qu'une voiture ! Avec une échelle, un tuyau tout enroulé, et une place pour {doudou}.",
      scene:
        "Magic in the sunny garden: the red toy fire truck has just grown as big as a car, with a silver ladder and a coiled yellow hose, little sparkles of light still around it; {prenom}, in the red firefighter costume, steps back with wide amazed eyes, holding {doudou} in both arms; no other characters.",
      presents: [],
    },
    {
      texte:
        "{prenom} grimpa au volant, {doudou} à côté. {Il} appuya sur le gros bouton rouge : « Pin-pon, pin-pon, on arrive ! » Et le camion démarra tout seul.",
      scene:
        "Inside the cab of the big red fire truck: {prenom}, in the red firefighter costume and helmet, sits at the steering wheel and presses a big round red button with a huge smile; {doudou} sits on the seat right next to {prenom}; the sunny garden through the windscreen; no other characters.",
      presents: [],
    },
    {
      texte:
        "Par-dessus la haie, Madame Rose, la voisine, agitait les bras : « Au secours ! Mes fleurs ont soif ! » « Pin-pon, pin-pon, on arrive ! » cria {prenom}.",
      scene:
        "The sunny garden: over the low hedge, Madame Rose, a kind old lady in a straw hat and a green gardening apron, waves both arms; behind her, tulips with drooping heads; {prenom}, in the red firefighter costume, leans out of the window of the big red fire truck, waving back, {doudou} on the seat right next to {prenom}.",
      presents: ["Madame Rose"],
    },
    {
      texte:
        "{prenom} déroula le tuyau. PSCHHHT ! L'eau arrosa les tulipes… et le chapeau de Madame Rose ! « Oups ! » Mais Madame Rose riait, et les tulipes se redressèrent.",
      scene:
        "The neighbour's garden: {prenom}, in the red firefighter costume, holds the yellow hose with both hands, a joyful spray of water arching over the tulips, which stand up straight again, and splashing the wide straw hat of Madame Rose, who laughs; a little rainbow in the spray; no plush toy in this picture.",
      presents: ["Madame Rose"],
    },
    {
      texte:
        "Soudain, un tout petit cri : « Miaou… » Tout en haut du grand cerisier, Caramel, le chaton de Madame Rose, ne savait plus descendre. Il tremblait sur sa branche.",
      scene:
        "The big cherry tree with green leaves and red cherries: high up on a branch, Caramel, a little ginger kitten, clings to the branch with big worried eyes; at the foot of the tree, {prenom}, in the red firefighter costume, looks up, holding {doudou} in one arm; sunny; nothing scary.",
      presents: ["Caramel"],
    },
    {
      texte:
        "« Pin-pon, pin-pon, on arrive ! » {prenom} posa {doudou} au pied de l'arbre et déplia l'échelle. Elle était haute, très haute. {prenom} avait un peu peur. Mais {il} monta.",
      scene:
        "At the foot of the big cherry tree: {prenom}, in the red firefighter costume and helmet, starts climbing the silver ladder of the big red fire truck, which leans safely against the trunk, looking up bravely; {doudou} sits on the grass at the foot of the ladder, right next to {prenom}; Caramel, the little ginger kitten, on a branch above; sunny.",
      presents: ["Caramel"],
    },
    {
      texte:
        "Barreau après barreau, {prenom} arriva tout près de Caramel. {Il} tendit la main, tout doucement : « N'aie pas peur. Je suis là. » Et Caramel sauta dans ses bras. Ronron !",
      scene:
        "Up in the cherry tree, among green leaves and red cherries: {prenom}, in the red firefighter costume and helmet, standing safely on the silver ladder, holds Caramel, the little ginger kitten, against the chest; the kitten purrs with closed eyes; no plush toy in this picture; bright sunny sky.",
      presents: ["Caramel"],
    },
    {
      texte:
        "En bas, Madame Rose serra Caramel contre elle. « Merci, {prenom} ! Tu es {un vrai pompier|une vraie pompière} ! » {prenom} rougit sous son casque, {doudou} dans les bras.",
      scene:
        "At the foot of the cherry tree: Madame Rose, the kind old lady in a straw hat, cuddles Caramel, the little ginger kitten, and smiles at {prenom}; {prenom}, in the red firefighter costume, blushes proudly under the shiny red helmet, holding {doudou} in both arms; the big red fire truck behind; golden afternoon light.",
      presents: ["Madame Rose", "Caramel"],
    },
    {
      texte:
        "Le soir, {parent} vint border {prenom}. Sur la table de nuit, le camion était redevenu tout petit. « Pin-pon, pin-pon… on dort », chuchota {prenom}, {doudou} contre sa joue.",
      scene:
        "A cosy bedroom at night in warm lamplight: {prenom} lies in bed under the duvet pulled up to the chin, {doudou} against the cheek, eyes closing with a smile; the small red toy fire truck and the shiny red helmet on the bedside table; {parent} (seen from behind, face not shown) tucks the duvet in.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
