import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PatternList } from "@/components/PatternList";
import {
  categories,
  categorySlugs,
  getPatternsByCategory,
  isCategory,
} from "@/data/patterns";
import { createMetadata } from "@/lib/metadata";

type Props = PageProps<"/patterns/[category]">;

// Une URL absente de generateStaticParams renvoie une vraie page 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return categorySlugs.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const { title, description } = categories[category];
  return createMetadata({
    title: `Patterns ${title}`,
    description,
    path: `/patterns/${category}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const { title, description } = categories[category];

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Accueil", href: "/" },
          { label: "Catalogue", href: "/patterns" },
          { label: title },
        ]}
      />
      <h1 className="text-4xl font-bold">{`Patterns ${title}`}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
      <section aria-labelledby="cours" className="mt-10">
        <h2 id="cours" className="mb-5 text-2xl font-bold">
          Les cours
        </h2>
        <PatternList patterns={getPatternsByCategory(category)} />
      </section>
    </>
  );
}
