"use client";

/** La question posée aux parents sur la page /doudou. */

import { useState, useTransition } from "react";
import { donnerAvisDoudou } from "@/app/actions/doudou";

const CHOIX = [
  { valeur: "oui", label: "Oui, tout de suite" },
  { valeur: "peut-etre", label: "Peut-être" },
  { valeur: "non", label: "Non" },
];

const MOMENTS = ["Les mauvais rêves, la peur du noir", "La rentrée", "Un nouveau bébé", "Les colères", "Une nuit loin de la maison", "Juste pour le plaisir"];

export default function AvisDoudouForm() {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [pending, start] = useTransition();
  if (msg?.ok) return <p className="carte text-center text-lg font-semibold text-[#ffd98a]">{msg.t}</p>;
  return (
    <form
      className="carte space-y-5"
      action={(fd) => start(async () => setMsg(await donnerAvisDoudou(fd).then((r) => ({ ok: r.ok, t: r.message }))))}
    >
      <fieldset className="space-y-3">
        <legend className="font-serif text-2xl text-white">Vous l&apos;achèteriez pour votre enfant ?</legend>
        <div className="flex flex-wrap gap-3">
          {CHOIX.map((c) => (
            <label key={c.valeur} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/25 px-4 has-[:checked]:border-[#ffd98a] has-[:checked]:bg-[#ffd98a]/15">
              <input type="radio" name="reponse" value={c.valeur} required className="accent-[#ffd98a]" />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="space-y-2">
        <label htmlFor="doudou-moment" className="block font-semibold">Pour quel moment ? <span className="font-normal text-magique-texteClair">(facultatif)</span></label>
        <select id="doudou-moment" name="moment" className="champ w-full" defaultValue="">
          <option value="">—</option>
          {MOMENTS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="doudou-commentaire" className="block font-semibold">Un mot pour nous ? <span className="font-normal text-magique-texteClair">(facultatif)</span></label>
        <textarea id="doudou-commentaire" name="commentaire" rows={3} maxLength={1000} className="champ w-full" placeholder="Ce qui vous plaît, ce qui vous retiendrait, le prix…" />
      </div>
      <div className="space-y-2">
        <label htmlFor="doudou-email" className="block font-semibold">Votre email <span className="font-normal text-magique-texteClair">(facultatif : pour être prévenu de la sortie du premier livre, rien d&apos;autre)</span></label>
        <input id="doudou-email" name="email" type="email" autoComplete="email" inputMode="email" className="champ w-full" placeholder="Votre email" />
      </div>
      <button type="submit" className="btn-primaire w-full sm:w-auto" disabled={pending}>{pending ? "…" : "Envoyer ma réponse"}</button>
      {msg && !msg.ok && <p className="text-sm text-red-300">{msg.t}</p>}
    </form>
  );
}
