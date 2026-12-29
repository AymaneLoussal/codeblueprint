import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold">Cette page n&apos;existe pas</h1>
      <p className="mt-4 text-lg text-muted">
        L&apos;adresse est peut-être incorrecte, ou le cours n&apos;est pas
        encore publié.
      </p>
      <Link
        href="/patterns"
        className="mt-6 inline-block underline underline-offset-4"
      >
        Retour au catalogue
      </Link>
    </div>
  );
}
