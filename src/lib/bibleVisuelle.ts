/**
 * La bible visuelle d'Encore une histoire, COMMUNE à tous les styles (décor plein
 * cadre, une lumière principale, héros fidèle à son portrait, doudou
 * reconnaissable, petits personnages à l'échelle, interdits),
 * plus une fiche courte par style (technique, palette, interdits du style).
 * Donnée au générateur d'images (en anglais) et à la relectrice d'images.
 */

/** Le style de la maison (peint). */
export const STYLE_MAISON = "maison";
/** Le style 3D (celui de la page d'accueil et du catalogue). */
export const STYLE_3D = "anim3d";

/**
 * Tous les styles suivent la bible visuelle : pages carrées, consigne type,
 * relectrice à grille (depuis le 12 novembre ; les livres plus anciens sont en paysage).
 */
export function estCarre(style: string | undefined): boolean {
  return Boolean(style);
}

/**
 * La fiche d'un style : la seule chose qui change d'un style à l'autre
 * (technique, palette, ce qui est interdit dans ce style). Tout le reste de la
 * bible est commun.
 */
export interface FicheStyle {
  technique: string;
  palette: string;
  interdits: string;
  /** Les yeux tels que ce style les dessine (sinon : taille naturelle). */
  yeux?: string;
}

export const FICHES_STYLE: Record<string, FicheStyle> = {
  maison: {
    technique: "a children's picture-book page hand-painted in watercolor and gouache, soft textures, visible paper grain, shapes modelled by color and light",
    palette: "moss green, warm brown, warm golden light, the light of the scene's time of day (bright daylight, golden evening or moonlit blue at night); white reserved for what the child draws",
    interdits: "ink outlines, 3D, anime, photographic rendering, flat cartoon shading",
  },
  anim3d: {
    technique: "a single frame from a premium modern 3D animated family film: volumetric characters AND sets, soft plush and polished materials, subsurface skin shading, soft key light with gentle rim light",
    palette: "warm wood and moss tones, the light of the scene's time of day (bright daylight, golden evening or moonlit blue at night), one accent color tied to the child",
    interdits: "any 2D drawn, sketched or pencil background, mixed media, photo-realism",
    yeux: "expressive eyes in proportion (never huge exaggerated eyes)",
  },
  feerique: {
    technique: "a dreamy fairy-tale storybook illustration, painterly soft edges, delicate linework, floating stardust",
    palette: "soft cool pastels: lavender, periwinkle, rose pink, mint and moonlit silver",
    interdits: "yellow, orange or golden-hour light, harsh black outlines, 3D",
  },
  aventure: {
    technique: "a luminous adventure picture-book illustration in lush gouache, friendly rounded characters, open landscapes",
    palette: "clear daylight: emerald, teal, sky blue, periwinkle, coral",
    interdits: "golden-hour or amber cast, gloomy darkness, 3D",
  },
  manga: {
    technique: "a frame of a Japanese anime TV series for children: thin clean lineart, two-tone cel shading with crisp shadow shapes, anime faces (small nose, simple mouth), spiky glossy hair clumps with highlights, painted anime background; tiny characters stay truly tiny",
    palette: "bright clean anime colors over a soft painted background",
    interdits: "western cartoon or storybook look, 3D, watercolor or painterly characters",
    yeux: "large glossy anime eyes with big highlights",
  },
  bd: {
    technique: "French bande dessinée style for kids (one single full-bleed image, not a comic page): bold black ink outlines, clean cel coloring, light halftone dots, dynamic but gentle; tiny characters stay truly tiny",
    palette: "vivid saturated primary colors",
    interdits: "panel borders, white frame or margin, speech bubbles, onomatopoeia or any lettering, superhero logos, 3D",
  },
  aquarelle: {
    technique: "delicate watercolor: soft wet-on-wet washes with gentle blooms, loose expressive brushwork, cold-press paper grain; tiny characters stay truly tiny (toy-figurine size)",
    palette: "tender pastels: lilac, blush, sky blue, sage",
    interdits: "harsh outlines, 3D, flat digital colors, small characters drawn as big as the hero",
  },
  papier: {
    technique: "layered cut-paper collage: flat matte paper shapes with soft drop shadows between layers, torn edges, tactile handcrafted feel; tiny characters are cut truly tiny (toy-figurine size)",
    palette: "violet, teal, rose and cream-white",
    interdits: "painterly gradients, 3D renders, photographs, small characters as big as the hero",
  },
  pastel: {
    technique: "soft pastel and colored pencil: velvety chalky texture, gentle grainy strokes, rounded cuddly characters; tiny characters stay truly tiny (toy-figurine size)",
    palette: "cool pastels: mauve, periwinkle, mint, dusty pink",
    interdits: "yellow or orange light, hard outlines, 3D, small characters drawn as big as the hero",
  },
  realiste: {
    technique: "a semi-realistic digital painting for a children's book: natural proportions, detailed faces and textures, painterly brushwork",
    palette: "natural, gentle cinematic colors",
    interdits: "photographs, uncanny faces, anything scary",
  },
  crayon: {
    technique: "hand-drawn colored pencil on textured paper: visible strokes and hatching, light sketchbook charm, slightly naive drawing",
    palette: "light airy colors, paper showing through only inside the drawing",
    interdits: "3D, digital gradients, black ink outlines",
  },
  classique: {
    technique: "a vintage mid-century storybook illustration in gouache and ink, elegant simple shapes, subtle print grain, the scene running to all four edges of the image",
    palette: "a limited harmonious vintage palette",
    interdits: "3D, glossy digital rendering, neon colors, ANY frame, border, margin or rounded corners around the picture",
  },
  pixel: {
    technique: "PIXEL ART like a 16-bit retro console game: big simple shapes, flat color areas, strong contrast, cute chunky sprites with large readable faces (the image is pixelated afterwards, so keep details big and simple)",
    palette: "a limited flat retro palette with strong contrast",
    interdits: "fine details, thin lines, smooth gradients, painterly brushwork, realistic rendering",
    yeux: "simple readable pixel eyes",
  },
  luxe: {
    technique: "a luxurious fine-art picture book painting: richly detailed hand-painted gouache and oil, velvety textures, delicate gold-leaf highlights on light and ornaments, the scene running to all four edges of the image",
    palette: "deep jewel tones (sapphire, emerald, ruby, ivory) warmed by touches of gold",
    interdits: "3D render, flat cartoon colors, thick outlines, photographic rendering, ANY frame, border or ornamental margin around the picture",
  },
};

