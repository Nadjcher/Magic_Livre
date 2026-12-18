import type { HistoireMaitresse } from "../histoiresMaitresses";

/** Série « Le vieux livre de contes » : le crayon blanc et ce que l'enfant dessine (comme les épisodes 1 à 3). */
const REGLES_SERIE =
  "THE WHITE PENCIL: a pure white pencil (white wood and white tip), never an ordinary yellow or wooden pencil. " +
  "WHAT THE CHILD DRAWS: irregular lumpy white shapes, each outlined by a shaky white pencil line, clearly different from the scenery. " +
  "While it is only drawn: outline only, empty inside. Once it has become real: a full solid shape with a slight golden glow.";

export const histoire: HistoireMaitresse = {
  id: "maitresse-ali-baba",
  themeId: "ali-baba",
  episode: 15,
  objet: "le petit grelot de l'âne",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom} et l'âne d'Ali Baba",
  ritournelle: "« Sésame, ouvre-toi ! »",
  resume:
    "Dans le vieux livre de contes de {parent}, l'âne d'Ali Baba a disparu : sans lui, Ali Baba n'ira jamais dans la forêt et ne découvrira jamais la caverne aux trésors ! Avec son crayon blanc et {doudou}, {prenom} entre dans le conte, dessine un âne tout neuf… et rend à chacun ce que les quarante voleurs avaient chipé.",
  faits:
    "Ce que {prenom} dessine au crayon blanc dans le livre de {parent} devient vrai. L'âne d'Ali Baba a été dessiné par {prenom}. C'est {prenom} qui a ouvert la caverne en criant « Sésame, ouvre-toi ! » et qui a rendu chaque chose à son propriétaire. Avec Morgiane, {prenom} a dessiné une croix sur toutes les portes de la rue. Les quarante voleurs sont devenus marchands. Ali Baba a donné à {prenom} le petit grelot de l'âne.",
  tenueHeros: "soft yellow pyjamas with small orange moons, felt slippers",
  reglesImage:
    REGLES_SERIE +
    " THE TOWN: little white-washed houses with blue wooden doors, palm trees and a sunny sandy street. THE FOREST: olive trees and big grey rocks. " +
    "THE CAVE: a huge grey rock with a stone door that slides open; inside, warm golden light on heaps of gold coins and jewels, mixed with ordinary household things (a copper pot, a shepherd's flute, embroidered slippers). " +
    "THE DONKEY drawn by the child: a small grey donkey with very long ears, from page 4 on always with a red woven collar and one small golden bell. " +
    "The forty thieves are never shown all together: only their chief, or far away as a little cloud of dust. Nobody carries a sword, a dagger or any weapon; the thieves are pranksters, never threatening. " +
    "No genie, no magic lamp, no flying carpet, no monkey, no palace. Nobody is ever hurt.",
  cast: [
    {
      nom: "Ali Baba",
      visuel:
        "HUMAN MAN: a kind, poor, thin woodcutter with a short black beard, a simple beige turban, a patched brown robe and sandals; gentle and a little clumsy; never a prince, never jewels.",
    },
    {
      nom: "Âne",
      visuel:
        "DONKEY: a small cheerful grey donkey with very long ears, a white muzzle and a fluffy tail, a red woven collar with one small golden bell, two wicker baskets on its back.",
    },
    {
      nom: "Chef",
      visuel:
        "HUMAN MAN: the chief of the forty thieves, a big round jolly man with a huge curly black moustache, a red turban, a striped orange robe and a wide green sash; a mischievous prankster more than a bad man; never a sword, never a dagger.",
    },
    {
      nom: "Morgiane",
      visuel:
        "HUMAN YOUNG WOMAN: Ali Baba's clever servant, a cheerful young woman with a long black braid, a light green headscarf and a long saffron-yellow dress; quick, mischievous and kind.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view at the open stone door of a cave in a big grey rock, golden light and glittering heaps of coins glowing behind, holding {doudou} in one arm against the chest (the ONLY plush toy in the picture); beside {prenom} stands the Âne, a small grey donkey with very long ears and a red collar with a little golden bell, two baskets on his back; olive trees around; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {parent} rouvrit le vieux livre de contes. « Il était une fois Ali Baba, un pauvre bûcheron qui allait chaque matin chercher du bois avec son âne », lut {parent}. {prenom} se blottit contre {son_doudou} {doudou}. Sur la table de nuit, le crayon blanc attendait, comme toujours.",
      scene:
        "A cosy child's bedroom at night lit by a warm bedside lamp: {prenom} sits in bed under the duvet hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed holding the worn old storybook open; the open page shows a sunny town of little white houses with blue doors and palm trees (no letters on the page); a pure white pencil lies on the bedside table.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Mais sur l'image, Ali Baba était tout seul devant sa maison, une corde vide à la main. Son âne avait disparu ! « Sans âne, il n'ira jamais dans la forêt, chuchota {prenom}. Il ne verra jamais la caverne aux trésors ! » Le bord de la page pâlissait, comme une histoire qui s'endort.",
      scene:
        "Close-up of the open old storybook on the duvet: on the page, a poor thin man in a beige turban stands alone in front of a little white house, holding an empty rope, looking sad; there is no donkey; the edges of the page are pale and faded; {prenom}'s small hand points at him; no plush toy in this picture; warm lamplight; no letters on the page.",
    },
    {
      texte:
        "{parent} alla chercher un verre d'eau. {prenom} prit le crayon blanc et toucha la corde d'Ali Baba. Hop ! {prenom} glissa dans le livre, {doudou} sous le bras. Ça sentait le pain chaud, les dattes et le sable tiède. « Bonjour, dit Ali Baba. Tu n'aurais pas vu mon âne ? »",
      scene:
        "Inside the storybook, in a sunny little street of white-washed houses with blue doors: {prenom}, holding {doudou} under one arm and a pure white pencil in the other hand, lands softly on the warm sand, eyes wide with wonder; Ali Baba, a kind thin man with a short black beard and a beige turban, holds an empty rope and looks around, puzzled; palm trees; bright daylight.",
      presents: ["Ali Baba"],
    },
    {
      texte:
        "« Je vais t'en dessiner un ! » dit {prenom}. Sur le mur blanc, {il} dessina un âne aux très grandes oreilles. [[ane]] Le trait frémit, se gonfla… et l'âne sauta hors du mur ! HI-HAN ! Ali Baba éclata de rire et lui accrocha un petit grelot au cou. Ding, ding !",
      scene:
        "In the sunny street: on a white-washed wall, the shaky white outline of a donkey drawn by {prenom} with a pure white pencil puffs up and glows golden as the Âne, a small grey donkey with very long ears, steps out of the wall, braying happily; Ali Baba laughs and ties a red collar with a small golden bell around the donkey's neck; {doudou} sits on a step beside {prenom}.",
      presents: ["Ali Baba", "Âne"],
    },
    {
      texte:
        "Dans la forêt, on entendit des sabots : tagada, tagada ! Vite, ils grimpèrent dans un arbre. Quarante cavaliers s'arrêtèrent devant un gros rocher. Leur chef, un gros moustachu, cria : « Sésame, ouvre-toi ! » BROUM ! Le rocher s'ouvrit comme une porte. « Les quarante voleurs… », chuchota Ali Baba.",
      scene:
        "Seen from the branches of a big olive tree: {prenom}, hugging {doudou}, and Ali Baba peek down through the leaves, hands over their mouths; below, the Chef, a big round man with a huge curly black moustache and a red turban, stands with arms raised in front of a huge grey rock whose stone door slides open with golden light; far behind him, only a little cloud of dust.",
      presents: ["Ali Baba", "Chef"],
    },
    {
      texte:
        "Quand les voleurs furent repartis, Ali Baba descendit de l'arbre. « Euh… Saucisse, ouvre-toi ? » Rien. « Salade, ouvre-toi ? » Rien du tout ! {prenom} pouffa de rire. Puis {il} se planta devant le rocher et cria de toutes ses forces : « Sésame, ouvre-toi ! » BROUM !",
      scene:
        "In front of the huge grey rock in the olive forest: Ali Baba scratches his turban, puzzled, while {prenom}, hands cupped around the mouth, shouts at the rock; the stone door starts to slide open with a warm golden light; {doudou} sits on a stone beside {prenom}; the Âne, the small grey donkey, pricks up its long ears.",
      presents: ["Ali Baba", "Âne"],
    },
    {
      texte:
        "Dans la caverne, tout brillait : des pièces d'or, des colliers… Mais aussi une marmite, une flûte, des babouches de grand-mère ! « Ce n'est pas un trésor, dit {prenom}. C'est tout ce que les voleurs ont chipé en ville ! » Ils chargèrent l'âne, et {prenom} cria encore : « Sésame, ouvre-toi ! »",
      scene:
        "Inside the cave glowing with warm golden light: heaps of gold coins and jewels, and among them ordinary things: a copper pot, a shepherd's wooden flute, a pair of old embroidered slippers; {prenom} holds up the slippers, laughing; Ali Baba loads the copper pot into a basket on the back of the Âne, the small grey donkey; {doudou} sits on a little wooden chest beside {prenom}.",
      presents: ["Ali Baba", "Âne"],
    },
    {
      texte:
        "En ville, {prenom} rendit chaque chose à sa place : la marmite au boulanger, la flûte au berger, les babouches à la grand-mère, qui dansa de joie. Ding, ding, faisait le grelot de l'âne. Mais le soir, le chef des voleurs vint en cachette. Il dessina une croix à la craie sur la porte d'Ali Baba.",
      scene:
        "A quiet street of white houses at dusk, in soft luminous blue evening light: the Chef, a big round man with a huge curly black moustache and a red turban, tiptoes comically and draws a big chalk cross on a blue wooden door, looking over his shoulder; {prenom} peeks from behind a palm tree, hugging {doudou}, eyes wide.",
      presents: ["Chef"],
    },
    {
      texte:
        "Au matin, Morgiane, la servante d'Ali Baba, vit la croix. Elle cligna de l'œil à {prenom}. Ensemble, ils dessinèrent la même croix sur TOUTES les portes de la rue. Quand le chef revint, il se gratta la moustache : « Mais… laquelle est la bonne ? » Et tous les voisins éclatèrent de rire.",
      scene:
        "A sunny street of white houses where every blue door has the same white cross on it: Morgiane, a cheerful young woman with a long black braid, a green headscarf and a saffron-yellow dress, giggles with {prenom} behind a corner; the Chef, a big round man with a curly black moustache and a red turban, stands in the middle of the street scratching his moustache, completely lost; {doudou} under {prenom}'s arm.",
      presents: ["Morgiane", "Chef"],
    },
    {
      texte:
        "Le chef regarda les voisins si heureux. « Rendre, ça fait plus plaisir que chiper ? — Essaie ! » dit {prenom}. Alors les quarante voleurs rendirent tout ce qui restait, et ouvrirent une boutique au marché. Pour dire merci, Ali Baba décrocha le grelot de l'âne et le donna à {prenom}.",
      scene:
        "A colourful market stall full of oranges, dates and rolled rugs: the Chef, a big round man with a curly black moustache and a red turban, now a jolly merchant, laughs behind the stall; in front, Ali Baba, the kind thin man with a beige turban, gives {prenom} a small golden bell; {prenom} takes it in one hand, {doudou} tucked under the other arm; bright daylight.",
      presents: ["Chef", "Ali Baba"],
    },
    {
      texte:
        "{prenom} était de nouveau dans son lit, {doudou} contre sa joue, un petit grelot doré dans la main. Ding ! {parent} revint et regarda la page : le chef des voleurs vendait des oranges en riant. « Tiens, je ne me souvenais pas de ça », {dit_parent}. À la page suivante, un petit garçon était assis parmi des loups.",
      scene:
        "The cosy bedroom in soft lamplight: {prenom} drifts to sleep with {doudou} against the cheek and a small golden bell in one hand; {parent}'s hand rests on the open old storybook, whose page shows a jolly man with a big moustache selling oranges at a market stall, and in the corner of the next page a little boy sitting among grey wolves in a jungle (no letters); the white pencil back on the bedside table.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    ane: {
      consigne:
        "Une seule phrase : l'âne dessiné a un petit détail drôle (une tache, une couleur, une forme) qui rappelle ce que l'enfant aime ou son doudou. C'est tendre et un peu drôle. Commence par « Sur son dos ».",
      defaut: "Sur son dos, il y avait une tache en forme de nuage.",
      motsMax: 16,
    },
  },
};
