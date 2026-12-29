import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-4 py-6 text-sm text-muted sm:px-6">
        <p>CodeBlueprint, des cours gratuits sur les Design Patterns.</p>
        <Link href="/patterns" className="underline underline-offset-4">
          Voir tous les cours
        </Link>
      </div>
    </footer>
  );
}
