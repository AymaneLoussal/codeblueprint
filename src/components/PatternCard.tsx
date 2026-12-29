import Link from "next/link";
import { categories } from "@/data/patterns";
import type { Pattern } from "@/types/pattern";

export function PatternCard({ pattern }: { pattern: Pattern }) {
  return (
    <article className="relative flex h-full flex-col gap-2 border border-line bg-surface p-5 hover:border-accent">
      <h3 className="text-xl font-semibold">
        <Link
          href={`/patterns/${pattern.category}/${pattern.slug}`}
          className="after:absolute after:inset-0"
        >
          {pattern.title}
        </Link>
      </h3>
      <p>{pattern.summary}</p>
      <p className="mt-auto pt-3 text-sm text-muted">
        {categories[pattern.category].title}
      </p>
    </article>
  );
}
