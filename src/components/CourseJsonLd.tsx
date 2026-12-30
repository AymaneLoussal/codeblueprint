import { categories, getPatternPath } from "@/data/patterns";
import { siteUrl } from "@/lib/site";
import type { Pattern } from "@/types/pattern";

export function CourseJsonLd({ pattern }: { pattern: Pattern }) {
  const url = `${siteUrl}${getPatternPath(pattern)}`;
  const breadcrumb = [
    { name: "Accueil", item: `${siteUrl}/` },
    { name: "Catalogue", item: `${siteUrl}/patterns` },
    {
      name: categories[pattern.category].title,
      item: `${siteUrl}/patterns/${pattern.category}`,
    },
    { name: pattern.title, item: url },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: `${pattern.title} en TypeScript`,
        description: pattern.summary,
        url,
        inLanguage: "fr",
        isAccessibleForFree: true,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumb.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...entry,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" est échappé pour empêcher la fermeture de la balise script.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
