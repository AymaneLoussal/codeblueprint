import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Toutes les pages sont publiques : aucun chemin n'est à bloquer.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
