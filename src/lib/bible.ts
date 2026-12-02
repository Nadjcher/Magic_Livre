/**
 * La bible féerique et la grille de relecture d'Encore une histoire
 * (document « Bible féerique et grille de relecture », 11 nov. 2026).
 * La bible est donnée telle quelle à l'IA autrice ET à l'IA relectrice ;
 * la grille seulement à la relectrice.
 */

export const BIBLE = `LA BIBLE FÉERIQUE D'ENCORE UNE HISTOIRE
Le féerique d'Encore une histoire, c'est le merveilleux qui entre dans le quotidien de l'enfant, jamais un monde lointain où on l'emmène.

Les six règles de ton :
1. Le merveilleux part d'un objet réel de l'enfant : son doudou, sa lampe de chevet, une chaussette perdue.
2. La magie est petite et précise : une lueur sous la porte, pas une explosion de couleurs.
3. On montre, on n'explique pas : aucune phrase du type « il comprit que ».
4. Le texte est écrit pour la voix : phrases courtes, rythme régulier, une ritournelle qui revient trois fois.
5. La peur reste à hauteur d'enfant et se résout toujours avant la dernière page.
6. L'enfant agit : c'est lui qui trouve la solution, ni un adulte ni la magie à sa place.

Le lexique (une palette, pas une liste à réciter) : PIOCHE 3 ou 4 mots au plus par histoire, différents d'une histoire à l'autre.
- Lumière : lueur, éclat, braise, reflet, luciole, clair de lune.
- Sons : murmure, froufrou, tintement, bruissement, clapotis, chuchoter.
- Nature : clairière, mousse, rosée, brume, écorce, sentier.
- Matières : velours, plume, fil d'or, coquille, ruban.
- Mouvements : se faufiler, virevolter, glisser, frémir, avancer sur la pointe des pieds.
Mots à limiter à UNE fois par histoire : magique, incroyable, extraordinaire, merveilleux, soudain.
Comparaisons usées, à ne plus utiliser : « comme une braise », « grand comme une armoire », « sur la pointe des pieds », « le cœur battant », « doux comme du miel ». Invente des comparaisons neuves, tirées du monde de l'enfant (le goûter, l'école, la baignoire), et jamais deux fois la même dans une histoire.

Les motifs qui signent la marque :
- La petite lumière qui guide, présente dans chaque histoire sous une forme différente.
- Le compagnon au défaut attachant : trop bavard, peureux, distrait.
- L'objet de l'enfant qui devient la clé du problème.
- Le chiffre trois : trois essais, trois rencontres, trois fois la ritournelle.
- La fin dans le lit (ou le retour au calme quand l'histoire se passe le jour) : retour à la chambre, calme, dernière phrase douce.

Les clichés interdits :
- L'ouverture « Il était une fois » et la fin « ils vécurent heureux ».
- La morale écrite en dernière phrase.
- « Tout cela n'était qu'un rêve ».
- L'adulte ou la fée qui règle le problème à la place de l'enfant.
- Plus de deux adjectifs pour un même nom.
- Licornes, arcs-en-ciel et paillettes par défaut : seulement si l'enfant les aime (ou si le thème les demande).
- Le méchant puni ou humilié : on préfère un malentendu ou une peur apprivoisée.
- Les rôles stéréotypés fille ou garçon.`;

/** Règles de longueur par âge (bible). */
export function reglesAge(age: number): string {
  // Livres de 20 à 22 pages : la longueur se règle PAR PAGE (le total suit le nombre de pages).
  if (age <= 3) return "1 à 3 ans : une phrase de 4 à 8 mots par page (soit 100 à 200 mots pour toute l'histoire) ; rimes, répétitions, onomatopées ; aucun danger.";
  if (age <= 7) return "4 à 7 ans : 40 à 60 mots par page, jamais plus de 60 (soit 800 à 1 300 mots pour toute l'histoire), phrases de 8 à 12 mots ; ritournelle, dialogues, une petite peur résolue.";
  return "8 à 12 ans : 80 à 140 mots par page, jamais plus de 140 (soit 1 600 à 3 000 mots pour TOUTE l'histoire), longueurs de phrases variées ; humour, vrai enjeu, fin de chapitre ouverte.";
}

/** Le plan d'histoire en neuf cases (rempli par l'autrice avant d'écrire). */
export const PLAN = `LE FOND (à décider AVANT tout le reste) : l'histoire a un MESSAGE (une valeur que l'enfant comprend : le courage, le partage, la confiance en soi, la patience, l'amitié…) et une ÉMOTION qui change (le héros commence inquiet, jaloux, timide… et finit fier, apaisé, confiant). Le message se voit dans les actes du héros, jamais dans une morale écrite ; à la dernière page, le parent comme l'enfant sentent ce qui a changé.

LE PLAN D'HISTOIRE (neuf cases, à remplir AVANT d'écrire une seule phrase ; le livre fait au moins 20 pages : chaque case s'étend sur 2 ou 3 pages, avec des moments à vivre, pas des résumés) :
1. Le moment ordinaire : le lieu, le moment (souvent le soir), l'objet de l'enfant.
2. Le petit problème : une gêne concrète, à hauteur d'enfant.
3. L'appel : la petite lumière qui guide apparaît.
4. La rencontre : le compagnon et son défaut attachant.
5. Premier essai : il échoue, la ritournelle revient.
6. Deuxième essai : il réussit presque, la ritournelle revient.
7. Troisième essai : l'idée vient de l'enfant et utilise son objet.
8. La résolution : ce qui a changé, montré par un geste.
9. Le retour au lit (ou au calme) : la dernière phrase douce, et l'accroche de l'épisode suivant.
Quatre champs accompagnent le plan : le message (la valeur, en quelques mots), la ritournelle (une phrase de moins de dix mots, reprise MOT POUR MOT trois fois dans le texte), l'émotion de départ et l'émotion d'arrivée.`;