/** Bloc STYLE de la consigne type pour un style : sa fiche, puis les règles communes de cadrage et de lumière. */
export function consigneStylePour(style: string | undefined): string {
  const f = FICHES_STYLE[style ?? ""] ?? FICHES_STYLE.anim3d!;
  return (
    `STYLE (fixed): ${f.technique}. Palette: ${f.palette}. Never in this style: ${f.interdits}. ` +
    "ONE consistent rendering for the whole image (characters and scenery in the same technique). " +
    "Full-bleed scenery to every edge, square format, no empty area. " +
    "LIGHT: the light of the scene, lighting the child's face first. Bright and readable: faces and hair clearly lit, " +
    "night scenes in luminous moonlit blue (never black), no large dark areas, so the page prints well."
  );
}

/** Bloc HÉROS : traits du portrait validé, répétés à chaque page. */
export function consigneHeros(nom: string | undefined, traits: string | undefined, style?: string): string {
  const yeux = FICHES_STYLE[style ?? ""]?.yeux ?? "natural-sized almond-shaped eyes (never big round cartoon eyes)";
  return (
    `HERO${nom ? ` (${nom})` : ""}: when a real photo of the child is given, the face comes from it (the same real child, drawn in this style, never photographic); ` +
    "the outfit and the drawing style come from the approved portrait and the character sheet. " +
    (traits ? `Exact traits: ${traits}. The hair keeps EXACTLY this color and cut on every page, whatever the light (never darker at night). ` : "") +
    `${yeux}; the expression the scene asks for, otherwise a calm slight closed-mouth smile; ` +
    "proportions of a child of that age (the head is a quarter to a fifth of the body)."
  );
}

/**
 * Règles de personnages valables pour TOUTES les histoires, envoyées seulement
 * pour ce qui est sur l'image : nommer au dessinateur un doudou ou un parent
 * absent l'invite à le dessiner. Ce qui est propre à une histoire (Poucet, le
 * géant, le crayon blanc…) est dans sa fiche (`reglesImage`), jamais ici.
 */
