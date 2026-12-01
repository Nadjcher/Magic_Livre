/**
 * Les univers (décision du 1er déc. 2026) : chaque univers a son style de dessin et ses histoires toutes prêtes,
 * écrites une fois et validées par l'atelier, avec leurs planches dessinées une fois et choisies à l'œil.
 * Le parent choisit un univers, puis une histoire : seul son enfant (et son doudou) est ajouté aux planches.
 * Pas encore proposés aux parents : les histoires de chaque univers restent à écrire et à valider.
 */
import type { IllustrationStyle } from "./style_config";

export interface Univers {
  id: "manga" | "feerique" | "luxe" | "aventure";
  nom: string;
  style: IllustrationStyle;
  promesse: string;
}

export const UNIVERS: Univers[] = [
  { id: "feerique", nom: "Féerique", style: "feerique", promesse: "Le merveilleux entre dans sa chambre : lueurs, créatures douces et petite magie." },
  { id: "aventure", nom: "Aventure", style: "aventure", promesse: "Cartes, explorations et grands espaces : votre enfant part à la découverte du monde." },
  { id: "manga", nom: "Manga", style: "manga", promesse: "L'énergie d'un dessin animé japonais : défis, amitié et courage." },
  { id: "luxe", nom: "Luxe", style: "luxe", promesse: "Un album d'art : peinture fine et reflets dorés, à offrir et à garder." },
];

export const universParId = (id: string | undefined) => UNIVERS.find((u) => u.id === id);
