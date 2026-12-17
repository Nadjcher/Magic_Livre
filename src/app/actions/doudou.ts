"use server";

/** Avis d'un parent sur l'idée « le doudou héros » (page /doudou). */

import { headers } from "next/headers";
import { checkLoginRate } from "@/lib/rateLimitAuth";
import { enregistrerAvis, REPONSES, type Reponse } from "@/lib/avisDoudou";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function donnerAvisDoudou(formData: FormData): Promise<{ ok: boolean; message: string }> {
  const reponse = String(formData.get("reponse") ?? "");
  if (!(REPONSES as readonly string[]).includes(reponse)) return { ok: false, message: "Choisissez une réponse : oui, peut-être ou non." };
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email && (!EMAIL_RE.test(email) || email.length > 200)) return { ok: false, message: "Adresse email invalide (vous pouvez aussi la laisser vide)." };
  const ip = ((await headers()).get("x-forwarded-for") ?? "").split(",")[0]?.trim() || "inconnue";
  const { allowed } = await checkLoginRate(`doudou:${ip}`, `doudou:${ip}`);
  if (!allowed) return { ok: false, message: "Trop d'envois. Réessayez dans quelques minutes." };
  const texte = (cle: string, max: number) => String(formData.get(cle) ?? "").trim().slice(0, max) || null;
  await enregistrerAvis({ reponse: reponse as Reponse, moment: texte("moment", 60), email: email || null, commentaire: texte("commentaire", 1000) });
  return { ok: true, message: "Merci beaucoup ! Votre réponse nous aide à décider." };
}