export function personnagesFixes(o: { scene: string; fiche?: string; autres: string[] }): string {
  const scene = o.scene;
  const tout = `${scene} ${o.autres.join(" ")}`;
  // « No plush toy in this picture » parle aussi de peluche : ce n'est pas une raison de donner les règles du doudou.
  // Sur une fiche (le doudou dessiné seul), pas de règle « tenu par l'enfant » : le nounours se mettait à tenir un nounours.
  const doudou = !/^Character model sheet/.test(scene) && /\b(plush|cuddly|teddy|doudou)\b/i.test(scene.replace(/\bno (plush|cuddly) toy[^.;]*/gi, ""));
  const famille = /\b(parent|mother|father|mum|mom|dad|papa|maman|mamie|papi|grand(ma|pa|mother|father|parent)|sister|brother|aunt|uncle)\b/i.test(tout);
  const petits = o.autres.length > 0 && /\btiny\b|figurine|teacup|egg cup/i.test(o.fiche ?? "");
  const regles: string[] = [];
  if (o.autres.length) {
    regles.push(
      "a secondary character never looks like the hero; NEVER MIX TWO CHARACTERS: each one keeps its own head, face and body from its reference sheet; " +
        "a human character never has animal ears or an animal head; a character WITH a reference sheet (mother, father, sister, grandparent…) is drawn fully, face visible, exactly like the sheet. " +
        "SIZES are fixed for the whole book: on every page each character keeps exactly the height given in its description, compared with the hero (never bigger on one page and smaller on another).",
    );
  }
  if (doudou) {
    regles.push(
      "The child's cuddly toy: exactly the plush of the character sheet (species, colour and shape clearly readable), soft and cute, no seams or patches, " +
        "held by the child or placed next to them; always the SAME size on every page (about a third of the child's height); a toy, never alive, never wearing clothes, never standing like a person; ONE single cuddly toy in the picture.",
    );
  }
  if (petits) regles.push("Characters described as tiny in the character sheet keep that tiny size: never as big as the hero, never on full-size chairs.");
  if (famille) {
    regles.push(
      "The parent: an adult, clearly bigger than the child and never dressed like the child; a parent WITHOUT a reference sheet is only a hand or seen from behind " +
        "(back of the head and shoulders), never the face, not even in profile.",
    );
  }
  return regles.length ? `CHARACTERS: ${regles.join(" ")}` : "";
}

/** Interdits : seulement l'essentiel (nommer une chose au dessinateur la suggère). */
export const INTERDITS_IMAGE =
  "FORBIDDEN: no text at all, no letters or numbers anywhere in the picture (the title is added by the website); hands with more or fewer than five fingers; " +
  "anything frightening.";

/** Zone de texte et couverture. */
export const ZONE_TEXTE =
  "QUIET AREA: keep about a quarter of the picture simple and quiet (open sky, soft shadow or plain ground), painted with the same texture and colors as the rest of the scene, so text can be read over it.";

export const CONSIGNE_COUVERTURE =
  "COVER: a medium shot, the hero in three-quarter view facing the viewer, the top third calm (sky or soft shadow) for the title, which the website adds. " +
  "NEVER write anything on the cover: no title, no name, no letters in the sky, the clouds or the stars.";

/**
 * La grille de la relectrice d'images, commune à tous les styles : une seule
 * question dépend du style (le rendu est-il bien celui de sa fiche ?).
 */
export function grillePour(style: string | undefined): string[] {
  const f = FICHES_STYLE[style ?? ""] ?? FICHES_STYLE.anim3d!;
  return [
    "HAIR: compare the hero's hair COLOR and cut with the reference image very carefully. If the color is noticeably different (e.g. honey-blond or reddish in the reference but dark brown or black on the page, or the reverse), answer no.",
    "FACE AND OUTFIT: the hero has the face, skin tone and distinctive features of the reference, and wears the outfit of the character sheet.",
    `The rendering is exactly this style, consistently over the whole image (characters and scenery alike): ${f.technique}. Nothing of: ${f.interdits}.`,
    "The picture is painted to every edge: if ANY part of the image is blank, white, unpainted or looks like an empty rectangle, answer no.",
    "There is a single MAIN light source, the one named in the scene, lighting the hero's face; small distant lights are fine as long as they do not light the characters.",
    "CUDDLY TOY: if the cuddly toy appears, it is the SAME species and color as its reference sheet (a teddy bear stays a teddy bear: if it looks like a dog, a cat, a fox or another animal, answer no), a plush toy, not alive.",
    "SCALE: characters described as tiny in their description are TINY, exactly the size given there (e.g. the top of their hat below the hero's knee when the hero stands, below the hero's chest when the hero crouches); if one is as big as the hero, reaches the hero's waist or shoulder, or sits on a full-size chair, answer no. Judge the character's OWN body height, not how high he stands: a mushroom or a stone under his feet raises him and is fine. The parent, if present, is clearly an ADULT, much bigger than the child and never dressed like the child; otherwise answer no.",
    "The characters named in the scene are all present (the hero included), and the objects that matter to the story are there (ignore small props that are hard to see), and they look as the scene describes them (e.g. if the scene asks for separate pebbles, a paved path or stepping stones is wrong).",
    "The image is free of everything forbidden: no letters or signs, no wrong hands, nothing frightening.",
    "The text area is calm and integrated into the scene (not a flat band or empty box).",
  ];
}
