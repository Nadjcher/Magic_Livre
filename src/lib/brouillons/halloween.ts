import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-halloween",
  themeId: "halloween",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "{prenom} et le tout petit monstre",
  ritournelle: "« Bouh ! Même pas peur ! »",
  resume:
    "C'est le soir d'Halloween. Toc, toc, toc : sur le paillasson, un tout petit monstre vert tremble comme un flan. Il a peur… des enfants déguisés ! Avec {doudou} et son costume de citrouille, {prenom} va lui montrer qu'il n'y a rien à craindre. Bouh ! Même pas peur !",
  faits:
    "Le soir d'Halloween, {prenom} avait un costume de citrouille. Grignou, un petit monstre vert pas plus haut qu'une botte, avait peur des enfants déguisés ; {prenom} l'a porté dans son seau à bonbons et lui a appris à crier « Bouh ! Même pas peur ! ». Le fantôme était Léon, le petit voisin ; la sorcière, Madame Rose, la voisine. La citrouille de la fenêtre fait des clins d'œil.",
  tenueHeros:
    "a round padded orange pumpkin costume over a long-sleeved black top, black leggings, black sneakers, and a small orange pumpkin hat with a short green stalk and one leaf",
  remplacants: { Léon: "Jules" },
  reglesImage:
    "Halloween night in a small friendly street of little houses with gardens and low fences, warm light in every window, glowing carved pumpkins with round friendly smiles on the doorsteps, a full moon. " +
    "LUMINOUS NIGHT on every page: luminous moonlit blue and warm orange pumpkin light; faces always clearly and brightly lit, never a dark muddy picture. " +
    "THE WINDOW PUMPKIN: one big carved pumpkin with two triangle eyes and a round friendly smile, glowing warm orange on the living-room windowsill; when it winks, one eye is a closed happy curve. " +
    "THE SWEETS BUCKET: a small round orange bucket with a handle, carried on the child's arm; Grignou often rides inside it, only his head and big round ears showing. " +
    "Costumes are cute and homemade. The little monsters are TINY (no taller than an adult's boot), round and fluffy like pompoms, real living creatures, never plush toys; they never have teeth, claws or horns. " +
    "Everything is funny and cosy, NEVER scary.",
  cast: [
    {
      nom: "Grignou",
      visuel:
        "MONSTER: a tiny round fluffy bright-green little monster, no taller than an adult's boot, two big round soft ears, two big friendly dark eyes, a round belly, short legs with round feet; soft and cute like a pompom, no teeth, no claws, no horns; a real living creature, never a plush toy.",
    },
    {
      nom: "Léon",
      visuel:
        "HUMAN BOY: a little boy about the hero's age, curly red hair and freckles, dressed as a ghost in a plain white sheet with two round eye holes, blue sneakers showing under it; when the sheet slips off, a green jumper; never looks like the hero.",
    },
    {
      nom: "Rose",
      visuel:
        "HUMAN OLD WOMAN: a jolly round elderly neighbour with white curly hair and round glasses, dressed as a witch with a tall purple pointy hat, a purple dress and a fake long green nose; laughing and kind, never scary.",
    },
    {
      nom: "Amis",
      visuel:
        "TWO LITTLE MONSTERS: two tiny fluffy friendly monsters, the same tiny size as Grignou: one round and purple with long floppy ears, one orange with a little tuft of hair and a pompom tail; big friendly eyes, no teeth, no claws, no horns; real living creatures, never plush toys.",
    },
  ],
  couverture:
    "Book cover, medium shot: on a friendly Halloween street at night, {prenom} in a round orange pumpkin costume and a small pumpkin hat stands in a three-quarter view facing the viewer with a big smile, holding {doudou} in one arm (the ONLY plush toy) and a small orange bucket on the other arm, out of which Grignou, a tiny round fluffy bright-green monster with big round ears, peeks happily; glowing friendly carved pumpkins on a doorstep and warm lit windows behind; a calm moonlit blue sky with a full moon in the upper third for the title.",
  pages: [
    {
      texte:
        "C'était le soir d'Halloween. {prenom} avait un costume de citrouille, tout rond, tout orange. Sur la fenêtre, la grosse citrouille allumée fit… un clin d'œil !",
      scene:
        "A cosy living room at dusk on Halloween: {prenom}, in the round orange pumpkin costume and the small pumpkin hat, stands by the window holding {doudou} in one arm, mouth open with wonder; on the windowsill the big carved pumpkin glowing warm orange WINKS (one triangle eye open, the other a closed happy curve, a round friendly smile); through the window, a friendly street with lit windows and a full moon; no other characters.",
      presents: [],
    },
    {
      texte:
        "Toc, toc, toc ! {prenom} ouvrit la porte. Personne… Si ! Tout en bas, sur le paillasson, il y avait un petit monstre vert, tout poilu, pas plus haut qu'une botte.",
      scene:
        "At the open front door at night, warm light from the hallway behind: {prenom} in the pumpkin costume looks down in surprise, {doudou} in one arm; on the doormat stands Grignou, a tiny round fluffy bright-green monster no taller than a boot, looking up shyly; friendly glowing pumpkins on the doorstep; the moonlit street behind.",
      presents: ["Grignou"],
    },
    {
      texte:
        "Le petit monstre tremblait comme un flan. « Je m'appelle Grignou. Mes amis m'attendent au bout de la rue… mais il y a des fantômes partout. J'ai peur ! »",
      scene:
        "Close-up on the doorstep: Grignou, the tiny fluffy bright-green monster, trembles like a jelly, his big round ears drooping, pointing back toward the street; {prenom}, crouching in the pumpkin costume, listens with kind eyes, {doudou} sitting on the doormat right next to {prenom}; warm hallway light; friendly glowing pumpkins.",
      presents: ["Grignou"],
    },
    {
      texte:
        "{prenom} éclata de rire. « Mais ce sont des enfants déguisés ! » {Il} enleva son chapeau de citrouille. « Regarde : dessous, c'est juste moi. »",
      scene:
        "On the doorstep: {prenom}, laughing, lifts the small pumpkin hat off the head with one hand, the hair clearly visible, the other arm holding {doudou}; Grignou, the tiny green monster, looks up, amazed, his ears pricking up; warm light and glowing pumpkins.",
      presents: ["Grignou"],
    },
    {
      texte:
        "Grignou grimpa dans le seau à bonbons, et en route avec {parent} ! Soudain, un grand fantôme arriva : « Hou-hou-hou ! » Alors {prenom} cria : « Bouh ! Même pas peur ! »",
      scene:
        "The friendly Halloween street at night, lit windows and glowing pumpkins: a child-sized ghost (Léon under a plain white sheet with two round eye holes, blue sneakers showing) waves its arms; {prenom} in the pumpkin costume stands bravely, one fist in the air, shouting, holding {doudou} in the other arm; the small orange bucket hangs on {prenom}'s arm, with Grignou, the tiny green monster, peeking out of it with wide eyes.",
      presents: ["Léon", "Grignou"],
    },
    {
      texte:
        "Le fantôme se prit les pieds dans son drap. Patatras ! Dessous, il y avait Léon, le petit voisin, qui riait aux éclats. Grignou sortit la tête du seau.",
      scene:
        "In the street: the white sheet has slipped off, and Léon, a little boy with curly red hair and freckles, sits on the pavement laughing, the sheet around his shoulders; {prenom} laughs too, {doudou} in one arm; Grignou, the tiny green monster, peeks out of the orange bucket, surprised; warm windows and glowing pumpkins.",
      presents: ["Léon", "Grignou"],
    },
    {
      texte:
        "Devant la maison jaune, une sorcière au long nez ouvrit la porte : « Hé, hé, hé ! » Grignou plongea au fond du seau. Mais {prenom} cria : « Bouh ! Même pas peur ! »",
      scene:
        "At the door of a small yellow house with a glowing pumpkin: Rose, a jolly elderly woman dressed as a witch with a tall purple pointy hat and a fake long green nose, leans out of the door chuckling; {prenom} in the pumpkin costume stands bravely, fist up, holding {doudou}; only the two big round green ears of Grignou stick out of the orange bucket.",
      presents: ["Rose", "Grignou"],
    },
    {
      texte:
        "La sorcière rit si fort que son faux nez tomba, ploc, sur la tête de Grignou ! C'était Madame Rose, la voisine. « Bravo, les courageux ! » Et elle remplit le seau de bonbons.",
      scene:
        "At the yellow house door: Rose, the jolly elderly neighbour in the purple witch hat, laughs and pours sweets into the orange bucket held by {prenom}; her fake long green nose has fallen onto the head of Grignou, the tiny green monster, who sits in the bucket among the sweets, delighted; {doudou} in {prenom}'s other arm.",
      presents: ["Rose", "Grignou"],
    },
    {
      texte:
        "Sous le grand arbre, au bout de la rue, les amis de Grignou attendaient. Grignou bomba son petit ventre et cria avec {prenom} : « Bouh ! Même pas peur ! »",
      scene:
        "Under a big tree at the end of the street, moonlight and glowing pumpkins: Grignou, the tiny green monster, stands on the rim of the orange bucket, puffing out his round belly and shouting proudly, one tiny fist up, together with {prenom} who holds {doudou}; the Amis, two tiny fluffy friendly monsters (one round and purple with long floppy ears, one orange with a pompom tail), cheer in the grass.",
      presents: ["Grignou", "Amis"],
    },
    {
      texte:
        "{prenom} partagea les bonbons : un pour Grignou, un pour chaque ami, et un pour {doudou}. Puis tous les petits monstres dansèrent la ronde autour de la citrouille.",
      scene:
        "Under the big tree: {prenom} in the pumpkin costume sits in the grass handing out sweets from the orange bucket; Grignou, the tiny green monster, and the Amis, two tiny fluffy friendly monsters (one purple, one orange), dance in a little ring around a glowing friendly pumpkin; {doudou} sits in the grass right next to {prenom} with one sweet in front of it; moonlight and warm pumpkin light.",
      presents: ["Grignou", "Amis"],
    },
    {
      texte:
        "À la maison, {prenom} s'endormit sur le canapé, encore en citrouille, {doudou} dans les bras. Sur la fenêtre, la citrouille fit un clin d'œil. « Bouh… bonne nuit ! »",
      scene:
        "The cosy living room at night in warm lamplight: {prenom}, still in the pumpkin costume, sleeps on the sofa hugging {doudou}; {parent} (seen from behind, face not shown) lays a soft blanket over {prenom}; on the windowsill the big glowing carved pumpkin winks; the empty orange bucket on the floor with a few sweet wrappers.",
      presents: ["{parent}"],
    },
  ],
  passages: {},
};
