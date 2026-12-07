/**
 * Les histoires des univers (Féerique, Aventure, Manga, Luxe), écrites et validées par l'atelier
 * le 2 décembre 2026 (texte de lecture : contenu/univers-histoires.md). Même format que les histoires
 * toutes prêtes : seuls le prénom, le doudou, le proche et les accords changent ({masculin|féminin}).
 * Pas encore branchées sur le site : leurs planches (dans le style de chaque univers) restent à dessiner.
 *
 * Le texte doit rester mot pour mot le texte validé (vérifié par tests/unit/histoiresUnivers.test.ts) :
 * ne pas le retoucher sans l'accord de l'atelier. Les scènes (anglais) peuvent être précisées.
 */
import type { HistoireMaitresse } from "./histoiresMaitresses";

export const HISTOIRES_UNIVERS: (HistoireMaitresse & { univers: "feerique" | "aventure" | "manga" | "luxe" })[] = [
  {
    "id": "univers-feerique-jardin",
    "univers": "feerique",
    "themeId": "univers-feerique-jardin",
    "ageMin": 4,
    "ageMax": 8,
    "ouverte": false,
    "titre": "Le jardin des souhaits oubliés",
    "ritournelle": "« Un souhait, ça se donne avec une phrase. »",
    "resume": "Une fée tête en l'air coincée dans l'arrosoir, cinq graines magiques à livrer avant le coucher du soleil : {prenom} va devoir parler aux grands. Et la dernière graine n'a pas de nom…",
    "faits": "Pétale est une fée haute comme une cuillère ; les grands ne la voient pas. Chaque graine est un souhait oublié qui fleurit quand on le rend avec une phrase. {parent} accompagne {prenom} et attend devant chaque porte.",
    "tenueHeros": "a mustard-yellow long-sleeve top under green dungarees with a front pocket, red rubber boots",
    "reglesImage": "WHEN THEY APPEAR: the seeds are small glowing golden seeds, each with a tiny blank paper tag; the wish flowers are tiny glowing flowers shaped like what was wished (a kite, a dog's ear, a bicycle wheel); the green watering can is empty. Pétale stays tiny on every page (the size of a spoon), never human-sized. In village street scenes: a quiet pedestrian lane, the child on the pavement.",
    "cast": [
      {
        "nom": "Pétale",
        "visuel": "FAIRY: a tiny gardener fairy no taller than a spoon (never bigger than the child's hand), rosy cheeks, messy auburn hair under a walnut-shell hat, a little apron smudged with soil, translucent leaf-green wings."
      },
      {
        "nom": "Madame Rose",
        "visuel": "WOMAN: a round cheerful baker in her fifties, flour on her apron, a pink headscarf, rolled-up sleeves."
      },
      {
        "nom": "Monsieur Albert",
        "visuel": "OLD MAN: a tall thin grumpy-looking old man, bushy white eyebrows, a brown cardigan and a flat cap."
      },
      {
        "nom": "Madame Jo",
        "visuel": "WOMAN: a lively woman with curly red hair in a bun, round glasses and a polka-dot apron."
      },
      {
        "nom": "Le facteur",
        "visuel": "MAN: a friendly postman with a moustache, a plain blue jacket and cap without any logo, a heavy brown leather satchel."
      }
    ],
    "couverture": "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view in a sunny cottage garden in front of a blossoming cherry tree, holding {doudou} in both arms against the chest; tiny Pétale (as small as a spoon, leaf wings, walnut-shell hat) flies beside {prenom}'s face, trailing golden sparkle dust; a few tiny glowing seeds float in the air; soft blue sky in the upper third for the title.",
    "pages": [
      {
        "texte": "« Aïe ! Aïe ! Sortez-moi de là ! » La voix venait de l'arrosoir vert, tout vide, posé contre le mur. {prenom}, qui ramassait les tomates avec {parent}, se pencha. Coincée dans le bec de l'arrosoir, la tête en bas, une fée pas plus haute qu'une cuillère agitait les jambes. Elle avait un tablier plein de terre et un chapeau en coquille de noix.",
        "scene": "A sunny vegetable garden in the morning: {prenom}, a small basket of red tomatoes in one arm with {doudou} sitting in it, leans down astonished toward an EMPTY green watering can lying against a stone wall; stuck head-down in its spout, only her tiny legs and little boots kicking, is Pétale.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "{prenom} la fit glisser délicatement et la posa sur {doudou}. « Merci, merci ! Je m'appelle Pétale. Ou Pivoine ? Non, Pétale. J'oublie toujours tout. Même par où on sort d'un arrosoir. » Elle remit son chapeau droit, et un peu de poussière dorée tomba sur le nez de {prenom}.",
        "scene": "In the garden, close-up: {prenom} sits on the grass holding {doudou} in both arms; tiny Pétale stands on top of {doudou}, straightening her walnut-shell hat; a little golden sparkle dust falls onto {prenom}'s nose; {prenom} laughs.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "Pétale tira de son tablier une enveloppe toute fripée. « J'ai une tournée à faire, et je suis déjà en retard ! » Dedans, il y avait cinq graines qui brillaient, chacune avec une étiquette. « Ce sont des souhaits oubliés. Les gens les ont perdus en grandissant. Il faut les leur rendre aujourd'hui. »",
        "scene": "In the garden: {prenom} kneels on the grass, {doudou} held against the chest, and looks with wonder into a crumpled envelope that tiny Pétale holds open with both arms: inside, five small glowing golden seeds, each with a tiny blank paper tag (no writing).",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "« Avant le coucher du soleil, sinon ils fanent pour toujours. » Pétale regarda les étiquettes en plissant les yeux. « Mais je ne sais plus qui habite où. Et les grands ne me voient pas. Toi, tu pourrais leur parler ? » {prenom} baissa la tête. Parler aux grands, ce n'était pas son fort.",
        "scene": "In the garden: tiny Pétale hovers at {prenom}'s eye level, squinting at a blank paper tag, one hand on her hip; {prenom} looks down shyly, chin lowered, hugging {doudou}.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "{Il} regarda {doudou}. {doudou} avait l'air d'accord. Alors {prenom} glissa les cinq graines dans sa poche, prit {doudou} dans ses bras, et Pétale s'installa tout contre {doudou}, comme dans un hamac. {parent} prit son panier : « Je t'accompagne, je t'attendrai devant chaque porte. » « Première étiquette, lut Pétale : un cerf-volant rouge. La boulangère. »",
        "scene": "At the garden gate in the morning sun: {prenom} slips five glowing seeds into the front pocket of the dungarees, {doudou} held in the other arm with tiny Pétale nestled against it like in a hammock; a wicker basket waits on the gatepost.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "À la boulangerie, Madame Rose comptait ses croissants en soupirant. {prenom} resta derrière la porte, le cœur qui cognait. « Vas-y », souffla Pétale. {prenom} entra, tendit la graine sans rien dire, et ressortit en courant. La graine roula sous le comptoir. Madame Rose ne la vit même pas.",
        "scene": "Inside a cosy village bakery with baskets of croissants: Madame Rose counts croissants behind the counter with a sigh; {prenom}, red-cheeked, hurries back toward the door, glancing over the shoulder; one tiny glowing seed rolls under the counter, unseen. No plush toy in this picture.",
        "presents": [
          "Madame Rose"
        ]
      },
      {
        "texte": "Dehors, {prenom} s'assit sur le trottoir, {tout rouge|toute rouge}. « Je n'ai pas réussi à parler. » Pétale se gratta la tête. « Un souhait, ça ne se lance pas comme un caillou. Il faut le donner avec une phrase. » {prenom} prit une grande respiration et retourna à l'intérieur.",
        "scene": "On the pavement in front of the bakery: {prenom} sits on the low doorstep, very red in the face, hugging {doudou}; tiny Pétale, perched on {doudou}, scratches her head thoughtfully.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "« Madame Rose… vous avez fait tomber ça. Je crois que c'est votre cerf-volant rouge. Celui de quand vous étiez petite. » La boulangère ramassa la graine. Elle s'ouvrit dans sa main en une minuscule fleur rouge. Madame Rose éclata de rire. « Mon cerf-volant ! Je l'avais oublié ! »",
        "scene": "In the bakery: {prenom} stands at the counter and points kindly to the floor; Madame Rose, bending down, holds in her open palm a tiny seed blooming into a minuscule red flower shaped like a kite, and bursts out laughing. No plush toy in this picture.",
        "presents": [
          "Madame Rose"
        ]
      },
      {
        "texte": "Elle donna à {prenom} un pain au chocolat encore tiède. « Dimanche, on ira le faire voler sur la colline, tous ensemble. » {prenom} sortit en marchant un peu plus droit. Perchée sur {doudou}, Pétale applaudissait. « Deuxième étiquette : un chien. Le voisin, Monsieur Albert. »",
        "scene": "In front of the bakery: {prenom} walks out standing tall and proud, a pain au chocolat in one hand and {doudou} in the other arm; tiny Pétale, perched on {doudou}, claps her hands.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "Monsieur Albert taillait sa haie, l'air grognon. Il ne parlait jamais à personne. {prenom} s'arrêta devant le portail. Ses jambes voulaient faire demi-tour. Mais {il} pensa à Madame Rose qui riait. « Bonjour, Monsieur Albert. J'ai quelque chose à vous. » Sa voix tremblait à peine.",
        "scene": "A quiet village street with a tall green hedge: grumpy Monsieur Albert trims the top of the hedge with long-handled shears on the far side of a closed low wooden gate; on the street side, {prenom} stands at the gate holding {doudou} and says hello bravely.",
        "presents": [
          "Monsieur Albert"
        ]
      },
      {
        "texte": "La graine s'ouvrit en une fleur qui avait la forme d'une oreille de chien. Le vieux monsieur la regarda longtemps. « Quand j'étais petit, je voulais un chien. Mes parents disaient non. Après, j'ai oublié. » Il se gratta la tête et regarda {parent}, qui attendait au portail. « Le refuge est à côté. Vous viendriez avec moi, samedi ? »",
        "scene": "At the low wooden gate: old Monsieur Albert gazes tenderly at a flower shaped like a floppy dog's ear blooming in his hand; {prenom} stands beside the gate, hands clasped, smiling; {parent} (seen from behind, face not shown) waits just behind {prenom}. No plush toy in this picture.",
        "presents": [
          "Monsieur Albert",
          "{parent}"
        ]
      },
      {
        "texte": "La troisième graine était pour Madame Jo, la voisine d'en face : « Un gâteau trop grand ». {prenom} frappa à sa porte sans même hésiter. Madame Jo pleura un peu, rit beaucoup, et sortit sa vieille recette du gâteau à sept étages. « Il faudra {un apprenti pâtissier|une apprentie pâtissière}. Ça t'intéresse ? »",
        "scene": "At the open door of a pretty house: cheerful Madame Jo, laughing with one tear on her cheek, holds up an old recipe card with a drawing of a seven-tier cake (no writing); {prenom}, holding {doudou}, smiles up at her.",
        "presents": [
          "Madame Jo"
        ]
      },
      {
        "texte": "La quatrième était pour le facteur : « Un vélo bleu ». Il passait justement sur le trottoir, à pied, en traînant un sac trop lourd. {prenom} l'appela. « Monsieur ! Votre vélo bleu ! » Le facteur s'arrêta net, ouvrit la main, et la graine y fleurit, bleue comme une roue toute neuve.",
        "scene": "On the pavement: the postman, a heavy satchel on his shoulder, has stopped and opens his hand, where a tiny bright blue flower blooms like a new bicycle wheel; {prenom}, holding {doudou}, looks up at him, delighted.",
        "presents": [
          "Le facteur"
        ]
      },
      {
        "texte": "Le soleil commençait à descendre. Il restait une graine, la plus petite. Pétale plissa les yeux sur l'étiquette, la retourna, la secoua. « C'est bizarre, il n'y a pas de nom. Il y a juste écrit : “Pour quelqu'un qui ne dit jamais rien.” » {prenom} sentit ses joues chauffer.",
        "scene": "Late-afternoon golden light in the village street: {prenom} looks at one last tiny glowing seed in the palm of one hand, cheeks turning pink; tiny Pétale, perched on {doudou} in {prenom}'s other arm, squints at its blank tag, puzzled.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "{Il} prit la graine. Elle était tiède, et elle battait doucement, comme un tout petit cœur. {Il} savait. C'était son propre souhait, celui qu'{il} n'avait jamais osé dire à personne, parce qu'{il} avait peur qu'on se moque. {Il} le connaissait par cœur.",
        "scene": "Close-up in warm late-afternoon light: {prenom} holds the tiny glowing seed in cupped hands close to the chest, eyes shining with a secret wish; {doudou} is tucked in the crook of one arm.",
        "presents": []
      },
      {
        "texte": "{prenom} rentra à la maison en tenant la main de {parent}, la graine serrée dans l'autre, {doudou} sous le bras, Pétale perchée dessus. Dans le jardin, {prenom} s'arrêta devant {parent}. Aujourd'hui, {il} avait parlé à une boulangère, à un grognon, à un facteur. {Il} pouvait bien parler à {parent}.",
        "scene": "Back in the garden at sunset: {prenom}, {doudou} in one arm, stands facing {parent} (seen from behind, face not shown), the other hand closed tight around the seed, taking a deep breath.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "« {parent}… j'aimerais avoir un jardin à moi. Un tout petit. Rien qu'à moi. » La graine s'ouvrit dans sa main en une pousse verte, minuscule et brillante. {parent} {le|la} regarda, les yeux tout brillants. « Tu sais quoi ? Le coin près du cerisier est libre. Il t'attendait. »",
        "scene": "In the garden at sunset: in {prenom}'s open palm, the seed opens into a tiny shining green sprout; {prenom} looks up hopefully, {doudou} held in the other arm; {parent} (seen from behind, face not shown) kneels in front of {prenom}.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "{prenom} et {parent} prirent une pelle, un seau, et creusèrent ensemble. {prenom} planta la pousse {lui-même|elle-même} et l'arrosa avec l'arrosoir vert, en vérifiant d'abord qu'il n'y avait personne dans le bec. Pétale, assise sur le bord du seau, riait si fort que son chapeau s'envola. Encore.",
        "scene": "Next to a blossoming cherry tree: {prenom} waters a tiny shining sprout in freshly dug soil with the green watering can; a small spade lies beside a bucket; tiny Pétale sits on the bucket's rim, laughing, her walnut-shell hat flying off; {doudou} sits on the grass right next to {prenom}.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "Le soleil était orange quand Pétale bâilla. « Tournée finie. Personne n'a fané, et c'est grâce à toi. » Elle vola jusqu'au cerisier. « Je repasserai voir ton jardin. Enfin, si je n'oublie pas. » Elle disparut dans les feuilles en laissant une traînée de poussière dorée.",
        "scene": "Orange evening sky over the garden: tiny Pétale yawns and flies toward the cherry tree, leaving a trail of golden sparkle dust; {prenom}, hugging {doudou}, waves goodbye.",
        "presents": [
          "Pétale"
        ]
      },
      {
        "texte": "Le soir, au dîner, {prenom} raconta toute sa journée. {Il} parla tellement que {parent} en oublia le dessert. Dehors, dans son jardin à {lui|elle}, la petite pousse brillait sous la lune. Et dans sa poche, à côté de {doudou}, {prenom} gardait une étiquette vide. Pour le prochain souhait.",
        "scene": "Night, a warm lamp-lit kitchen: {prenom} talks happily at the dinner table, arms wide, {doudou} on the chair right next to {prenom}; through the window, in the dark garden by the cherry tree, a tiny sprout glows under the moon.",
        "presents": []
      }
    ],
    "passages": {}
  },
  {
    "id": "univers-aventure-phare",
    "univers": "aventure",
    "themeId": "univers-aventure-phare",
    "ageMin": 4,
    "ageMax": 8,
    "ouverte": false,
    "titre": "Le phare du bout du monde",
    "ritournelle": "« Tu n'es pas tout seul. »",
    "resume": "Une nuit de tempête, le phare s'éteint et le bateau de Jules ne trouve plus le port. Avec {parent}, une mouette trop bavarde et un vieux gardien enrhumé, {prenom} monte les cent vingt marches pour rallumer la lumière.",
    "faits": "Le phare est au bout du chemin des dunes. La lampe est électrique, jamais une flamme. {parent} monte toujours juste derrière {prenom} ; Gustave, enrhumé, reste en bas et guide par la radio. Capucine est une mouette qui parle.",
    "tenueHeros": "a navy-and-white striped long-sleeve top, dark blue dungarees, red rubber boots",
    "reglesImage": "ONLY WHEN THE SCENE SHOWS THE LIGHTHOUSE FROM OUTSIDE: a tall white-and-red striped lighthouse at the end of a sandy dune path, never on a jetty or a sea wall (indoor scenes stay indoors, no lighthouse drawn outside). Inside the lighthouse: a spiral staircase WITH A HANDRAIL. THE LAMP is electric: never a flame, never fire, never candles. Draw ONLY the people the scene names, nobody else. Night pages: deep-blue night with warm, readable light.",
    "fiches": 2,
    "cast": [
      {
        "nom": "Gustave",
        "visuel": "OLD MAN: an old lighthouse keeper with a short white beard, a round rosy-pink nose (a clean nose, never dripping, nothing on his face), wrapped in thick woollen blankets."
      },
      {
        "nom": "Capucine",
        "visuel": "SEAGULL: a ruffled white-and-grey seagull with a bright yellow beak and lively eyes, a real bird (no clothes)."
      },
      {
        "nom": "Jules",
        "visuel": "MAN: a burly fisherman with a black beard, an orange oilskin jacket and a grey knitted cap."
      }
    ],
    "couverture": "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on a sandy dune path at dusk, in red rubber boots, holding {doudou} in both arms against the chest; behind, a tall white-and-red striped lighthouse sends a warm beam across a deep-blue sky; Capucine the seagull glides beside {prenom}; deep-blue sky in the upper third for the title.",
    "pages": [
      {
        "texte": "La tempête durait depuis trois jours. Dans la maison de vacances, au bord de la mer, les volets claquaient et la pluie tambourinait sur le toit comme mille petits doigts impatients. {prenom}, le nez collé à la vitre, regardait le phare tout au bout du chemin des dunes. Ce soir, il ne s'allumait pas.",
        "scene": "Dusk in a cosy seaside holiday house: {prenom} kneels on a window seat behind the closed window, nose to the rain-streaked glass, hugging {doudou}; outside, at the end of a sandy dune path, a tall white-and-red lighthouse stands dark against a stormy grey sky.",
        "presents": []
      },
      {
        "texte": "18 heures. Le téléphone sonna. {parent} décrocha, écouta, et son visage devint tout pâle. « C'est le port. Le bateau de Jules, le pêcheur, n'est pas rentré. Et Gustave, le gardien du phare, a un si gros rhume qu'il doit rester au lit. Sans phare, Jules ne trouvera jamais l'entrée du port. »",
        "scene": "The holiday house living room in the evening, rain on the windows: {parent} (seen from behind, face not shown) holds an old telephone to the ear; {prenom}, holding {doudou}, looks up, worried.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "18 h 15. {parent} enfila son ciré jaune. « Je vais chez Gustave avec de la soupe. Toi, tu restes au chaud. » Mais {prenom} enfila aussi ses bottes, attrapa {doudou} et sa lampe de poche. « Je viens. Gustave est mon copain. » {parent} hésita, puis lui tendit la main.",
        "scene": "In the entrance hall: {parent} (seen from behind, face not shown), in a yellow raincoat over the dark green sweater and carrying a pot of soup, holds out a hand; {prenom}, in red rubber boots, holding {doudou} and a small torch, takes the hand.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "18 h 40. La voiture de {parent} s'arrêta au pied du phare, et {parent} et {prenom} coururent jusqu'à la porte sous la pluie battante. Gustave était enroulé dans trois couvertures, le nez rouge comme une cerise. « Atchoum ! Le moteur de la lampe est en panne, et je ne tiens pas debout. Il y a cent vingt marches, et je n'arrive même pas à la première. »",
        "scene": "Inside the lighthouse's ground-floor room, warm lamp light: old Gustave, wrapped in three blankets in an armchair, sneezes into a big white handkerchief, his nose round and pink like a cherry; {prenom}, wet from the rain, holding {doudou}, looks at him with concern; behind, the first steps of a spiral staircase with a handrail.",
        "presents": [
          "Gustave"
        ]
      },
      {
        "texte": "19 heures. Une mouette entra par la fenêtre, toute ébouriffée. « Bonsoir-je-suis-Capucine-j'ai-vu-le-bateau-de-Jules-il-est-derrière-les-rochers-noirs-il-tourne-en-rond ! » {prenom} ouvrit de grands yeux. Une mouette qui parle ? Gustave haussa les épaules en reniflant. « Elle parle. Beaucoup trop. Mais elle voit tout, même dans le brouillard. Et ce soir, on a besoin de ses yeux. »",
        "scene": "In the lighthouse room: Capucine, a ruffled seagull who has just flown in through the window, talks very fast, wings spread; {prenom}, holding {doudou}, stares at her wide-eyed.",
        "presents": [
          "Capucine"
        ]
      },
      {
        "texte": "19 h 10. « Il faut quelqu'un en haut pour allumer la lampe à la main, expliqua Gustave. Quelqu'un de léger, qui ne glisse pas. » Tout le monde regarda {prenom}. Cent vingt marches, dans le noir, avec le vent qui hurlait. {prenom} serra {doudou} contre {lui|elle}. C'était beaucoup trop pour {lui|elle}.",
        "scene": "At the foot of a very tall spiral staircase with a handrail disappearing up into the dark: {prenom} squeezes {doudou} tight and looks up anxiously; rain lashes the small window.",
        "presents": []
      },
      {
        "texte": "19 h 20. {parent} s'agenouilla. « Tu n'iras pas {tout seul|toute seule}. Je monte juste derrière toi, marche après marche, et Capucine vole devant. Toi, tu fais {le gardien|la gardienne}. » Gustave lui tendit un gros trousseau de clés. « Et moi, je te dis quoi faire, par la radio. » {prenom} prit les clés.",
        "scene": "At the foot of the spiral staircase: old Gustave, in his blankets, holds out a big ring of old keys to {prenom}, who reaches for them with both hands, smiling; at the edge of the picture, only the hand and dark green sleeve of {parent} (face not shown) rests on {prenom}'s shoulder. No plush toy in this picture.",
        "presents": [
          "{parent}",
          "Gustave"
        ]
      },
      {
        "texte": "19 h 30. {prenom} monta, en tenant bien la rampe. Une, deux, trois… Juste derrière {lui|elle}, {parent} comptait : « Vingt ! Trente ! » Capucine voletait devant {lui|elle} en racontant l'histoire de sa grand-tante, qui avait volé un sandwich à un touriste. Ça faisait rire {prenom}. Et quand on rit, on a moins peur.",
        "scene": "On the spiral staircase lit by small wall lamps: {prenom} climbs, one hand on the handrail, laughing (no plush toy in this picture); Capucine flutters just ahead; {parent} (seen from behind, face not shown) climbs right behind.",
        "presents": [
          "Capucine",
          "{parent}"
        ]
      },
      {
        "texte": "19 h 45. « Cent vingt ! » {prenom} poussa la trappe. {Il} était tout en haut. La grande lampe dormait au milieu de ses énormes verres, comme un œuf dans un nid de cristal. Dehors, la mer était noire. La radio grésilla : « Bravo, {prenom} ! Maintenant, cherche le levier rouge. »",
        "scene": "The lamp room at the top of the lighthouse: {prenom}, holding {doudou}, pokes the head up through an open trapdoor and discovers a big unlit electric lamp inside huge round glass panels, like an egg in a crystal nest; black sea and rain outside; a small radio hangs on a hook.",
        "presents": []
      },
      {
        "texte": "19 h 50. {prenom} trouva le levier rouge. {Il} tira. {Il} tira encore, de toutes ses forces. Le levier ne bougea pas d'un millimètre. Il était rouillé, collé par le sel. « Il ne bouge pas ! » cria {prenom} dans la radio. {Il} avait envie de pleurer. {parent}, qui reprenait son souffle, posa la main sur son épaule.",
        "scene": "In the lamp room: {prenom} pulls with both hands on a rusty red lever that will not move, eyes full of tears; {doudou} sits on the floor right next to {prenom}; {parent} (seen from behind, face not shown) lays a hand on {prenom}'s shoulder.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "20 heures. « Tu n'es pas {tout seul|toute seule} », grésilla la voix de Gustave. « Capucine, tu as le bec le plus solide de la côte. » La mouette se posa sur le levier. « Toi, tu tires, moi, je cogne, et on compte jusqu'à trois ! » Un, deux, trois… Clonk !",
        "scene": "In the lamp room: Capucine perches on the red lever and knocks it with her beak while {prenom} pulls with both hands, counting; a small radio crackles on the wall; {doudou} sits right next to {prenom}.",
        "presents": [
          "Capucine"
        ]
      },
      {
        "texte": "20 h 05. Le levier céda d'un coup. Une petite lumière s'alluma au cœur de la lampe. Mais elle était si faible, si jaune, qu'on aurait dit une bougie au fond d'une grotte. Capucine regarda par la fenêtre. « Je ne la vois même pas d'ici, alors Jules… »",
        "scene": "In the lamp room: a weak little yellow electric light glows deep inside the big lamp behind salt-crusted glass; Capucine looks out of the window, worried; {prenom}, holding {doudou}, looks at the faint glow.",
        "presents": [
          "Capucine"
        ]
      },
      {
        "texte": "20 h 10. {prenom} réfléchit très fort. Les verres étaient couverts de sel, comme des lunettes après une baignade. « Il faut les nettoyer ! » {Il} enleva son pull et frotta, frotta. Capucine frotta avec ses ailes. Sur le rebord de la lampe, {doudou} surveillait la mer comme un vrai matelot.",
        "scene": "In the lamp room: {prenom} rubs the salt-crusted glass panels with a rolled-up navy jumper; Capucine wipes the glass with her wings; {doudou} sits on the ledge at the base of the lamp right next to {prenom}, facing the sea like a little sailor.",
        "presents": [
          "Capucine"
        ]
      },
      {
        "texte": "20 h 25. Les verres brillaient. La lumière, derrière eux, grandit, s'étira, et un rayon blanc partit vers la mer. Mais il restait immobile, tourné vers les rochers. « Il faut qu'il tourne, dit Gustave à la radio. Sinon Jules croira que c'est une étoile. »",
        "scene": "Seen from outside at night: the lighthouse, its glass now clean, sends a bright white beam over the dark sea toward black rocks; rain and waves far below. No people visible.",
        "presents": []
      },
      {
        "texte": "20 h 30. {prenom} trouva une grande manivelle. Elle était dure, mais {il} la tourna, tour après tour. Le rayon se mit à balayer la mer, lentement, comme un grand bras qui fait signe. Ses bras étaient tout fatigués. À côté {de lui|d'elle}, {parent} l'encourageait : « Tiens bon ! »",
        "scene": "In the lamp room: {prenom} turns a big crank handle with both hands, tired but determined; the white beam sweeps across the dark sea outside; {doudou} sits on the floor right next to {prenom}; {parent} (seen from behind, face not shown) cheers beside {prenom}.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "20 h 50. « Je le vois ! hurla Capucine. Il fait demi-tour ! Il suit la lumière ! » Pou-ouh ! Pou-ouh ! La corne du bateau de Jules répondit dans la nuit. {prenom} tournait toujours la manivelle, et à chaque tour, {il} se sentait un peu plus {grand|grande}.",
        "scene": "Outside at night on the dark sea: a small fishing boat with a bright lantern turns around and follows the lighthouse beam; Capucine flies above it, squawking with joy. No people visible.",
        "presents": [
          "Capucine"
        ]
      },
      {
        "texte": "21 h 15. Le bateau entra dans le port. {prenom} vit de tout petits bonhommes sauter sur le quai et agiter les bras vers le phare. Vers {lui|elle}. Gustave grésilla dans la radio, la voix toute émue : « Tu as réussi, {prenom}. » « On a réussi », corrigea {prenom}.",
        "scene": "At the top window of the lighthouse: {prenom}, holding {doudou}, looks down proudly at the little harbour far below, where a fishing boat is moored and tiny figures on the quay wave their arms (far away, no faces).",
        "presents": []
      },
      {
        "texte": "21 h 30. {prenom} et {parent} redescendirent les cent vingt marches, main dans la main. En bas, Gustave les attendait. Assis dans ses couvertures, il lui tendit une vieille casquette de gardien. « Elle est un peu grande. Mais un jour, elle t'ira. Et ce jour-là, le phare aura besoin de toi. »",
        "scene": "At the foot of the spiral staircase: old Gustave, in his blankets, holds out an old navy lighthouse keeper's cap, much too big; {prenom}, holding {doudou}, takes it, beaming.",
        "presents": [
          "Gustave"
        ]
      },
      {
        "texte": "6 heures du matin. La tempête était finie. Quelqu'un frappa à la porte de la maison de vacances. C'était Jules, le pêcheur, avec des croissants chauds et un panier de crevettes. « On m'a dit que {prenom} avait rallumé le phare, et qu'{il} ne quittait jamais son doudou. C'est pour toi ! »",
        "scene": "Dawn at the door of the holiday house, the storm is over, pink sky: Jules the fisherman holds out a basket of warm croissants and a basket of shrimp; {prenom}, holding {doudou}, opens the door in surprise.",
        "presents": [
          "Jules"
        ]
      },
      {
        "texte": "Ils prirent le petit-déjeuner tous ensemble : {parent}, Gustave, Jules, {prenom}, {doudou} et Capucine, qui volait les miettes. La mer était calme et toute rose. {prenom} portait sa casquette trop grande. {Il} savait maintenant qu'{il} pouvait compter sur eux. Et qu'eux pouvaient compter sur {lui|elle}.",
        "scene": "Breakfast at a wooden table by the window at sunrise, calm pink sea outside: {prenom}, wearing the oversized keeper's cap, smiles (no plush toy in this picture); Capucine steals croissant crumbs on the table; Jules raises his cup; several cups and a basket of croissants on the table.",
        "presents": [
          "Capucine",
          "Jules"
        ]
      }
    ],
    "passages": {}
  },
  {
    "id": "univers-manga-dojo",
    "univers": "manga",
    "themeId": "univers-manga-dojo",
    "ageMin": 4,
    "ageMax": 8,
    "ouverte": false,
    "titre": "Le dojo des nuages",
    "ritournelle": "« Respire, attends, et le vent viendra. »",
    "resume": "Sur une montagne qui flotte dans le ciel, {prenom} a sept jours pour se préparer au grand tournoi des cerfs-volants. Mais au dojo des nuages, Maître Bambou n'apprend pas à courir : il apprend à attendre.",
    "faits": "Le dojo flotte au-dessus des nuages ; on y arrive sur un nuage tout rond, avec l'accord de {parent}. Maître Bambou est un vieux panda très calme, Hana une renarde rapide et fière. Le ruban bleu est le porte-bonheur de {prenom}.",
    "tenueHeros": "a red hoodie, dark blue trousers, white sneakers",
    "doudouNeutre": "a plain soft grey plush rabbit with long floppy ears",
    "reglesImage": "THE HERO is a fully human child: no animal ears, no tail. Only ONE child in every picture. WHEN HANA IS IN THE PICTURE: a real fox animal with a purple scarf (no jacket, no human body). WHEN THEY APPEAR: the hero's kite is a white diamond kite with a big blue cloud painted in its centre; Hana's kite is a red diamond kite; a small blue ribbon on the hero's wrist until it is tied to the white kite's tail, and at the end a silver ribbon on the wrist. THE WIND: grey gusts and swirls under a dry sky. Clouds are soft and fluffy; everyone stays safely on the ground or on the clouds.",
    "cast": [
      {
        "nom": "Maître Bambou",
        "visuel": "GIANT PANDA: an old, very calm giant panda standing on two legs, white eyebrows, gentle half-closed eyes, a long green kimono with a brown belt (never shorts)."
      },
      {
        "nom": "Hana",
        "visuel": "FOX: a real fox ANIMAL, not a person: a small slender young fox with a fox head and muzzle, bright orange fur, white chest, four slim legs with black socks, a big bushy white-tipped tail, amber eyes; she wears ONLY a small purple scarf around her neck. She may stand up on her hind legs for a moment like a playful animal. Never a human, never a child with fox ears, never clothes.",
        "fiche": 2
      }
    ],
    "couverture": "Book cover, medium shot: {prenom} stands facing the viewer in a three-quarter front view on a fluffy cloud in front of a floating mountain with a wooden dojo, holding {doudou} in one arm and, in the other hand, the string of a white diamond kite with a big blue cloud painted in its centre, flying high in the sky behind; at {prenom}'s feet sits Hana, the small orange fox with a purple scarf, looking up happily; bright blue sky in the upper third for the title.",
    "pages": [
      {
        "texte": "Hiiiyaaa ! Hana était déjà en l'air quand {prenom} arriva en haut de l'escalier de nuages. La renarde fit trois saltos, atterrit sur un pied et {le|la} regarda de haut. « C'est toi qui arrives seulement maintenant ? Tu es en retard. Ici, au dojo des nuages, on n'attend personne. »",
        "scene": "On a floating mountain above the clouds, at the top of a staircase made of clouds, in front of a wooden dojo: Hana, the small orange fox with a purple scarf lands on one foot after a flip and looks down proudly; {prenom}, just arriving, holding {doudou}, a small blue ribbon on the wrist, looks up at her.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "{prenom} serra {doudou}. Tout à l'heure, un nuage tout rond s'était posé dans le jardin, et {parent} avait souri : « Vas-y, et reviens nous raconter. » {Il} était {monté|montée} dessus. Maintenant, autour {de lui|d'elle}, une montagne flottait dans le ciel, avec un dojo en bois au toit recourbé et une cloche qui tintait au vent.",
        "scene": "Wide view: {prenom}, holding {doudou}, a small blue ribbon on the wrist, stands amazed on a round fluffy cloud before a floating mountain with a wooden dojo with a curved roof and a small bronze bell.",
        "presents": []
      },
      {
        "texte": "Un vieux panda en kimono vert balayait les marches, très, très lentement. « Bienvenue, {prenom}. Je suis Maître Bambou. Dans sept jours, c'est le grand tournoi des cerfs-volants. Le vainqueur reçoit le ruban d'argent. » {prenom} ouvrit grand les yeux. Un tournoi ! {Il} adorait gagner.",
        "scene": "On the dojo's wooden steps: Maître Bambou sweeps very slowly and welcomes {prenom}; {prenom}, holding {doudou}, opens the eyes wide with excitement.",
        "presents": [
          "Maître Bambou"
        ]
      },
      {
        "texte": "« Je suis {prêt|prête} ! On commence quand ? » Maître Bambou lui tendit… un balai. « Maintenant. Balaie la cour. » {prenom} balaya à toute vitesse. Les feuilles s'envolèrent partout, et {il} dut tout recommencer. Hana, perchée sur le toit, riait aux éclats. « Tu ne tiendras pas une journée ! »",
        "scene": "In the dojo courtyard: {prenom} sweeps much too fast with a broom, leaves flying everywhere; Hana, the small orange fox with a purple scarf sits on the dojo roof, laughing; {doudou} sits on the steps right next to {prenom}.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "Premier jour. {prenom} devait remplir un seau au ruisseau, avec une tasse. {Il} courut, renversa la moitié de l'eau, recourut. Le soir, son seau était à moitié vide. Le panda, lui, avait rempli le sien sans courir, tasse après tasse. « Respire, attends, et le vent viendra », dit-il.",
        "scene": "By a tiny shallow stream: {prenom} runs with a cup, splashing water, toward a half-empty wooden bucket; Maître Bambou calmly fills his full bucket, cup after cup; {doudou} sits on a flat stone right next to {prenom}.",
        "presents": [
          "Maître Bambou"
        ]
      },
      {
        "texte": "{prenom} ne comprenait rien à cette phrase. Le deuxième jour, {il} apprit à tenir debout sur une poutre posée sur un nuage. {Il} perdit l'équilibre dix fois, et atterrit dix fois dans le nuage, tout mou. Le troisième jour, à lancer un cerf-volant. {Il} le lança trop fort, et le cerf-volant finit dans un arbre. Hana, elle, réussissait tout du premier coup.",
        "scene": "In the courtyard: {prenom} wobbles on a low wooden beam laid on a soft fluffy cloud, arms out, about to tumble into the cloud; Hana, the small orange fox with a purple scarf watches with a smirk; in the background, a white kite caught in a tree. No plush toy in this picture.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "Le quatrième jour, {prenom} jeta son cerf-volant par terre. « C'est nul ! Je n'y arriverai jamais ! » {Il} partit bouder derrière le dojo, {doudou} sous le bras. {Il} s'assit sur une pierre, les joues rouges. {Il} avait envie de rentrer chez {lui|elle}.",
        "scene": "Behind the dojo: {prenom} sits sulking on a stone, cheeks red, hugging {doudou}; a white kite with a blue cloud lies on the ground nearby.",
        "presents": []
      },
      {
        "texte": "Sans le vouloir, {il} se mit à caresser {doudou} tout doucement, comme {il} le faisait le soir quand {il} était {énervé|énervée}. Une caresse, deux, trois, quatre… Son cœur ralentit. Et pour la première fois, {il} entendit le vent chanter dans les tuiles, tout doucement.",
        "scene": "Behind the dojo, calm: {prenom} gently strokes {doudou} on the lap, eyes half closed, listening; the wind draws small soft swirls along the roof tiles.",
        "presents": []
      },
      {
        "texte": "Maître Bambou s'assit à côté {de lui|d'elle}, sans rien dire. Au bout d'un long moment, il parla. « Tu entends ? Le vent est comme un chat. Si tu cours après, il s'en va. Si tu t'assois tranquillement, il vient se frotter contre toi. » Cette fois, {prenom} comprit un peu.",
        "scene": "Behind the dojo: Maître Bambou sits silently beside {prenom} on the stone; {prenom}, holding {doudou}, listens; a gentle swirl of wind shaped like a curled-up cat circles around them.",
        "presents": [
          "Maître Bambou"
        ]
      },
      {
        "texte": "Le cinquième jour, {prenom} balaya la cour lentement. Les feuilles restèrent en tas. Le sixième jour, {il} tint sur la poutre jusqu'au bout. {Il} ne courait plus. {Il} respirait. Hana {le|la} regardait du coin de l'œil. Elle ne riait plus du tout.",
        "scene": "In the courtyard: {prenom} walks calmly to the end of the low wooden beam, breathing, arms relaxed; the swept leaves lie in a neat pile; Hana, the small orange fox with a purple scarf watches from the side, serious, no longer laughing; {doudou} sits right next to the beam.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "Le septième jour, c'était le tournoi. Tous les apprentis du ciel étaient là : des singes, des grues, des tortues volantes. Hana passa devant {prenom} sans {le|la} regarder, son cerf-volant rouge à la main. « Prépare-toi à perdre. » {prenom} ne répondit pas. {Il} respirait.",
        "scene": "Tournament day on the mountain top, colourful pennants: Hana, the small orange fox with a purple scarf walks proudly past {prenom} with her red kite, nose in the air; {prenom}, holding {doudou} and a white kite with a blue cloud, breathes calmly.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "Mais au moment du départ, une grande bourrasque arriva sur la montagne : un vent fou, tout gris, qui changeait de direction toutes les secondes. Les cerfs-volants des autres apprentis tourbillonnèrent et s'écrasèrent les uns après les autres. Crac ! Crac !",
        "scene": "A strong grey gust of wind sweeps the mountain top under a dry grey sky: several kites tumble and crash; {prenom} holds {doudou} close and leans into the wind.",
        "presents": []
      },
      {
        "texte": "Hana lança le sien de toutes ses forces. Il monta, tournoya… et la ficelle lui échappa des mains. Le cerf-volant rouge fila dans la bourrasque. Hana tomba à genoux. Elle avait des larmes dans les yeux. C'était la première fois que {prenom} la voyait triste.",
        "scene": "On the windy mountain top under a dry grey sky: Hana, the small orange fox with a purple scarf, sits alone on the ground with a tear on her cheek, watching her red kite fly away into the grey gust. No child and no plush toy in this picture.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "{prenom} regarda son propre cerf-volant. Avec ce vent fou, il tournerait dans tous les sens, lui aussi. {Il} eut une idée. {Il} dénoua le petit ruban bleu qu'{il} portait au poignet, son porte-bonheur, et l'attacha au bout de la queue, pour l'alourdir et le garder droit. {Il} serra {doudou} : « On le prête juste pour aujourd'hui. »",
        "scene": "Close-up: {prenom} ties the small blue ribbon from the wrist to the tail of the white kite with the blue cloud; {doudou} sits right next to {prenom}.",
        "presents": []
      },
      {
        "texte": "Puis {il} s'approcha d'Hana et lui tendit la main. « On le lance ensemble ? Toi, tu cours vite. Moi, je tiens la ficelle et j'attends le bon vent. » La renarde {le|la} regarda, surprise. Puis elle essuya ses yeux et prit sa main. « D'accord. Mais c'est moi qui compte. »",
        "scene": "On the mountain top: on the left, the human child {prenom} kneels and holds out an open hand; on the right, Hana, the small orange fox with a purple scarf, wipes her eye with one paw and lays the other paw in the child's hand; {doudou} sits right next to {prenom}.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "« Un, deux, trois ! » Hana courut, légère comme une plume. {prenom} ne tira pas. {Il} respira et attendit, malgré la bourrasque, malgré les cris des autres. Et soudain, le vent passa sous le papier, juste au bon moment. Le cerf-volant monta, bien droit grâce au ruban, au-dessus de la bourrasque.",
        "scene": "On the mountain top: {prenom} holds the kite string calmly, waiting, looking up; the white kite with the big blue cloud rises straight into the sky, the blue ribbon on its tail; {doudou} sits right next to {prenom}. No fox in this picture.",
        "presents": []
      },
      {
        "texte": "Là-haut, il traversa les nuages gris et apparut dans le ciel clair, tout seul, comme une étoile en plein jour. Tous les apprentis levèrent la tête. Même le vent sembla se calmer pour le regarder. Maître Bambou sourit, les yeux fermés, comme s'il le voyait sans regarder.",
        "scene": "High above grey clouds in a clear blue sky: the white kite with the big blue cloud and the blue ribbon flies alone like a star in daylight. No characters at all in this picture.",
        "presents": []
      },
      {
        "texte": "Le panda s'approcha avec le ruban d'argent. Il le coupa en deux avec ses grosses pattes. « Une moitié pour la renarde qui a couru. Une moitié pour l'enfant qui a attendu. Ensemble, vous avez été plus forts que la bourrasque. » Hana et {prenom} s'inclinèrent {l'un|l'une} devant l'autre.",
        "scene": "In the dojo courtyard: Maître Bambou, the old giant panda in a green kimono, stands in the middle holding one half of a shining silver ribbon in each paw; on the left, the human child {prenom} bows; on the right, Hana, the small orange fox with a purple scarf, bows too. Only ONE child. No plush toy in this picture.",
        "presents": [
          "Maître Bambou",
          "Hana"
        ]
      },
      {
        "texte": "Le vent s'était calmé. Le soleil se levait sur la montagne et faisait briller les toits du dojo. Hana s'assit à côté de {prenom}, au bord du nuage. « Demain, je t'apprends les saltos ? » {prenom} sourit. « Et moi, je t'apprends à attendre. »",
        "scene": "Sunrise on the floating mountain, the dojo roofs glowing gold: the human child {prenom} sits on a soft cloud, hugging {doudou} (a small plush toy held in the arms), smiling; Hana, the small orange fox with a purple scarf, is curled up on the cloud beside the child. Only ONE plush toy, only ONE child.",
        "presents": [
          "Hana"
        ]
      },
      {
        "texte": "{prenom} noua son demi-ruban d'argent à son poignet, à la place du bleu. En bas, très loin, {il} voyait sa maison et son école. {Il} descendrait bientôt. Mais {il} savait qu'{il} reviendrait demain, et après-demain. {Il} avait tout son temps. {Il} respira, et le vent se leva, tout doux, pour {le|la} ramener.",
        "scene": "On a small round cloud gently floating down toward a little house and a school far below: {prenom}, hugging {doudou}, ties a shiny silver ribbon around the wrist, with a peaceful smile; soft morning light.",
        "presents": []
      }
    ],
    "passages": {}
  },
  {
    "id": "univers-luxe-bal",
    "univers": "luxe",
    "themeId": "univers-luxe-bal",
    "ageMin": 4,
    "ageMax": 8,
    "ouverte": false,
    "titre": "Le bal des étoiles",
    "ritournelle": "« Tap, tap, on secoue, on tourne ! »",
    "resume": "La plus petite étoile a disparu, et le grand bal du ciel ne peut pas commencer sans elle. Avec sa loupe et {doudou}, {prenom} mène l'enquête dans un palais de verre et d'or.",
    "faits": "{parent} a lu l'invitation et laisse partir {prenom} en carrosse, avec un chocolat chaud au retour. Lumi est la plus petite étoile ; elle se cache dans une boîte à musique. La danse de la maison : on tape deux fois des pieds, on secoue les bras, on tourne.",
    "tenueHeros": "navy-blue pyjamas with tiny golden stars, soft felt slippers",
    "doudouNeutre": "a plain soft grey plush rabbit with long floppy ears",
    "reglesImage": "IN PALACE SCENES: blue glass and gold, crystal chandeliers, white marble floors. STAR-PEOPLE: each one is a softly glowing five-pointed STAR with a gentle face (a star shape, never a human body, never a girl or a lady); a tiny gown or cape is simply draped over the star. WHEN IT APPEARS: the music box is a big golden music box. Elegant, refined painting. THE GLASS CARRIAGE: the child always sits safely inside it.",
    "cast": [
      {
        "nom": "La Reine de la Nuit",
        "visuel": "WOMAN: a tall gentle queen with deep-brown skin, long silver hair braided with tiny stars, a slender golden circlet, a midnight-blue cape embroidered with gold; kind smile."
      },
      {
        "nom": "Lumi",
        "visuel": "STAR: the tiniest star, a little glowing golden five-pointed star the size of an apple, with a sweet round face and short rays that move like arms."
      },
      {
        "nom": "La Grande Ourse",
        "visuel": "BEAR: a big plump grumpy bear made of soft deep-blue starlight dotted with seven golden stars, never a teddy bear, never a plush toy."
      },
      {
        "nom": "L'étoile filante",
        "visuel": "SHOOTING STAR: a slim streak of white-gold light with a small cheerful face at its head and a long sparkling tail."
      }
    ],
    "couverture": "Book cover, medium shot: {prenom}, in navy pyjamas with tiny golden stars, stands facing the viewer in a three-quarter front view on the marble floor of a palace of blue glass and gold, holding {doudou} in both arms against the chest; tiny Lumi, a little glowing star with a sweet face, floats beside {prenom}'s shoulder; crystal chandeliers; deep-blue starry sky in the upper third for the title.",
    "pages": [
      {
        "texte": "« La plus petite étoile a disparu. » C'est ce qui était écrit, en lettres d'or, sur l'enveloppe que {parent} trouva sous la porte, au moment du coucher. {parent} lut la suite à voix haute : « Nous avons besoin de quelqu'un qui sait chercher les étoiles. On nous a dit que c'était toi. Le carrosse passe à minuit. »",
        "scene": "A cosy bedroom at bedtime, warm lamp light: {parent} (seen from behind, face not shown) sits on the edge of the bed holding an elegant midnight-blue envelope with golden lettering (no readable words); {prenom}, in bed, hugging {doudou}, listens with wide eyes.",
        "presents": [
          "{parent}"
        ]
      },
      {
        "texte": "À minuit pile, un carrosse de verre tiré par deux cygnes de lumière s'arrêta devant la fenêtre. {parent} l'ouvrit et fit un clin d'œil à {prenom} : « Vas-y, je t'attends avec un chocolat chaud. » {prenom} attrapa {doudou} et une loupe. Pour une enquête, il faut toujours une loupe. Le carrosse s'envola au-dessus des toits, des clochers et des nuages endormis.",
        "scene": "At midnight, a carriage made of glass pulled by two swans made of light glides over moonlit rooftops and church towers; inside, {prenom}, holding {doudou} and a big magnifying glass, looks out of the carriage window in wonder.",
        "presents": []
      },
      {
        "texte": "Tout en haut du ciel brillait un palais de verre bleu et d'or, illuminé comme un lustre géant. Dans la salle de bal, des centaines d'étoiles attendaient, en robes et en capes. Mais personne ne dansait. La musique s'était arrêtée. {prenom} se sentit {tout petit|toute petite}, en pyjama, avec son doudou.",
        "scene": "A grand ballroom in a palace of blue glass and gold lit like a giant chandelier: in the background, rows of softly glowing star-people in gowns and capes stand still, no one dancing; in the doorway, {prenom}, in starry pyjamas and felt slippers, holding {doudou}, looks small and shy.",
        "presents": []
      },
      {
        "texte": "Une grande dame en cape bleu nuit brodée d'or s'avança. « Merci d'être {venu|venue}, {prenom}. Je suis la Reine de la Nuit. Lumi, notre plus petite étoile, a disparu ce soir. Le bal ne peut pas commencer sans elle. Le ciel serait incomplet. » Elle avait l'air très inquiète.",
        "scene": "In the ballroom: La Reine de la Nuit bends toward {prenom} with a worried look; {prenom}, holding {doudou}, listens.",
        "presents": [
          "La Reine de la Nuit"
        ]
      },
      {
        "texte": "« Quand l'avez-vous vue pour la dernière fois ? » demanda {prenom}, de sa voix la plus sérieuse. La Reine réfléchit. « Elle était là, près des grandes portes, en train de se préparer. Elle répétait la grande valse. Et puis, plus rien. » {prenom} s'approcha des portes avec sa loupe.",
        "scene": "Near the great golden doors of the ballroom: {prenom}, very serious, examines the floor with a big magnifying glass, {doudou} tucked under one arm; La Reine de la Nuit watches.",
        "presents": [
          "La Reine de la Nuit"
        ]
      },
      {
        "texte": "Par terre, sur le marbre, {il} découvrit une petite traînée de poussière dorée. Elle filait le long du mur, comme un chemin de sucre glace. « Premier indice », murmura {prenom}. {doudou}, dans ses bras, semblait d'accord. {Il} suivit la traînée à travers la salle de bal.",
        "scene": "On the white marble floor: a thin trail of golden glitter dust runs along the wall like a path of icing sugar; {prenom}, holding {doudou}, crouches to look at it through the magnifying glass.",
        "presents": []
      },
      {
        "texte": "La traînée passait devant la Grande Ourse, une énorme étoile grognon assise dans un fauteuil. « Vous avez vu passer Lumi ? » La Grande Ourse bâilla. « La petite ? Elle est passée en courant. Je lui ai dit qu'elle était trop petite pour la grande valse. C'est vrai, non ? »",
        "scene": "Along the golden trail: La Grande Ourse yawns in a velvet armchair; {prenom}, holding {doudou}, asks her a question politely.",
        "presents": [
          "La Grande Ourse"
        ]
      },
      {
        "texte": "{prenom} fronça les sourcils. Ce n'était pas très gentil. {Il} nota tout dans sa tête et continua. La traînée montait un escalier en colimaçon. En haut, une étoile filante faisait des allers-retours si vite qu'on voyait seulement une ligne de lumière.",
        "scene": "At the foot of a spiral staircase of blue glass: {prenom}, holding {doudou}, frowns and follows the golden trail up the steps; at the top, L'étoile filante zooms back and forth as a streak of light.",
        "presents": [
          "L'étoile filante"
        ]
      },
      {
        "texte": "« Lumi ? dit l'étoile filante sans s'arrêter. Oui, elle est montée par ici. Je lui ai dit de se dépêcher et de briller plus fort, comme moi. Elle a essayé. Elle s'est presque éteinte. Pauvre petite. Bon, j'ai à faire ! » Et elle repartit, zzzzzoum.",
        "scene": "On the staircase landing: L'étoile filante rushes past without stopping, leaving sparkles; {prenom}, holding {doudou}, has the hair blown back by the wind of its passing.",
        "presents": [
          "L'étoile filante"
        ]
      },
      {
        "texte": "En haut de l'escalier, la traînée s'arrêtait net devant une grande boîte à musique dorée, fermée à clé. {prenom} colla son oreille contre le couvercle. Rien. {Il} retint son souffle, serra {doudou} bien fort et écouta encore. Et là, tout doucement, {il} entendit un petit sanglot.",
        "scene": "At the top of the staircase: {prenom} presses an ear against the lid of a big closed golden music box, eyes closed, holding the breath, {doudou} held tight in the other arm; the golden trail stops at the box.",
        "presents": []
      },
      {
        "texte": "« Lumi ? C'est toi ? » Silence. Puis une toute petite voix : « Allez-vous-en. Je suis trop petite. Je ne sais pas valser. Je ne brille pas assez. Tout le monde me l'a dit ce soir. » {prenom} s'assit devant la boîte. {Il} comprenait. {Lui|Elle} aussi, ce soir, {il} s'était {senti trop petit|sentie trop petite}.",
        "scene": "{prenom} sits on the floor in front of the closed golden music box, holding {doudou}, speaking gently to it; a faint light leaks from the crack under the lid.",
        "presents": []
      },
      {
        "texte": "« Tu sais, dit {prenom}, moi non plus je ne sais pas valser. Chez moi, avec {parent}, on fait une autre danse. La danse {de_doudou}. On tape deux fois des pieds, on secoue les bras et on tourne sur soi en riant. C'est bête. C'est génial. »",
        "scene": "At the top of the staircase: {prenom}, kneeling by the closed golden music box with {doudou} in the arms, smiles warmly and lifts one foot as if to show a dance step.",
        "presents": []
      },
      {
        "texte": "Il y eut un tout petit silence. Puis un petit rire, derrière le couvercle. « Montre-moi. » Alors {prenom} se leva, tapa deux fois des pieds, secoua les bras en tenant {doudou} et tourna sur {lui-même|elle-même}, en haut du grand escalier, sous les lustres.",
        "scene": "At the top of the grand staircase under crystal chandeliers: {prenom} dances joyfully in front of the closed golden music box, stamping the feet and shaking the arms in the air while holding {doudou}, spinning around.",
        "presents": []
      },
      {
        "texte": "Clic. Le couvercle de la boîte à musique s'ouvrit. Lumi en sortit, toute petite, toute tremblante. Elle tapa deux fois des pointes, secoua ses rayons comme des bras et tourna. À chaque tour, sa lumière devenait plus claire. Pas plus grosse : plus claire, plus franche, plus à elle.",
        "scene": "The lid of the golden music box is open: Lumi steps out and spins, shaking her rays like arms, shining brighter and clearer; {prenom}, holding {doudou}, dances with her.",
        "presents": [
          "Lumi"
        ]
      },
      {
        "texte": "En bas, dans la salle de bal, les étoiles levèrent la tête. Une drôle de lumière descendait l'escalier en dansant, en tapant des pieds et en riant. La Grande Ourse ouvrit la bouche. L'étoile filante s'arrêta net, pour une fois. Personne n'avait jamais vu une lumière pareille.",
        "scene": "View from the ballroom: the star-people look up in wonder at a bright clear little light dancing down the grand staircase; La Grande Ourse's mouth hangs open; L'étoile filante has stopped dead.",
        "presents": [
          "La Grande Ourse",
          "L'étoile filante"
        ]
      },
      {
        "texte": "La Reine de la Nuit sourit. Elle laissa tomber sa grande cape, tapa deux fois du pied et secoua les bras. Alors toutes les étoiles l'imitèrent, même la Grande Ourse, même l'étoile filante. Tap, tap, on secoue, on tourne ! La musique repartit, et le grand bal commença enfin.",
        "scene": "In the ballroom: La Reine de la Nuit, her cape dropped behind her, stamps a foot and shakes her arms with a big smile; around her, star-people join the dance; music swirls in golden ribbons.",
        "presents": [
          "La Reine de la Nuit"
        ]
      },
      {
        "texte": "Ce fut le bal le plus joyeux que le palais ait jamais connu. {prenom} dansa avec Lumi, avec la Reine, et même avec la Grande Ourse, qui lui marcha sur les pieds. {Il} ne se sentait plus {petit|petite} du tout. {Il} se sentait exactement à sa place.",
        "scene": "The most joyful ball: {prenom}, holding {doudou}, dances with tiny Lumi in the ballroom; golden light everywhere.",
        "presents": [
          "Lumi"
        ]
      },
      {
        "texte": "Quand l'horloge sonna cinq heures, la Reine s'approcha. Elle détacha de sa cape une minuscule étoile brodée d'or et l'accrocha à {doudou}. « Pour toi, {prenom}, qui as retrouvé Lumi. Le ciel est complet, grâce à toi. » Le carrosse de verre attendait devant les grandes portes.",
        "scene": "Near the great doors: La Reine de la Nuit fastens a tiny embroidered golden star onto {doudou}, held in {prenom}'s arms; the glass carriage waits outside.",
        "presents": [
          "La Reine de la Nuit"
        ]
      },
      {
        "texte": "Le carrosse redescendit au-dessus des nuages, des clochers et des toits. Le ciel commençait à pâlir. Une à une, les étoiles s'éteignaient doucement pour aller dormir, comme on éteint les lumières d'une maison. {prenom}, {assis|assise} à sa fenêtre, les regardait partir.",
        "scene": "Dawn in the bedroom: {prenom} sits on the window seat behind the closed window, holding {doudou}, watching the stars go out one by one over the rooftops while the glass carriage flies away into the pale sky.",
        "presents": []
      },
      {
        "texte": "Il n'en restait plus qu'une, toute petite, juste au-dessus du toit. Elle était plus claire que toutes les autres. Au moment de s'éteindre, elle clignota deux fois, comme quelqu'un qui tape deux fois des pieds. {prenom} sourit, et serra {doudou}, avec sa petite étoile d'or.",
        "scene": "Dawn over the rooftops: one last tiny bright star twinkles just above the roof; behind the closed bedroom window, {prenom} smiles up at it, hugging {doudou}, who wears a tiny golden star.",
        "presents": []
      }
    ],
    "passages": {}
  }
];
