import type { HistoireMaitresse } from "../histoiresMaitresses";

export const histoire: HistoireMaitresse = {
  id: "maitresse-ocean",
  themeId: "ocean",
  // Brouillon écrit le 18 déc. 2026, texte à valider. Fermée aux parents jusqu'à la validation du texte et des planches.
  ouverte: false,
  // Phrases courtes : dès 3 ans.
  ageMin: 3,
  ageMax: 7,
  titre: "{prenom} et la chanson de la mer",
  ritournelle: "« Dodo, petite vague, la lune est là. »",
  resume:
    "Ce soir, le coquillage de la table de nuit murmure : « Au secours ! » L'eau monte dans la chambre, douce comme un bain, et {prenom} peut respirer dessous ! Avec {doudou} et Pouf, le petit poisson qui se gonfle quand il a peur, {prenom} plonge jusqu'à un bébé baleine qui n'arrive pas à dormir.",
  faits:
    "Le coquillage de la table de nuit vient de la plage. Pouf est un petit poisson-ballon jaune qui se gonfle quand il a peur. {prenom} a endormi Bébé Baleine avec la chanson du soir de {parent} : « Dodo, petite vague, la lune est là. »",
  tenueHeros: "soft sea-green pyjamas with little white waves, bare feet",
  reglesImage:
    "THE SHELL: a big cream-and-pink spiral seashell on the bedside table, glowing softly when magic happens. " +
    "THE BUBBLE: underwater, the child wears a round clear air bubble around the head like a glass helmet, and the cuddly toy has its own small bubble; they float and swim calmly. " +
    "UNDER THE SEA: luminous clear blue water with moonbeams, a coral city of pink and violet coral shaped like little houses, small ordinary red crabs blowing bubbles, fish with dots. " +
    "NEVER a clownfish (orange with white stripes), never a blue-and-yellow tang fish, never a mermaid, never a crab playing music; no litter. " +
    "The whales are real humpback whales, gentle and calm. Night scenes in luminous moonlit blue, never dark or scary.",
  cast: [
    {
      nom: "Pouf",
      visuel:
        "PUFFERFISH: a small round lemon-yellow pufferfish the size of an orange, tiny fluttering fins, big kind black eyes; when he is scared he puffs up into a round ball with soft little spikes; never orange-and-white, never striped, never a plush toy.",
    },
    {
      nom: "Bébé Baleine",
      visuel:
        "WHALE CALF: a baby humpback whale as long as a bus, soft blue-grey back, pale grooved belly, long white flippers, gentle sleepy eyes; calm and sweet, never scary.",
    },
    {
      nom: "Maman Baleine",
      visuel:
        "WHALE: an enormous adult humpback whale with the same soft blue-grey back, pale grooved belly and long white flippers as her baby, calm and loving.",
    },
  ],
  couverture:
    "Book cover, medium shot: underwater in luminous clear blue water, {prenom} floats facing the viewer in a three-quarter front view, a round clear air bubble around the head like a glass helmet, holding {doudou} in both arms against the chest (the ONLY plush toy in the picture), smiling with wonder; beside {prenom}, Pouf, a small round lemon-yellow pufferfish; behind them, a gentle baby humpback whale and pink coral; soft moonbeams and a calm light-blue water area in the upper third for the title.",
  pages: [
    {
      texte:
        "Sur la table de nuit, il y avait un coquillage rapporté de la plage. {parent} chanta la chanson du soir : « Dodo, petite vague, la lune est là. » Puis {elle_parent} éteignit.",
      scene:
        "A cosy child's bedroom at night in warm lamplight: {prenom} lies in bed hugging {doudou}; {parent} (seen from behind, face not shown) sits on the edge of the bed, singing softly; on the bedside table, a big cream-and-pink spiral seashell.",
      presents: ["{parent}"],
    },
    {
      texte:
        "{prenom} colla le coquillage contre son oreille. Chhh… chhh… On entendait la mer. Puis une toute petite voix : « Au secours ! Viens vite ! »",
      scene:
        "The bedroom in soft moonlight: {prenom} sits up in bed holding the big spiral seashell against one ear, eyes wide with surprise; the shell glows faintly; {doudou} on the pillow beside {prenom}; no other characters.",
    },
    {
      texte:
        "Le coquillage se mit à briller. L'eau monta dans la chambre, douce et tiède comme un bain. Blop ! Une bulle se posa sur la tête {de_prenom}, comme un casque.",
      scene:
        "Magical moment: the bedroom is gently filled with clear luminous blue water, the glowing seashell on the bedside table; {prenom} floats above the bed holding {doudou}, a round clear air bubble settling around {prenom}'s head like a glass helmet; little sparkling bubbles everywhere; no other characters.",
    },
    {
      texte:
        "{prenom} respirait sous l'eau ! {doudou} aussi avait sa bulle. Un petit poisson jaune nagea vers eux. Pouf ! Il se gonfla comme un ballon. « Pardon, je fais ça quand j'ai peur. »",
      scene:
        "In the water-filled bedroom: Pouf, a small lemon-yellow pufferfish, has just puffed up into a round ball with soft little spikes, looking embarrassed; {prenom}, with the bubble helmet, giggles, holding {doudou}, who has its own small bubble.",
      presents: ["Pouf"],
    },
    {
      texte:
        "« Je m'appelle Pouf. Bébé Baleine pleure, et personne n'arrive à la consoler. Suis-moi ! » {prenom} prit {doudou} et nagea derrière lui. Flip, flop, flip, flop !",
      scene:
        "{prenom}, with the bubble helmet and holding {doudou}, swims out through the open bedroom window into the luminous blue sea, following Pouf, the small round lemon-yellow pufferfish; moonbeams through the water.",
      presents: ["Pouf"],
    },
    {
      texte:
        "Ils traversèrent la cité de corail. Les maisons étaient roses et violettes, les crabes faisaient des bulles. {prenom} ne toucha à rien : le corail, c'est fragile.",
      scene:
        "A magical coral city: pink and violet coral shaped like little round houses, small red crabs blowing bubbles, fish with dots; {prenom}, with the bubble helmet, swims carefully above it with {doudou} held close, hands kept away from the coral; Pouf, the small lemon-yellow pufferfish, leads the way.",
      presents: ["Pouf"],
    },
    {
      texte:
        "Tout au fond, il y avait un bébé baleine grand comme un autobus. Il pleurait de grosses bulles. Bouhouhou ! « Maman est partie loin. Je n'arrive pas à dormir… »",
      scene:
        "On the soft sandy sea floor in moonlit blue water: Bébé Baleine, a big baby humpback whale, cries big round bubbles; {prenom}, small beside the whale's huge gentle eye, holds {doudou} and looks at the baby whale with kindness.",
      presents: ["Bébé Baleine"],
    },
    {
      texte:
        "{prenom} réfléchit. Quand {il} n'arrive pas à dormir, {parent} chante. Alors {prenom} chanta tout doucement : « Dodo, petite vague, la lune est là. »",
      scene:
        "{prenom}, with the bubble helmet, floats next to the big gentle eye of Bébé Baleine, the baby humpback whale, one hand resting on the whale's cheek, singing softly; {doudou} in the other arm; moonbeams through the water; calm and tender.",
      presents: ["Bébé Baleine"],
    },
    {
      texte:
        "Bébé Baleine ferma un œil, puis l'autre. Pouf se dégonfla. Et de très loin, une grosse voix chanta : « Dodo, petite vague… » C'était Maman Baleine !",
      scene:
        "In the luminous blue sea: Bébé Baleine, the baby humpback whale, closes its eyes sleepily; from the deep blue distance, Maman Baleine, an enormous humpback whale, swims toward her baby; {prenom}, with the bubble helmet and holding {doudou}, watches with a happy smile.",
      presents: ["Bébé Baleine", "Maman Baleine"],
    },
    {
      texte:
        "Maman Baleine serra son bébé contre elle. Pour dire merci, elle souffla un grand jet de bulles. {prenom} et {doudou} remontèrent dedans, wiiiz, jusqu'à la maison.",
      scene:
        "Maman Baleine, an enormous humpback whale, cuddles her sleeping baby with a long flipper and blows a tall column of shining bubbles upward; {prenom}, with the bubble helmet and holding {doudou}, rises inside the bubbles toward the moonlit surface, laughing.",
      presents: ["Bébé Baleine", "Maman Baleine"],
    },
    {
      texte:
        "{prenom} était dans son lit, {doudou} contre sa joue. Le coquillage brillait encore un peu. Tout bas, {prenom} chanta : « Dodo, petite vague, la lune est là. »",
      scene:
        "The cosy bedroom, dry again, in soft moonlight: {prenom} falls asleep in bed with {doudou} against the cheek, humming; the big spiral seashell on the bedside table still glows faintly; a few tiny drops sparkle on the window; no other characters.",
    },
  ],
  passages: {},
};
