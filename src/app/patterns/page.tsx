import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PatternList } from "@/components/PatternList";
import {
  categories,
  categorySlugs,
  getPatternsByCategory,
} from "@/data/patterns";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Catalogue des Design Patterns",
  description:
    "Tous les cours CodeBlueprint, classés par famille : Creational, Structural et Behavioral.",
  path: "/patterns",
});

export default function CatalogPage() {
  return (
    <>
      <Breadcrumb
        items={[{ label: "Accueil", href: "/" }, { label: "Catalogue" }]}
      />
      <h1 className="text-4xl font-bold">Catalogue des Design Patterns</h1>
      <div className="mt-10 space-y-12">
        {categorySlugs.map((slug) => (
          <section key={slug} aria-labelledby={slug}>
            <h2 id={slug} className="mb-5 text-2xl font-bold">
              {categories[slug].title}
            </h2>
            <PatternList patterns={getPatternsByCategory(slug)} />
          </section>
        ))}
      </div>
    </>
  );
}