/** La grille de relecture (donnée à l'IA relectrice). */
/** Les mots et les images à ne jamais mettre dans un livre d'enfant (écriture ET relecture). */
export const MOTS_SURS = `MOTS ET IMAGES INTERDITS (un enfant imite ce qu'il lit, et un parent lit à voix haute) : rien qui reste coincé dans la gorge, qu'on avale de travers ou qui étouffe (bonbon, noyau, bille, petite pièce, sac sur la tête) ; personne qui se noie, tombe dans l'eau ou « ne sait pas nager » ; aucune chute de haut, aucun geste dangereux qu'un enfant pourrait refaire (grimper seul tout en haut, se pencher par la fenêtre, traverser la rue seul, toucher le feu, une prise, un médicament) ; l'enfant n'est jamais seul face à un danger, ni dehors la nuit sans un adulte ; il ne part jamais avec un inconnu et aucun adulte inconnu ne lui donne rendez-vous en secret ; pas d'orage avec éclairs pendant qu'on joue dehors ; aucune maladie, blessure ou mort racontée pour faire rire. En cas de doute, on choisit une autre image, tout aussi drôle mais sans danger.`;

export const GRILLE = `LA GRILLE DE RELECTURE
Chaque critère est noté de 1 à 5, avec une justification d'une phrase qui cite le passage concerné.
1. voix_haute — Le texte se lit-il sans buter, avec un rythme régulier ? Échec : phrases de plus de 15 mots (sauf 8-12 ans), incises, répétitions involontaires.
2. ritournelle — Revient-elle trois fois, mot pour mot, facile à retenir ? Échec : absente, ou reformulée à chaque fois.
3. structure — Y a-t-il trois essais, dont un vrai échec ? Échec : le problème se règle au premier essai.
4. enfant_agit — La solution vient-elle de l'enfant ? Échec : un adulte ou la magie résout tout.
5. personnalisation — Le prénom, l'objet et les détails servent-ils l'intrigue ? Échec : ils sont seulement cités, on pourrait les retirer.
6. feerique — La magie est-elle petite, précise, dans le lexique de la bible ? Échec : adjectifs vagues, mots limités répétés.
7. age — Longueur, phrases et vocabulaire respectent-ils la tranche d'âge ? Échec : trop long, mots abstraits, enjeu inadapté.
8. fin — Est-elle douce, sans morale, avec l'accroche pour une série ? Échec : morale écrite, fin brusque, pas de retour au calme.
9. fond — L'histoire a-t-elle un message clair (une valeur) et un vrai changement d'émotion du héros, montrés par ses actes au fil des pages ? Échec : une suite d'aventures sans enjeu ni changement, des pages qui résument au lieu de faire vivre, ou une morale écrite.
Pour les 1 à 3 ans et les comptines, DEUX critères de plus :
10. rimes — Les rimes sont-elles justes et le rythme régulier ? Échec : rimes approximatives (« chuchote-t-il / fragile »), vers boiteux.
11. chute_comprise — Un enfant de cet âge comprend-il la chute sans explication ? Échec : il faut l'expliquer à l'enfant pour qu'il comprenne pourquoi le problème disparaît.
Sévérité : 5 = rien à redire ; 4 = un défaut mineur ; 3 = un défaut net ; 2 ou 1 = raté. Utilise toute l'échelle : ne mets pas 5 par habitude.
Chaque note DOIT être justifiée par une phrase qui cite le passage concerné ; une note sans justification est invalide. Une note inférieure à 5 entraîne au moins une correction.

Motifs éliminatoires (un seul suffit à imposer la réécriture, quelle que soit la note) :
- Une peur non résolue, de la violence ou une moquerie.
- Un mot ou une image de la liste « MOTS ET IMAGES INTERDITS » (étouffement, noyade, chute, geste dangereux à imiter, enfant seul face au danger, inconnu).
- Une erreur sur le prénom, le genre ou l'objet de l'enfant.
- Une contradiction avec un épisode précédent de sa série.
- Un passage repris presque mot pour mot d'un extrait de style fourni à l'autrice.
- Un cliché de la liste interdite de la bible.

Une histoire est ACCEPTÉE à 80 % du total possible ou plus (32 sur 40, ou 40 sur 50 avec les deux critères des petits), sans aucun critère sous 3 et sans motif éliminatoire.`;

/** Seuil d'acceptation : 80 % du total possible (32/40, ou 40/50 avec rimes et chute). */
export const SEUIL_ACCEPTATION = 0.8;

/** Les deux critères en plus pour les 1 à 3 ans et les comptines. */
export function criteresPetits(age: number, format?: string): boolean {
  return age <= 3 || format === "comptine" || format === "imagier";
}
