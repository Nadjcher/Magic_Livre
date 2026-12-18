import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-foot",
  themeId: "foot",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le ballon qui boudait",
  ritournelle: "« Une passe à toi, une passe à moi ! »",
  resume:
    "Samedi, c'est le grand match des Écureuils contre les Hérissons, et {prenom} veut marquer tous les buts. Mais le vieux ballon rapiécé se met à parler… et, vexé que personne ne fasse de passe, il s'envole bouder en haut du but ! Pour le faire redescendre, {prenom} va devoir jouer autrement.",
  faits:
    "Bondi est un vieux ballon magique et rapiécé qui parle : à chaque passe, il laisse une traînée d'étoiles. {prenom} joue chez les Écureuils (maillot orange) ; les Hérissons ont un maillot vert. {prenom} a fait la première passe à Lila, qui n'avait jamais touché le ballon, et a aidé Sacha, un Hérisson, à se relever.",
  tenueHeros:
    "a plain orange football shirt with no number and no logo, navy shorts, white socks pulled up, black football boots",
  remplacants: { Lila: "Zoé", Sacha: "Timéo" },
  reglesImage:
    "THE SAME small neighbourhood football pitch: green grass with white lines, two small white goals with nets, trees and a low fence around, sunny morning. " +
    "Two invented children's teams: the Écureuils in plain ORANGE shirts, the Hérissons in plain GREEN shirts; NO numbers, NO logos, NO letters, NO sponsor, no real club, player or competition. " +
    "Bondi: an old patched brown-and-white leather ball with visible stitches, two round expressive eyes and a small mouth, no arms or legs. Each pass leaves a sparkling golden trail of little stars in the air. " +
    "Other children only in the background, small, faces not detailed, never dressed exactly like the child. Nobody is hurt. The child's cuddly toy is the ONLY plush toy.",
  cast: [
    {
      nom: "Bondi",
      visuel:
        "BALL: an old patched football in brown-and-white leather with visible stitches and patches, two round expressive eyes and a small mouth, no arms, no legs; about the size of a real football.",
    },
    {
      nom: "Lila",
      visuel:
        "HUMAN GIRL: the smallest player of the team, a little girl younger and shorter than the hero, two short black pigtails, big round red glasses, a plain orange shirt with no number, navy shorts, pink sneakers; shy; never looks like the hero.",
    },
    {
      nom: "Sacha",
      visuel:
        "HUMAN BOY: a boy about the hero's age, curly red hair and freckles, a plain green shirt with no number, black shorts, green socks; never looks like the hero.",
    },
  ],
  couverture:
    "Book cover, medium shot: on a sunny neighbourhood football pitch, {prenom} stands facing the viewer in a three-quarter front view, in a plain orange football shirt, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture), one foot resting on Bondi, an old patched leather ball with two round eyes and a big smile; sparkling golden trails of little stars swirl over the grass behind; a small white goal in the background; calm blue sky in the upper third for the title; no other characters.",
  pages: [
    {
      texte:
        "Samedi matin, {prenom} enfila son maillot orange, celui des Écureuils. C'était le grand match contre les Hérissons ! {Il} glissa {son_doudou} {doudou} dans son sac, pour porter chance. « {Prêt|Prête} ? » demanda {parent}. {prenom} serra les poings : « On va gagner. Et c'est moi qui marquerai tous les buts ! »",
      scene:
        "A bright bedroom on a sunny morning: {prenom}, in a plain orange football shirt (no number, no logo), slips {doudou} into a small blue sports bag, {doudou}'s head peeking out, with a determined face and clenched fist; {parent} (seen from behind, face not shown) waits at the door holding a water bottle; football boots on the floor.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au petit stade du quartier, l'entraîneur posa un vieux ballon tout rapiécé au milieu du terrain. {prenom} prit son élan et BOUM ! Le ballon fit trois rebonds, ouvrit deux yeux ronds et cria : « Aïe ! On ne me tape pas comme ça ! On joue AVEC moi ! »",
      scene:
        "The small neighbourhood football pitch on a sunny morning: Bondi, an old patched leather ball, bounces in the air with two round surprised eyes and an open mouth; {prenom}, in the plain orange shirt, stands with one foot still raised after the kick, astonished; no plush toy in this picture; other children small in the background.",
      presents: ["Bondi"],
    },
    {
      texte:
        "« Je m'appelle Bondi, dit le ballon. Je suis un ballon magique, et j'aime une seule chose : passer de pied en pied. » {prenom} n'eut pas le temps de répondre. Coup de sifflet ! Tous les enfants foncèrent sur Bondi en même temps, et {prenom} au milieu.",
      scene:
        "On the football pitch: a funny crowd of small children in plain orange and green shirts all run together after Bondi, the old patched ball with round eyes, which looks worried; {prenom}, in the plain orange shirt, runs in the middle of the crowd, in front; other children's faces not detailed; no plush toy in this picture; sunny.",
      presents: ["Bondi"],
    },
    {
      texte:
        "Ça poussait, ça criait : « À moi ! À moi ! » Plein de pieds tapaient dans Bondi, et personne ne faisait de passe. Bondi tournait, tournait… il avait le tournis. Soudain, POUF ! Il s'envola et alla s'asseoir tout en haut du but. « Je boude ! Ici, chacun joue pour soi. »",
      scene:
        "On the football pitch: Bondi, the old patched ball with round eyes, sits sulking on top of the crossbar of a small white goal, eyes half closed and mouth pouting, little dizzy swirls above him; below, {prenom}, in the plain orange shirt, stands with the mouth wide open, staring up; other children small in the background, faces not detailed; no plush toy in this picture.",
      presents: ["Bondi"],
    },
    {
      texte:
        "Les enfants sautaient, sautaient, mais Bondi était trop haut. {prenom} regarda tout autour. Au fond du terrain, Lila, la plus petite des Écureuils, attendait toute seule. Elle n'avait jamais touché le ballon. Jamais. Alors {prenom} leva la tête : « Bondi ! Et si je fais une passe, tu reviens ? »",
      scene:
        "On the football pitch: {prenom}, in the plain orange shirt, stands under the goal and calls up to Bondi, the sulking old patched ball sitting on the crossbar; far away at the other end of the pitch, small and alone, Lila, a little girl with two black pigtails and big round red glasses in a plain orange shirt, waits shyly; no plush toy in this picture; sunny.",
      presents: ["Bondi", "Lila"],
    },
    {
      texte:
        "Bondi plissa les yeux… et se laissa tomber, ploc, devant {prenom}. Le but était tout près. {prenom} aurait pu tirer. Mais {il} se tourna vers Lila et cria : « Une passe à toi, une passe à moi ! » Bondi fila tout droit, en laissant derrière lui une longue traînée d'étoiles.",
      scene:
        "On the football pitch: {prenom}, in the plain orange shirt, kicks a gentle pass across the grass; Bondi, the old patched ball with round happy eyes, rolls away leaving a long sparkling golden trail of little stars behind him, toward Lila, a little girl with black pigtails and round red glasses, who opens her arms in surprise; no plush toy in this picture; sunny.",
      presents: ["Bondi", "Lila"],
    },
    {
      texte:
        "Lila arrêta le ballon, rouge de joie, et le renvoya : « Une passe à toi, une passe à moi ! » Encore une traînée d'étoiles ! Alors tout le monde voulut essayer, les Écureuils et même les Hérissons. Bientôt, le terrain brillait de partout, comme un ciel étoilé en plein jour. Et Bondi chantait en roulant.",
      scene:
        "The football pitch transformed: many sparkling golden trails of little stars cross the grass in every direction like a starry sky in daylight; Lila, a little girl with black pigtails and round red glasses in a plain orange shirt, kicks the ball back with a huge happy smile; {prenom}, in the plain orange shirt, runs to receive it, laughing; small children in orange and green shirts in the background; no plush toy in this picture.",
      presents: ["Lila"],
    },
    {
      texte:
        "Soudain, Sacha, un Hérisson, glissa dans l'herbe. Ouille ! Rien de grave, mais il restait par terre. {prenom} avait Bondi devant le but, tout seul. Pourtant, {il} envoya le ballon hors du terrain et courut aider Sacha à se relever. Tout le stade applaudit, même les Hérissons. « Ça, chuchota Bondi, c'est {un vrai joueur|une vraie joueuse}. »",
      scene:
        "On the football pitch: {prenom}, in the plain orange shirt, kneels and holds out a hand to help up Sacha, a boy with curly red hair and freckles in a plain green shirt, who sits on the grass and smiles gratefully; Bondi, the old patched ball, rests just outside the white line, looking at them with proud shining eyes; no plush toy in this picture; sunny.",
      presents: ["Sacha", "Bondi"],
    },
    {
      texte:
        "Pour finir, tous les enfants crièrent ensemble : « Une passe à toi, une passe à moi ! » Bondi passa de pied en pied jusqu'à Lila… qui marqua ! {prenom} fit sa danse de la joie. [[danse]] Qui avait gagné ? Personne ne s'en souvenait. Mais tout le monde riait.",
      scene:
        "On the sparkling football pitch: {prenom}, in the plain orange shirt, does a funny happy dance in the grass, arms in the air; Lila, the little girl with black pigtails and round red glasses, jumps for joy next to the goal; Bondi, the old patched ball, bounces in the net with a big smile; golden trails of little stars everywhere; no plush toy in this picture.",
      presents: ["Lila", "Bondi"],
    },
    {
      texte:
        "Le soir, {prenom} avait de l'herbe sur les genoux et des étoiles plein la tête. « Alors, vous avez gagné ? » demanda {parent} en l'embrassant. {prenom} sourit : « On a fait des passes. Plein de passes. » Et {il} s'endormit, {doudou} contre sa joue, en rêvant d'un ballon qui riait.",
      scene:
        "A cosy bedroom at night in warm lamplight: {prenom} lies in bed under the duvet, {doudou} against the cheek, eyes closing with a happy smile; the plain orange football shirt hangs on a chair; {parent} (seen from behind, face not shown) bends over to give a kiss; no other characters.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    danse: {
      consigne:
        "Une seule phrase courte : la danse de joie de l'enfant, drôle, inspirée d'un animal ou d'une chose qu'il aime, ou de son doudou. Commence par « Une danse de ».",
      defaut: "Une danse de pingouin, les bras collés le long du corps.",
      motsMax: 14,
    },
  },
};
