import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-velo",
  themeId: "velo",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et le vélo qui avait peur",
  ritournelle: "« Dring, dring, on recommence ! »",
  resume:
    "Aujourd'hui, {parent} enlève les petites roues. Mais au moment de partir, la sonnette fait dring toute seule, et une petite voix tremble : le vélo a peur de tomber ! Avec {doudou} dans le panier, {prenom} va lui apprendre à rouler… et apprendre en même temps. Dring, dring, on recommence !",
  faits:
    "Le vélo rouge {de_prenom} s'appelle Fusée ; il parle avec sa sonnette. {prenom} a appris à rouler sans petites roues en regardant loin, vers le grand arbre, au lieu de ses pieds. {Il} est {tombé|tombée} deux fois, et a recommencé. {doudou} voyage dans le panier.",
  tenueHeros: "a mustard-yellow t-shirt with a small blue bird, blue shorts, red sneakers and a light-blue bike helmet",
  reglesImage:
    "THE SAME green park on every page: a long straight sandy path lined with grass, a big round oak tree at the far end of the path, a puddle beside the path, wooden benches; sunny afternoon. " +
    "THE BIKE: Fusée is always the same small bright red children's bicycle with NO stabilisers (except on page 1, where they lie in the grass), a white basket on the handlebars where the child's cuddly toy rides, a shiny silver bell; an ordinary bike with no face, no eyes, no mouth. " +
    "The child always wears the light-blue bike helmet in the park. Falls are soft and funny (in the grass, in the puddle): never hurt, never crying. Faces always clearly lit.",
  cast: [
    {
      nom: "Fusée",
      visuel:
        "BICYCLE: a small bright red children's bicycle without stabilisers, a white basket on the handlebars, a shiny round silver bell, black tyres, a red mudguard over the front wheel; an ordinary bike with no face, no eyes and no mouth.",
    },
  ],
  couverture:
    "Book cover, medium shot: in a sunny green park, {prenom}, wearing a light-blue bike helmet, stands in a three-quarter view facing the viewer beside Fusée, a small bright red bicycle with a white basket and a shiny silver bell, one hand on the handlebars and {doudou} held in the other arm (the ONLY plush toy), with a big confident smile; a long sandy path leads to a big round oak tree behind; a calm blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce samedi-là, au parc, {parent} sortit sa clé. Cling, clang ! Les petites roues du vélo rouge tombèrent dans l'herbe. « Aujourd'hui, tu vas rouler comme les grands. » {prenom} attacha son casque. Dans son ventre, ça faisait des nœuds. {Il} installa {doudou} dans le panier, pour le courage.",
      scene:
        "A sunny green park with a long sandy path: {parent} (seen from behind, face not shown) crouches next to Fusée, the small bright red bicycle, a spanner in hand, the two little stabiliser wheels lying in the grass; {prenom}, wearing the light-blue bike helmet, puts {doudou} into the white basket on the handlebars, a little nervous; the big oak tree at the far end of the path.",
      presents: ["{parent}", "Fusée"],
    },
    {
      texte:
        "Dring ! La sonnette sonna toute seule. Puis une toute petite voix grinça : « Sans mes petites roues ? Oh là là… je vais tomber ! » {prenom} regarda partout. Personne. C'était le vélo qui parlait ! Il tremblait de tous ses rayons.",
      scene:
        "Close-up on the path: Fusée, the small red bicycle, seems to tremble, little wobble lines around its wheels, its silver bell ringing all by itself with a tiny sparkle; {prenom} in the light-blue helmet bends toward it with wide astonished eyes; {doudou} sits in the white basket; sunny park.",
      presents: ["Fusée"],
    },
    {
      texte:
        "« Tu as peur, toi aussi ? » chuchota {prenom}. « Un peu », avoua le vélo. Il s'appelait Fusée, mais il n'avait jamais roulé vite. {prenom} caressa son guidon. « Alors, on apprend ensemble. » Et {il} grimpa sur la selle.",
      scene:
        "On the sandy path: {prenom}, in the light-blue helmet, gently pats the handlebars of Fusée, the small red bicycle, and whispers to it, one leg already over the frame; {doudou} sits in the white basket; the long path ahead and the big oak tree far away; sunny.",
      presents: ["Fusée"],
    },
    {
      texte:
        "{parent} tenait la selle. {prenom} appuya sur la pédale. Le vélo fit zig… zag… zig… et BOUM ! dans l'herbe. Ça ne faisait pas mal, ça chatouillait. « On arrête ? » gémit Fusée. Mais {prenom} se releva d'un bond : « Dring, dring, on recommence ! »",
      scene:
        "In the soft grass beside the path: {prenom}, in the light-blue helmet, has tumbled gently into the grass next to Fusée, the tipped-over red bicycle, laughing, not hurt, already getting up with one fist raised; {doudou} has bounced out of the basket and lies in the grass right next to {prenom}; sunny.",
      presents: ["Fusée"],
    },
    {
      texte:
        "Cette fois, {prenom} regarda bien ses pieds. Mais le vélo zigzagua… droit dans la flaque. SPLATCH ! {prenom} avait de la boue jusqu'aux genoux, et Fusée une moustache marron sur son garde-boue. Tout le monde éclata de rire. « Dring, dring, on recommence ! »",
      scene:
        "By the puddle on the path: {prenom}, in the light-blue helmet, stands with both feet in the muddy puddle, mud up to the knees, laughing out loud, holding Fusée, the small red bicycle, by the handlebars; a funny brown mud splash like a moustache on the bike's front mudguard; {doudou} safe and dry in the white basket; sunny.",
      presents: ["Fusée"],
    },
    {
      texte:
        "{prenom} s'assit sur un banc pour réfléchir. Quand on regarde ses pieds, on zigzague… Au bout de l'allée, il y avait un grand arbre, bien droit. « J'ai une idée ! On ne regarde plus nos pieds. On regarde l'arbre, tout au bout. » Fusée fit dring : ça voulait dire oui.",
      scene:
        "On a wooden bench beside the path: {prenom}, muddy knees, light-blue helmet, sits thinking, then points far ahead at the big round oak tree at the end of the long straight path, eyes bright with an idea; Fusée, the small red bicycle, leans against the bench with {doudou} in its basket; sunny afternoon.",
      presents: ["Fusée"],
    },
    {
      texte:
        "« Dring, dring, on recommence ! » {parent} tint la selle. {prenom} regarda le grand arbre, rien que lui. Un tour de pédale, deux tours, trois tours… Le vélo ne zigzaguait plus. Il filait droit comme une flèche, et le vent sifflait aux oreilles {de_prenom}.",
      scene:
        "On the long straight sandy path: {prenom}, in the light-blue helmet, pedals Fusée, the small red bicycle, eyes fixed far ahead on the big oak tree, concentrating; {parent} (seen from behind, face not shown) runs behind holding the saddle; {doudou} in the white basket; leaves swirling in the wind.",
      presents: ["{parent}", "Fusée"],
    },
    {
      texte:
        "Loin derrière, {parent} agitait les bras : il y avait longtemps qu'{elle_parent} avait lâché la selle ! {prenom} roulait {tout seul|toute seule}. « Fiouuu ! cria Fusée. Je suis une vraie fusée ! »",
      scene:
        "Wide view of the park: {prenom}, in the light-blue helmet, rides Fusée, the small red bicycle, ALL ALONE along the sandy path with a huge joyful smile; {doudou} in the white basket; far behind, a small distant silhouette of {parent} (face not visible) waves both arms in the air; the big oak tree ahead; bright sun.",
      presents: ["{parent}", "Fusée"],
    },
    {
      texte:
        "Au grand arbre, {prenom} freina, crrr ! et revint, toujours {tout seul|toute seule}. {parent} courut, les bras grands ouverts. « Tu as vu ? Je suis {tombé|tombée} deux fois… et j'ai recommencé ! » Le câlin fut si fort que le casque fit toc !",
      scene:
        "Under the big oak tree: {prenom}, in the light-blue helmet, has jumped off Fusée, the small red bicycle lying on the grass, and leaps into the open arms of {parent} (seen from behind, face not shown); {doudou} still in the white basket of the bike; golden afternoon light.",
      presents: ["{parent}", "Fusée"],
    },
    {
      texte:
        "Le soir, Fusée dormait dans l'entrée, sans ses petites roues. Dans son lit, {prenom} serrait {doudou}, et ses jambes pédalaient encore un peu sous la couette. « Demain, on ira jusqu'au bout du parc », chuchota {prenom}. Et dans l'entrée, tout doucement, la sonnette fit : dring.",
      scene:
        "A cosy bedroom at night in warm lamplight: {prenom} lies in bed under the duvet, smiling with eyes half closed, hugging {doudou}; through the open door, in the hallway, Fusée, the small red bicycle, leans against the wall, its silver bell catching a little glint of light; the light-blue helmet hangs on the bedpost.",
      presents: ["Fusée"],
    },
  ],
  passages: {},
};
