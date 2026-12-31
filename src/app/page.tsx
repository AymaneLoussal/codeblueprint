import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { PatternList } from "@/components/PatternList";
import {
  categories,
  categorySlugs,
  getPatternsByCategory,
} from "@/data/patterns";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Cours sur les Design Patterns en TypeScript",
  description:
    "Des cours gratuits pour comprendre les Design Patterns : problème, principe, exemple TypeScript, avantages et limites.",
  path: "/",
});

// Un cours par famille
const featured = categorySlugs.flatMap((slug) =>
  getPatternsByCategory(slug).slice(0, 1),
);

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="text-4xl font-bold leading-tight text-balance sm:text-5xl">
            Comprendre les Design Patterns avec TypeScript
          </h1>
          <p className="mt-5 text-lg text-muted">
            Un Design Pattern est une solution connue à un problème de
            conception qui revient souvent. Chaque cours présente le problème,
            le principe et un exemple de code.
          </p>
          <Link
            href="/patterns"
            className="mt-7 inline-block bg-accent px-5 py-3 font-semibold text-background"
          >
            Voir le catalogue
          </Link>
        </div>
        <Image
          src="/pattern-diagram.svg"
          alt="Schéma d'un pattern : un client utilise une interface, réalisée par deux classes."
          width={480}
          height={360}
          preload
          fetchPriority="high"
          className="h-auto w-full"
        />
      </section>

      <Reveal>
        <section aria-labelledby="familles">
          <h2 id="familles" className="text-2xl font-bold">
            Les trois familles
          </h2>
          <ul className="mt-6 grid gap-8 md:grid-cols-3">
            {categorySlugs.map((slug) => (
              <li key={slug} className="border-t-2 border-accent pt-4">
                <h3 className="text-xl font-semibold">
                  <Link
                    href={`/patterns/${slug}`}
                    className="underline underline-offset-4"
                  >
                    {categories[slug].title}
                  </Link>
                </h3>
                <p className="mt-2 text-muted">
                  {categories[slug].description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <section aria-labelledby="cours">
        <h2 id="cours" className="mb-6 text-2xl font-bold">
          Commencer un cours
        </h2>
        <PatternList patterns={featured} />
      </section>
    </div>
  );
}
