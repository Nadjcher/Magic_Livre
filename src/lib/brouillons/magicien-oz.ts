import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-magicien-oz",
  themeId: "magicien-oz",
  episode: 14,
  objet: "des lunettes vertes de la Cité d'Émeraude",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} au pays du Magicien d'Oz",
  ritournelle: "« Route jaune, route jaune, on y va ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, le Bûcheron en fer est tout rouillé, et personne n'a de burette pour le dégripper ! Avec son crayon blanc et {doudou}, {prenom} entre au pays d'Oz, mène l'Épouvantail, le Bûcheron et le Lion sur la route de briques jaunes… et leur montre qu'ils avaient déjà tout ce qu'ils cherchaient.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. {prenom} a dessiné la burette qui a dégrippé le Bûcheron en fer. L'Épouvantail a eu l'idée du fossé, le Bûcheron a pleuré pour une coccinelle et le Lion a sauté malgré sa peur : ils avaient déjà une tête, un cœur et du courage. Dorothée est rentrée chez elle grâce à ses souliers d'argent. Le petit monsieur de la Cité d'Émeraude a offert à {prenom} des lunettes vertes.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " Baum's book only, never the look of any film: DOROTHÉE'S SHOES are always shiny SILVER, never red, never ruby. " +
    "TOTO: Dorothée's little dog, small and black with long silky hair and twinkling little black eyes, always the same. " +
    "THE YELLOW BRICK ROAD: a winding road of yellow bricks through green meadows, apple orchards and woods. THE EMERALD CITY: everything is green (walls, glass, green gems) and everyone wears green spectacles. " +
    "THE OIL CAN drawn by the child: a small round oil can with a long thin spout. The Bûcheron never holds an axe. The Lion is gentle and timid, never threatening, never shows teeth or claws. " +
    "No witch, no flying monkeys, no crows. Nobody is ever hurt, nothing scary.",
  cast: [
    {
      nom: "Dorothée",
      visuel:
        "HUMAN GIRL: a little farm girl a bit older than the hero, short wavy brown hair under a pink sunbonnet, freckles, a blue-and-white checked gingham dress, shiny SILVER shoes; brave and kind; never red or ruby shoes, never pigtails with ribbons.",
    },
    {
      nom: "Épouvantail",
      visuel:
        "SCARECROW: a friendly floppy scarecrow stuffed with straw, a small sack for a head with a kindly painted face, an old pointed blue hat, faded blue clothes with straw poking out at the cuffs and collar, old boots with blue tops; cheerful and wobbly.",
    },
    {
      nom: "Bûcheron",
      visuel:
        "TIN MAN: a man made entirely of shiny grey tin, a round tin head with a small pointed tin cap, a tin body jointed at the elbows and knees, gentle round eyes; tender and polite; never an axe.",
    },
    {
      nom: "Lion",
      visuel:
        "LION: a big shaggy golden lion with a huge tangled mane and large soft gentle eyes, always a little timid; never wears a bow, a crown or any clothes, never shows teeth or claws.",
    },
    {
      nom: "Magicien",
      visuel:
        "HUMAN OLD MAN: a little old man, bald with a few white hairs at the sides, a wrinkled kind face, a plain brown suit too big for him; ordinary and a bit embarrassed; never a wizard robe, never a pointed hat, never a giant floating head.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view at the start of a winding yellow brick road, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} stands the big gentle golden Lion with a shaggy mane, smiling shyly; the yellow brick road winds behind them through green meadows toward a distant shining green city; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. « C'est l'histoire de Dorothée, une petite fille de la grande prairie », {dit_parent}. Un jour, une tornade avait emporté sa maison, VOUUUH, avec elle et son petit chien Toto dedans, jusqu'au pays d'Oz ! {prenom} se blottit contre {son_doudou} {doudou}.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a small wooden farmhouse lifted into the sky by a whirlwind (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Là-bas, Dorothée avait reçu des souliers d'argent. Elle suivait la route de briques jaunes pour aller voir le grand Magicien. Mais dans la forêt, un bûcheron en fer était tout rouillé, le bras en l'air. « Il lui faut de l'huile ! » dit {prenom}. Pas de burette sur la page… et le bord pâlissait déjà, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a man made of grey tin stands frozen stiff among apple trees beside a yellow brick road, one arm raised in the air, rusty brown patches on his joints; the edges of the page are pale and faded; {prenom}'s small hand points at him; no plush toy in this picture; warm lamplight; no letters on the page.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha la main du bûcheron. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait les pommes mûres. OUAF ! Un petit chien noir lui fit la fête. « Toto ! » appela une fillette aux souliers d'argent. C'était Dorothée.",
      scene:
        "Inside the storybook: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly on a winding yellow brick road at the edge of an apple orchard; Toto, a small black dog with long silky hair, jumps happily at {prenom}'s feet; Dorothée, a little girl in a blue-and-white checked dress, a pink sunbonnet and shiny silver shoes, runs up smiling; sunny day.",
      presents: ["Dorothée"],
    },
    {
      texte:
        "Avec elle, il y avait l'Épouvantail. Il se gratta la tête : « Moi, je n'ai que de la paille là-dedans. Jamais une idée ! » Tout près, le Bûcheron en fer ne bougeait plus, pas même le petit doigt. Sa bouche aussi était rouillée : « Mmm… mmm… » Il fallait faire vite.",
      scene:
        "In the apple orchard by the yellow brick road: the Épouvantail, a floppy straw scarecrow with a pointed blue hat, scratches his sack head with a puzzled look, straw poking out; next to an apple tree, the Bûcheron, a man made of grey tin with rusty joints, stands frozen with one arm in the air, eyes pleading; {prenom} looks at them, holding {doudou}; sunny day.",
      presents: ["Épouvantail", "Bûcheron"],
    },
    {
      texte:
        "{prenom} s'assit dans l'herbe et dessina une burette d'huile au long bec. [[burette]] Le trait frémit, se gonfla… et la burette devint vraie ! Pchit sur la bouche, pchit sur les bras. COUIC, COUAC… « Ah, merci ! dit le Bûcheron. Je suis en fer, mais je n'ai pas de cœur. Le Magicien m'en donnera peut-être un. »",
      scene:
        "In the apple orchard: {prenom} stands on tiptoe and oils the jaw of the Bûcheron, a man made of grey tin, with a small round oil can with a long spout, glowing golden as it just became real; the Bûcheron lowers his stiff arm with a creak and smiles with relief; {doudou} sits in the grass beside {prenom}; sunny day.",
      presents: ["Bûcheron"],
    },
    {
      texte:
        "Soudain, ROOOAR ! Un grand lion bondit sur la route. Toto aboya, et le lion se cacha derrière sa queue en tremblant. « Pardon… Je suis un lion, mais j'ai peur de tout. » {prenom} lui prit la patte. « Viens avec nous chez le Magicien ! » Et toute l'équipe repartit en chantant : « Route jaune, route jaune, on y va ! »",
      scene:
        "On the yellow brick road: the Lion, a big shaggy golden lion, crouches and hides his face behind his own tail, trembling, while Toto, a small black dog, barks at him; {prenom} gently holds one of the Lion's big paws and smiles at him, {doudou} under the other arm; woods and meadows around; funny and tender.",
      presents: ["Lion"],
    },
    {
      texte:
        "Plus loin, un grand fossé coupait la route. L'Épouvantail réfléchit si fort que sa paille crissa. « Le Lion pourrait sauter, avec nous sur son dos ! » Le Lion tremblait… mais il sauta. HOP ! Une fois, deux fois, trois fois, jusqu'à ce que tout le monde soit passé. « Route jaune, route jaune, on y va ! » cria {prenom}.",
      scene:
        "The Lion, a big shaggy golden lion, leaps over a wide deep ditch, eyes squeezed shut with fear but jumping anyway; {prenom} rides on his back holding his mane with both hands, laughing (no plush toy in this picture); on the far side, the Épouvantail, a floppy straw scarecrow with a pointed blue hat, waves his arms to cheer them on; the yellow brick road continues behind; bright daylight.",
      presents: ["Lion", "Épouvantail"],
    },
    {
      texte:
        "En chemin, le Bûcheron faillit marcher sur une coccinelle. Il eut si peur pour elle qu'il pleura, et ses larmes rouillèrent sa mâchoire. GRIIINC ! Vite, pchit, pchit : {prenom} sortit sa burette. Au bout de la route brillait une ville toute verte, la Cité d'Émeraude. « Route jaune, route jaune, on y va ! »",
      scene:
        "On the yellow brick road: the Bûcheron, a man made of grey tin, holds a tiny red ladybird on one finger, two big tears on his tin cheeks, his jaw stuck; {prenom} oils his jaw with the small round oil can with a long spout, {doudou} tucked under the other arm; far away at the end of the road, a shining green city glitters in the sun.",
      presents: ["Bûcheron"],
    },
    {
      texte:
        "Dans la Cité d'Émeraude, tout le monde portait des lunettes vertes. Dans la salle du trône, une grosse voix tonna derrière un paravent : « JE SUIS OZ, LE GRAND ET LE TERRIBLE ! » Toto renifla le paravent… et le fit tomber. PATATRAS ! Derrière, il y avait juste un petit monsieur chauve, rouge comme une tomate.",
      scene:
        "A bright green throne room full of green glass and green gems: a tall green folding screen has just fallen flat on the floor; behind it stands the Magicien, a little bald old man in a brown suit too big for him, caught red-faced with his hands up; Toto, the small black dog, sniffs at the fallen screen; {prenom}, wearing little green spectacles, bursts out laughing, holding {doudou}.",
      presents: ["Magicien"],
    },
    {
      texte:
        "« Je ne suis pas un vrai magicien », avoua le petit monsieur. Les amis baissèrent la tête. Mais {prenom} sourit. « Épouvantail, c'est toi qui as eu l'idée du fossé. Bûcheron, tu as pleuré pour une coccinelle. Lion, tu as sauté malgré ta peur. Vous l'aviez déjà ! » Le Lion rugit de joie.",
      scene:
        "In the green throne room: {prenom}, wearing little green spectacles and holding {doudou}, speaks with a big smile; the Lion, a big shaggy golden lion, lifts his head proudly with a happy face, mouth closed; the Épouvantail, a floppy straw scarecrow with a pointed blue hat, taps his own head with delight; green light everywhere.",
      presents: ["Lion", "Épouvantail"],
    },
    {
      texte:
        "Et Dorothée voulait tant rentrer chez elle ! « Tes souliers d'argent ! dit {prenom}. Tape trois fois des talons. » TAC, TAC, TAC ! Dorothée s'envola en riant, Toto dans les bras. Le petit monsieur, lui, offrit à {prenom} une paire de lunettes vertes : « Un souvenir de la Cité d'Émeraude. »",
      scene:
        "In front of the gates of the shining green city: Dorothée, a little girl in a blue-and-white checked dress and a pink sunbonnet, holding Toto the small black dog in her arms, clicks the heels of her shiny SILVER shoes and rises lightly into the air in a swirl of sparkles, waving; {prenom}, wearing little green spectacles, waves back with {doudou} under one arm.",
      presents: ["Dorothée"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, des lunettes vertes sur le nez. Tout était un peu vert ! {parent} revint et regarda la page : le Lion souriait, fier comme tout. « Je ne me souvenais pas qu'il avait l'air si courageux », {dit_parent}. À la page suivante, une porte de pierre se cachait dans un rocher.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek, little green spectacles still on the nose; {parent}'s hand rests on the open old storybook, whose page shows a proud golden lion on a yellow brick road, and in the corner of the next page a stone door hidden in a big grey rock (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    burette: {
      consigne:
        "Une seule phrase : sur la burette dessinée, un petit détail (un motif, une couleur, une forme) rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Sur la burette ».",
      defaut: "Sur la burette, il y avait un petit cœur rouge, pour porter chance.",
      motsMax: 16,
    },
  },
};
