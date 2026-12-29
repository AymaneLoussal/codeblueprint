// En production, définir NEXT_PUBLIC_SITE_URL avec l'adresse publique du site.
// Sur Vercel, l'adresse du projet est utilisée automatiquement.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteName = "CodeBlueprint";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");
