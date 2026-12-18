import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-pirates",
  themeId: "pirates",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  ageMin: 4,
  ageMax: 8,
  titre: "{prenom}, capitaine du lit-bateau",
  ritournelle: "« Ohé, ohé, cap sur le trésor ! »",
  resume:
    "Ce soir, {prenom} a encore perdu une chaussette. Mais au milieu de la nuit, son lit se met à tanguer : le voilà en pleine mer, et un équipage de pirates gentils cherche un capitaine ! Avec {doudou}, {prenom} déchiffre une carte au trésor… et découvre le trésor le plus surprenant de tous les océans.",
  faits:
    "La nuit, le lit {de_prenom} devient un bateau. L'équipage de pirates gentils : Bosco, à la barbe rousse, et Pistache, le perroquet qui répète tout. Le trésor de l'île Chaussette, ce sont toutes les chaussettes perdues du monde ; {prenom} a rapporté sa chaussette à rayures rouges.",
  tenueHeros: "navy blue pyjamas with small white anchors, bare feet",
  reglesImage:
    "THE BED-BOAT: the child's own wooden bed with a blue duvet, floating like a little boat, the white pillow standing up on a thin wooden mast like a sail. " +
    "THE PIRATE SHIP: a small round wooden ship with patched sails of many colours and a flag with a smiling yellow sun; NEVER a skull, never crossbones, never a black flag. " +
    "NO weapons anywhere: no swords, no pistols, no cannons, no hooks, no eye patches. " +
    "THE STRIPED SOCK: a red-and-white striped sock. THE TREASURE CHEST: a wooden chest full of single colourful socks, never gold or coins. " +
    "Bright sunny sea in clear turquoise, white sandy beach with palm trees; the island looks like a sock lying on the sea (long, with a round end). Palm trees never have faces. Nothing scary.",
  cast: [
    {
      nom: "Bosco",
      visuel:
        "HUMAN MAN: a big round jolly pirate with a curly red beard, a blue-and-white striped shirt, a red bandana under a wide brown hat, baggy brown trousers, barefoot; gentle and a little clumsy; never a sword, a hook or an eye patch.",
    },
    {
      nom: "Pistache",
      visuel:
        "PARROT: a bright green parrot with a curved yellow beak and one little red feather on top of its head; a real living bird, never a plush toy.",
    },
  ],
  couverture:
    "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on the deck of a small round wooden pirate ship with patched sails of many colours, holding {doudou} in both arms against the chest (the ONLY plush toy in the picture), with a proud captain's smile; beside {prenom}, Bosco, a big round jolly pirate with a curly red beard and a striped shirt, laughs, Pistache the green parrot on his shoulder; behind them a bright turquoise sea and a far island shaped like a sock; calm clear blue sky in the upper third for the title.",
  pages: [
    {
      texte:
        "Ce soir-là, {prenom} chercha partout sa chaussette à rayures rouges. Sous le lit ? Non. Dans le panier à linge ? Non plus. « Encore une chaussette perdue ! » {parent} rit : « Les chaussettes, ça part en voyage. » Puis {elle_parent} borda {prenom} et {son_doudou} {doudou}, et éteignit la lumière.",
      scene:
        "A cosy child's bedroom in the evening, warm lamplight: {prenom} kneels on the rug peeking under the bed, holding up ONE red-and-white striped sock with a puzzled face; {doudou} sits on the blue duvet; {parent} (seen from behind, face not shown) stands by the laundry basket, laughing.",
      presents: ["{parent}"],
    },
    {
      texte:
        "Au milieu de la nuit, le lit se mit à tanguer. Splash ! Splash ! La couette faisait des vagues, et l'oreiller se dressa comme une voile. Le lit glissa par la fenêtre ouverte… et de l'autre côté, il faisait grand soleil sur la mer !",
      scene:
        "Magical moment: {prenom}'s bed floats like a little boat on a bright turquoise sea under a sunny sky, the white pillow standing up on a thin mast like a sail; {prenom} sits up in the bed, mouth open with wonder, hugging {doudou}; small sparkling waves splash against the bed; no other characters.",
    },
    {
      texte:
        "Un petit bateau aux voiles rapiécées s'approcha. Un gros pirate à barbe rousse se pencha par-dessus bord. « Ohé ! Moi, c'est Bosco. Nous cherchons un capitaine ! Le nôtre est parti planter des tomates. » Sur son épaule, Pistache, le perroquet vert, répéta : « Des tomates ! Des tomates ! »",
      scene:
        "On the bright sea: a small round wooden pirate ship with patched sails of many colours and a flag with a smiling sun comes alongside the floating bed; Bosco, a big round pirate with a curly red beard, leans over the rail and waves cheerfully, Pistache the green parrot squawking on his shoulder; {prenom} looks up from the bed-boat, holding {doudou}, amazed.",
      presents: ["Bosco", "Pistache"],
    },
    {
      texte:
        "« Moi, je veux bien être capitaine ! » dit {prenom}. Bosco l'aida à monter à bord, avec {doudou}. Il sortit une vieille carte. « Il y a un trésor dessus. Mais on ne comprend rien aux dessins… » Sur la carte, il y avait trois dessins : une île en forme de chaussette, des étoiles et un palmier qui riait.",
      scene:
        "On the deck of the pirate ship: {prenom} and Bosco (big round pirate, curly red beard) lean over an old paper map spread on a barrel; the map shows only three simple pictures, a sock-shaped island, stars and a palm tree (no letters, no numbers); Pistache the green parrot peeks at it from the rail; {doudou} sits on the barrel beside the map.",
      presents: ["Bosco", "Pistache"],
    },
    {
      texte:
        "{prenom} regarda dans la longue-vue. Tout au bout de la mer, il y avait une île longue, avec un bout tout rond… « L'île Chaussette ! » {Il} attrapa la barre et cria : « Ohé, ohé, cap sur le trésor ! » « Cap sur le trésor ! » répéta Pistache, si fort que Bosco en perdit son chapeau.",
      scene:
        "{prenom} stands at the ship's big wooden wheel, steering with both hands and shouting joyfully; far away on the turquoise sea, a long green island shaped like a sock lying down; Bosco's hat flies off in the wind as he laughs; Pistache the green parrot flaps its wings on the rail; {doudou} sits on a coil of rope beside the wheel.",
      presents: ["Bosco", "Pistache"],
    },
    {
      texte:
        "Près de l'île, Bosco se gratta la tête. « Des étoiles en plein jour ? Impossible ! » Mais {prenom} se pencha par-dessus bord. Dans l'eau claire, des étoiles de mer orange faisaient un chemin jusqu'à la plage ! « Ohé, ohé, cap sur le trésor ! » Le bateau suivit les étoiles. Crrrr… Il s'arrêta dans le sable.",
      scene:
        "{prenom} leans over the ship's rail, pointing down excitedly at the clear turquoise water where orange starfish lie in a winding trail toward a white sandy beach; Bosco scratches his head beside {prenom}; {doudou} tucked under {prenom}'s other arm; bright sunny day.",
      presents: ["Bosco"],
    },
    {
      texte:
        "Sur la plage, il y avait cent palmiers. Lequel riait ? {prenom} ferma les yeux et écouta. Le vent soufflait… et un palmier gloussait : hi, hi, hi ! Ça le chatouillait. « C'est lui ! » {prenom} creusa à deux mains. Gratte, gratte, gratte… TOC ! Un coffre !",
      scene:
        "On a sunny beach under a palm tree whose leaves curl and shake in the wind (no face on the tree), {prenom} kneels and digs in the sand with both hands, sand flying; the lid of a wooden chest appears in the hole; Bosco and Pistache the green parrot lean in, excited; {doudou} sits on the sand beside {prenom}.",
      presents: ["Bosco", "Pistache"],
    },
    {
      texte:
        "Bosco ouvrit le coffre en tremblant. Pas d'or, pas de perles… des chaussettes ! Des rouges, des bleues, à pois, à fleurs : toutes les chaussettes perdues du monde étaient là ! [[trouvaille]] Et tout en haut, une chaussette à rayures rouges. « La mienne ! » cria {prenom}.",
      scene:
        "The wooden chest stands open on the sand, overflowing with single colourful socks (spotted, flowery, striped; no gold); {prenom} holds up a red-and-white striped sock with a huge happy smile; Bosco stares at the socks with delight; {doudou} sits on the sand beside the chest; sunny beach.",
      presents: ["Bosco"],
    },
    {
      texte:
        "Bosco enfila deux chaussettes à pois et remua ses orteils. « Un trésor qui tient chaud aux pieds ! Le plus beau de tous ! » Pistache mit une chaussette sur sa tête, comme un bonnet. {prenom} rit si fort qu'{il} tomba dans le sable. Puis {il} laissa tout le coffre à l'équipage, sauf une chaussette : la sienne.",
      scene:
        "On the sunny beach: Bosco sits on the sand wiggling his toes in two spotted socks, beaming; Pistache the green parrot wears a sock on its head like a bonnet; {prenom} rolls on the sand laughing, holding the red-and-white striped sock; no plush toy in this picture.",
      presents: ["Bosco", "Pistache"],
    },
    {
      texte:
        "Le soleil se couchait. {prenom} remonta dans son lit-bateau, la chaussette à la main. L'équipage agitait des chaussettes pour dire au revoir. « Ohé, ohé, cap sur le trésor ! » cria Bosco, et son bateau partit chercher d'autres chaussettes perdues. Splash, splash… le lit rentra par la fenêtre.",
      scene:
        "Pink evening sky over a calm sparkling sea: {prenom} sits in the floating bed-boat holding {doudou} and waving goodbye; in the distance the little pirate ship with patched sails sails away, Bosco waving a spotted sock from the deck.",
      presents: ["Bosco"],
    },
    {
      texte:
        "Au matin, {parent} trouva une chaussette à rayures rouges sur l'oreiller. « Tiens ! Elle est revenue de voyage ? » {prenom} sourit, {doudou} contre sa joue. Et quelque part sur la mer, un gros pirate avait bien chaud aux pieds.",
      scene:
        "Morning sunshine in the cosy bedroom: {prenom} lies in bed smiling with {doudou} against the cheek; on the white pillow lies a red-and-white striped sock; {parent} (seen from behind, face not shown) picks it up, amused; the window is open on a blue sky.",
      presents: ["{parent}"],
    },
  ],
  passages: {
    trouvaille: {
      consigne:
        "Une seule phrase : dans le coffre, au milieu des chaussettes, l'enfant reconnaît un petit objet à lui qu'il avait perdu (un petit jouet, une barrette, une bille…), tiré de ce qu'il aime. C'est drôle et tendre. Commence par « Il y avait même ».",
      defaut: "Il y avait même une petite voiture rouge, perdue depuis longtemps.",
      motsMax: 14,
    },
  },
};
