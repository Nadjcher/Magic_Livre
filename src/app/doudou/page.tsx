/**
 * Page de présentation de l'idée « le doudou héros », à montrer à quelques parents avant de construire.
 * Non référencée, reliée à aucun menu. Les réponses arrivent dans /admin/lancement.
 */

import type { Metadata } from "next";
import Image from "next/image";
import AvisDoudouForm from "@/components/AvisDoudouForm";
import { env } from "@/lib/env";
import { LIVRE_IMPRIME } from "@/lib/products";

export const metadata: Metadata = {
  title: "Son doudou, héros de ses histoires",
  description: "Envoyez une photo de son doudou : il devient le héros d'un livre écrit pour votre enfant.",
  robots: { index: false, follow: false },
};

function euros(cents: number): string {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

const ETAPES = [
  { titre: "Une photo du doudou", texte: "Celui qu'il serre tous les soirs. Pas besoin de photo de votre enfant." },
  { titre: "Nous le dessinons", texte: "Tel qu'il est, avec son oreille un peu usée. Vous nous dites « oui, c'est lui »." },
  { titre: "Il vit une histoire", texte: "Avec le prénom de votre enfant, pour l'aider dans un moment de sa vie." },
];

const COLLECTION = [
  { titre: "Le doudou qui chasse les mauvais rêves", pour: "la peur du noir" },
  { titre: "Le doudou qui prépare la rentrée", pour: "le premier jour d'école" },
  { titre: "Le doudou qui accueille le bébé", pour: "devenir grand frère ou grande sœur" },
  { titre: "Le doudou qui calme les colères", pour: "les grosses émotions" },
  { titre: "Le doudou qui dort chez Mamie", pour: "une nuit loin de la maison" },
];

const EXTRAIT = [
  "Chaque soir, quand Inès s'endort, Zaza ouvre un œil. Puis l'autre. Elle étire son long cou… crac ! Ce soir, c'est une nuit spéciale : demain, c'est la rentrée.",
  "Zaza descend du lit sur la pointe des sabots. Dans le cartable, elle glisse un secret : un petit caillou tout doux. « Demain, tu toucheras le caillou, et tu penseras à moi. »",
  "Au matin, Inès trouve le caillou. Elle sourit. Zaza, elle, dort à poings fermés : veiller toute la nuit, c'est fatigant pour une girafe.",
];

export default function DoudouPage() {
  return (
    <div className="space-y-20">
      <section
        className="relative isolate -mt-8 mx-[calc(50%-50vw)] overflow-hidden px-5 py-14 sm:px-10 sm:py-20"
        style={{ backgroundImage: "radial-gradient(ellipse at 75% 45%, rgba(255,196,110,.2), transparent 55%), linear-gradient(180deg,#0f1a44 0%,#16245c 60%,#1e2c74 100%)" }}
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <h1 className="text-[2.2rem] leading-[1.08] text-white sm:text-[3.2rem]">Son doudou devient le héros de ses histoires.</h1>
            <p className="max-w-[46ch] text-lg leading-relaxed text-magique-texteClair">
              Envoyez une photo de son doudou, celui qu&apos;il ne quitte jamais. Nous le dessinons tel qu&apos;il est, et chaque
              livre raconte ce que fait le doudou pendant que votre enfant dort : il veille sur lui et l&apos;aide pour les grands
              moments de sa vie.
            </p>
            <a href="#avis" className="btn-primaire inline-flex">Donner mon avis</a>
            <p className="text-sm text-or-clair">Pas encore en vente : nous demandons d&apos;abord l&apos;avis des parents.</p>
          </div>
          <figure className="space-y-2">
            <Image src="/vitrine/soir2.webp" alt="Un enfant au lit, son ours en peluche près de lui" width={900} height={900} priority className="w-full rounded-[2rem] shadow-2xl" />
            <figcaption className="text-xs text-magique-texte">Image d&apos;ambiance : le livre dessinera le vrai doudou de votre enfant.</figcaption>
          </figure>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-center text-3xl sm:text-4xl">Comment ça marche</h2>
        <ol className="grid gap-5 sm:grid-cols-3">
          {ETAPES.map((e, i) => (
            <li key={e.titre} className="carte space-y-2">
              <p className="font-serif text-4xl text-[#ffd98a]">{i + 1}</p>
              <h3 className="text-xl text-white">{e.titre}</h3>
              <p className="text-magique-texteClair">{e.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-2xl space-y-6">
        <h2 className="text-center text-3xl sm:text-4xl">Un extrait</h2>
        <p className="text-center text-sm text-magique-texte">Exemple avec Zaza, la girafe d&apos;Inès, dans « Le doudou qui prépare la rentrée ».</p>
        <div className="space-y-4">
          {EXTRAIT.map((t, i) => (
            <p key={i} className="rounded-3xl bg-[#fbf7f0] px-6 py-6 text-center text-lg leading-relaxed text-[#2a2f52] sm:px-10">{t}</p>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-center text-3xl sm:text-4xl">Un livre pour chaque grand moment</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION.map((c) => (
            <li key={c.titre} className="carte">
              <p className="text-lg font-semibold text-white">{c.titre}</p>
              <p className="text-sm text-magique-texteClair">Pour {c.pour}</p>
            </li>
          ))}
        </ul>
        <p className="text-center text-magique-texteClair">
          Le livre à lire sur écran à partir de <strong className="text-white">{euros(env.bookPriceCents())}</strong>, ou relié en couverture rigide pour{" "}
          <strong className="text-white">{euros(LIVRE_IMPRIME.priceCents)}</strong>.
        </p>
      </section>

      <section id="avis" className="mx-auto max-w-2xl scroll-mt-24">
        <AvisDoudouForm />
      </section>
    </div>
  );
}
