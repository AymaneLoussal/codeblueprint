import { AnimatedCard } from "@/components/motion/AnimatedCard";
import { PatternCard } from "@/components/PatternCard";
import type { Pattern } from "@/types/pattern";

export function PatternList({ patterns }: { patterns: Pattern[] }) {
  if (patterns.length === 0) {
    return (
      <p className="text-muted">Les cours de cette famille arrivent bientôt.</p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {patterns.map((pattern) => (
        <li key={pattern.slug}>
          <AnimatedCard>
            <PatternCard pattern={pattern} />
          </AnimatedCard>
        </li>
      ))}
    </ul>
  );
}
