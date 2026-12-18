import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-danse",
  themeId: "danse",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "Le grand spectacle {de_prenom}",
  ritournelle: "« Un pas, deux pas, je tourne… et je m'envole ! »",
  resume:
    "Demain, {prenom} danse le coquelicot au grand spectacle. Quand {il} tourne, de vrais pétales s'envolent de son costume ! Mais sur scène, devant tout ce monde, les pas s'envolent aussi… Avec {doudou} et son amie Jade, {prenom} va trouver une façon bien à {lui|elle} de danser.",
  faits:
    "Au spectacle de danse, {prenom} danse le coquelicot (tunique rouge en pétales, couronne de feuilles) et son amie Jade le bleuet. Quand {prenom} danse pour de vrai, des pétales s'envolent et des fleurs poussent. {prenom} a inventé le bond de grenouille quand {il} a oublié un pas. Madame Plume est la maîtresse de danse.",
  tenueHeros:
    "a red poppy dance costume: a soft red tunic with a petal-shaped hem over black leggings, a little crown of green leaves on the head, soft white dance slippers",
  remplacants: { Jade: "Lou" },
  reglesImage:
    "THE STAGE: a wooden stage with a red velvet curtain and a painted paper backdrop of a golden wheat field with a big paper sun; soft warm spotlights. " +
    "THE AUDIENCE: only soft silhouettes in the dim hall, faces never shown. A small wooden chair at the side of the stage where the cuddly toy sits. " +
    "PETALS: soft red poppy petals and blue cornflower petals floating in the air; real red poppies growing from the stage floor when the magic happens. " +
    "Other dancers only in the background, small, faces not detailed. Nothing scary. No letters or numbers anywhere. The child's cuddly toy is the ONLY plush toy.",
  cast: [
    {
      nom: "Jade",
      visuel:
        "HUMAN GIRL: a little girl about the hero's age and height, curly black hair in a puff, a blue cornflower dance costume (a soft blue tunic with a petal-shaped hem over white leggings, a crown of blue flowers), white dance slippers; never looks like the hero.",
    },
    {
      nom: "Madame Plume",
      visuel:
        "HUMAN WOMAN: a kind slender dance teacher with grey hair in a neat bun, a long lilac wrap cardigan over a black dance outfit and a long flowing grey skirt, soft dance shoes.",
    },
  ],
  couverture:
    "Book cover, medium shot: on a wooden stage with a red velvet curtain, {prenom} stands facing the viewer in a three-quarter front view, in a red poppy dance costume with a little crown of green leaves, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), the other arm raised gracefully; soft red petals float all around and a few real red poppies grow from the stage floor; a soft warm spotlight; calm dark-red curtain area in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Demain, c'était le grand spectacle de danse ! Dans le salon, {prenom} essaya son costume de coquelicot : une tunique rouge en pétales et une couronne de feuilles. {Il} répéta sa danse devant {doudou} : « Un pas, deux pas, je tourne… et je m'envole ! » Pendant qu'{il} tournait, trois pétales tout doux s'envolèrent de sa tunique. De vrais pétales !",
      scene:
        "A cosy living room in the evening in warm lamplight: {prenom}, in a red poppy dance costume with a crown of green leaves, twirls on tiptoe with arms open; three soft real red petals fly away from the hem of the tunic; {doudou} sits on a cushion on the floor right next to {prenom}, watching; no other characters.",
      presents: [],
    },
    {
      texte:
        "{prenom} rattrapa les pétales au vol. {parent} rangeait la vaisselle et n'avait rien vu. Mais {doudou}, si. Alors {prenom} lui chuchota à l'oreille : « C'est un secret. Quand je danse pour de vrai, ça fait pousser des fleurs. » Demain, on verrait bien.",
      scene:
        "The cosy living room in the evening: {prenom}, in the red poppy costume, holds three red petals in one open palm and whispers into the ear of {doudou}, held in the other arm, with a mischievous smile; in the background, {parent} (seen from behind, face not shown) puts plates away in a cupboard.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Le lendemain, derrière le grand rideau rouge, ça chuchotait, ça gigotait. {prenom} avait les jambes en coton. À côté, Jade, le petit bleuet, se mordait les lèvres. « J'ai peur », souffla Jade. « Moi aussi », avoua {prenom}. {doudou} attendait sur une petite chaise, au bord de la scène.",
      scene:
        "Backstage behind a big red velvet curtain, in soft warm light: {prenom}, in the red poppy costume, stands with wobbly knees and a nervous face; next to {prenom}, Jade, a little girl in a blue cornflower costume, bites her lip; {doudou} sits on a small wooden chair right next to {prenom}; other small dancers far in the background, faces not detailed.",
      presents: ["Jade"],
    },
    {
      texte:
        "Madame Plume, la maîtresse de danse, frappa dans ses mains : « À vous, les fleurs des champs ! » Le rideau s'ouvrit. FLOUF ! Une grande lumière, et dans la salle, plein, plein de monde. {prenom} ne bougeait plus. Ses pas ? Envolés. Tous partis. Même le premier.",
      scene:
        "On the wooden stage, the red velvet curtain just opened: {prenom}, in the red poppy costume, stands frozen in a warm spotlight, eyes wide; Madame Plume, the kind dance teacher with a grey bun and a lilac cardigan, claps her hands at the side of the stage; the audience only soft silhouettes in the dim hall; the painted wheat-field backdrop behind; no plush toy in this picture.",
      presents: ["Madame Plume"],
    },
    {
      texte:
        "La musique commença. Jade se mit à pleurer tout bas. Alors {prenom} regarda {doudou}, sur sa petite chaise, et décida de danser pour {doudou}, rien que pour {doudou}. {Il} prit la main de Jade et chuchota : « Un pas, deux pas, je tourne… et je m'envole ! »",
      scene:
        "On the stage in a warm spotlight: {prenom}, in the red poppy costume, takes the hand of Jade, the little girl in a blue cornflower costume with a tear on her cheek, and smiles at her bravely; {doudou} sits on the small wooden chair at the side of the stage, right next to {prenom}; audience silhouettes in the dim hall.",
      presents: ["Jade"],
    },
    {
      texte:
        "Au premier pas, des pétales rouges et bleus jaillirent des costumes. Au deuxième pas, de vrais coquelicots poussèrent sur la scène : pop, pop, pop ! Et quand {prenom} et Jade tournèrent, le décor de papier se mit à onduler comme un vrai champ de blé, sous un vrai soleil. Dans la salle, tout le monde fit : « Oooooh ! »",
      scene:
        "Magic on the stage: {prenom}, in the red poppy costume, and Jade, in the blue cornflower costume, dance hand in hand; red and blue petals burst from their costumes and swirl in the air; real red poppies pop up from the wooden stage floor; the painted wheat-field backdrop ripples like a real field under a glowing sun; no plush toy in this picture.",
      presents: ["Jade"],
    },
    {
      texte:
        "Mais au milieu de la danse, {prenom} oublia un pas. Oups ! Tant pis : {il} en inventa un. Un bond de grenouille, les bras en l'air, BOING ! La salle éclata de rire. Jade fit pareil, BOING ! Et bientôt, toutes les fleurs des champs sautaient comme des grenouilles.",
      scene:
        "On the flowery stage: {prenom}, in the red poppy costume, does a big funny frog jump, knees bent and arms in the air, with a cheeky grin; Jade, in the blue cornflower costume, copies the jump, laughing; petals and poppies all around; small dancers in the background jumping too, faces not detailed; no plush toy in this picture.",
      presents: ["Jade"],
    },
    {
      texte:
        "Pour le final, {prenom} et Jade crièrent ensemble : « Un pas, deux pas, je tourne… et je m'envole ! » Ça tournait si vite que leurs pieds quittèrent la scène. Juste un tout petit peu, le temps d'une pluie de pétales.",
      scene:
        "The grand finale: {prenom}, in the red poppy costume, and Jade, in the blue cornflower costume, spin hand in hand so fast that their feet lift just a little above the stage floor, in a whirl of red and blue petals; a warm spotlight; the audience silhouettes in the dim hall; no plush toy in this picture.",
      presents: ["Jade"],
    },
    {
      texte:
        "CLAP, CLAP, CLAP ! Toute la salle applaudissait, et {parent} plus fort que tout le monde. Madame Plume se pencha vers {prenom} : « Ton bond de grenouille, c'était la plus belle idée du spectacle. » {prenom} récupéra {doudou} et fit sa plus belle révérence.",
      scene:
        "On the stage covered with petals and poppies: {prenom}, in the red poppy costume, makes a deep bow, holding {doudou} in one arm; Madame Plume, the dance teacher with a grey bun and a lilac cardigan, smiles proudly at the side; in the front row of the audience, {parent} (seen from behind, face not shown) claps with raised hands among soft silhouettes.",
      presents: ["Madame Plume", "{parent}"],
    },
    {
      texte:
        "Le soir, {prenom} s'endormit, {doudou} contre sa joue, la couronne de feuilles sur la table de nuit. Sur l'oreiller, un pétale rouge était resté. Tout bas, {il} murmura : « Un pas, deux pas… dodo. »",
      scene:
        "A cosy bedroom at night in warm lamplight: {prenom} sleeps in bed under the duvet pulled up to the chin, {doudou} against the cheek, a soft smile; one red petal on the pillow; the little crown of green leaves on the bedside table; no other characters.",
      presents: [],
    },
  ],
  passages: {},
};
