import Link from "next/link";
import { categories, categorySlugs } from "@/data/patterns";

export function Header() {
  return (
    <header className="border-b border-line bg-background">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-bold">
          CodeBlueprint
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="flex flex-wrap gap-x-3 text-sm sm:gap-x-5 sm:text-base">
            <li>
              <Link
                href="/patterns"
                className="inline-block py-2 hover:text-accent"
              >
                Catalogue
              </Link>
            </li>
            {categorySlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/patterns/${slug}`}
                  className="inline-block py-2 hover:text-accent"
                >
                  {categories[slug].title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
