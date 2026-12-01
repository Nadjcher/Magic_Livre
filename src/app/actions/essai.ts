"use server";

/** Atelier : lancer l'essai de livre (payant, ~0,50 $). */
import { waitUntil } from "@vercel/functions";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { estAdmin } from "@/lib/rateLimit";
import { dessinerEssai, essaiEnCours } from "@/lib/essaiLivre";

export async function lancerEssaiAction(): Promise<void> {
  const user = await getCurrentUser();
  if (!user || !estAdmin(user.email)) return;
  if (!(await essaiEnCours())) waitUntil(dessinerEssai().catch((e) => console.error("[essai]", String(e).slice(0, 200))));
  revalidatePath("/admin/essai");
  redirect("/admin/essai?lance=1");
}
