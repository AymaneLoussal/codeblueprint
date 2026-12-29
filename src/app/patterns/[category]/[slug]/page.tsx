import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CourseJsonLd } from "@/components/CourseJsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { PatternList } from "@/components/PatternList";
import {
  categories,
  getPattern,
  getPatternPath,
  getPatternsByCategory,
  patterns,
} from "@/data/patterns";
import { createMetadata } from "@/lib/metadata";

type Props = PageProps<"/patterns/[category]/[slug]">;

// Une URL absente de generateStaticParams renvoie une vraie page 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return patterns.map(({ category, slug }) => ({ category, slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const pattern = getPattern(category, slug);
  if (!pattern) notFound();

  return createMetadata({
    title: `${pattern.title} en TypeScript`,
    description: `${pattern.summary} Cours avec exemple TypeScript, avantages, limites et cas d'utilisation.`,
    path: getPatternPath(pattern),
    type: "article",
  });
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function PatternPage({ params }: Props) {
  const { category, slug } = await params;
  const pattern = getPattern(category, slug);
  if (!pattern) notFound();

  const related = getPatternsByCategory(pattern.category).filter(
    (item) => item.slug !== pattern.slug,
  );

  return (
    <>
      <CourseJsonLd pattern={pattern} />
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Catalogue", href: "/patterns" },
          {
            label: categories[pattern.category].title,
            href: `/patterns/${pattern.category}`,
          },
          { label: pattern.title },
        ]}
      />
      <article className="max-w-3xl space-y-10">
        <header>
          <h1 className="text-4xl font-bold sm:text-5xl">{pattern.title}</h1>
          <p className="mt-4 text-lg text-muted">{pattern.summary}</p>
        </header>
        <section>
          <h2 className="text-2xl font-bold">Problème résolu</h2>
          <p className="mt-3 leading-7">{pattern.problem}</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold">Principe</h2>
          <p className="mt-3 leading-7">{pattern.principle}</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold">Exemple TypeScript</h2>
          <pre
            tabIndex={0}
            role="region"
            aria-label={`Exemple de code ${pattern.title}`}
            className="mt-4 overflow-x-auto border border-line bg-surface p-4 font-mono text-sm leading-6"
          >
            <code>{pattern.codeExample}</code>
          </pre>
        </section>
        <Reveal className="space-y-10">
          <ListSection title="Avantages" items={pattern.advantages} />
          <ListSection title="Limites" items={pattern.limits} />
          <ListSection title="Cas d'utilisation" items={pattern.useCases} />
        </Reveal>
      </article>
      {related.length > 0 && (
        <section aria-labelledby="suite" className="mt-16">
          <h2 id="suite" className="mb-5 text-2xl font-bold">
            Dans la même famille
          </h2>
          <PatternList patterns={related} />
        </section>
      )}
    </>
  );
}
