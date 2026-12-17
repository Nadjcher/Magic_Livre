/**
 * Limitation du nombre de créations de livres par utilisateur et par jour,
 * afin de contrôler les coûts d'appel à l'IA.
 *
 * S'appuie sur la base de données (nombre de livres créés dans les dernières
 * 24 heures), ce qui reste robuste même en environnement sans serveur
 * (serverless) où la mémoire n'est pas partagée entre instances.
 */

import "server-only";
import { prisma } from "./prisma";
import { env } from "./env";

export interface RateLimitResult {
  allowed: boolean;
  /** Nombre de livres déjà créés dans la fenêtre de 24 h. */
  used: number;
  /** Limite quotidienne configurée. */
  limit: number;
  /** Message en français si la limite est atteinte. */
  message: string;
}

const AVANT_CONTROLE = new Date("2026-12-17T00:00:00Z");

/**
 * Comptes administrateurs (variable ADMIN_EMAILS, séparés par des virgules) : sans limite.
 * L'adresse doit être CONFIRMÉE : sinon, n'importe qui créant un compte avec une adresse de la liste
 * (jamais encore utilisée) deviendrait administrateur.
 */
export function estAdmin(
  user: { email?: string | null; emailVerified?: Date | null; createdAt?: Date; passwordHash?: string | null } | null | undefined,
): boolean {
  // Les comptes à mot de passe créés avant ce contrôle (le vôtre) restent administrateurs sans confirmation.
  const ancien = Boolean(user?.passwordHash && user.createdAt && user.createdAt < AVANT_CONTROLE);
  if (!user?.email || !(user.emailVerified || ancien)) return false;
  const liste = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return liste.includes(user.email.toLowerCase());
}

export async function checkDailyBookLimit(
  userId: string,
  user?: Parameters<typeof estAdmin>[0],
): Promise<RateLimitResult> {
  const limit = env.maxBooksPerDay();
  if (estAdmin(user)) return { allowed: true, used: 0, limit, message: "" };
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  // On ne compte que les livres réellement produits (ou en cours) et non
  // supprimés : un échec de génération ou un livre supprimé ne doit pas
  // consommer le quota quotidien de l'utilisateur.
  const used = await prisma.book.count({
    where: {
      userId,
      createdAt: { gte: since },
      deletedAt: null,
      status: { not: "failed" },
    },
  });

  if (used >= limit) {
    // Heure à laquelle une place se libère (24 h après le plus ancien livre compté).
    const plusAncien = await prisma.book.findFirst({
      where: { userId, createdAt: { gte: since }, deletedAt: null, status: { not: "failed" } },
      orderBy: { createdAt: "asc" },
      select: { createdAt: true },
    });
    const libre = plusAncien
      ? new Date(plusAncien.createdAt.getTime() + 24 * 60 * 60 * 1000).toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Paris",
        })
      : null;
    return {
      allowed: false,
      used,
      limit,
      message:
        `Vous avez atteint la limite de ${limit} livres par jour` +
        (libre ? ` (une place se libère à ${libre}).` : ".") +
        " Astuce : supprimer un livre de test dans votre bibliothèque libère aussitôt une place.",
    };
  }

  return { allowed: true, used, limit, message: "" };
}
