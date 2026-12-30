import type { MetadataRoute } from "next";
import { categorySlugs, getPatternPath, patterns } from "@/data/patterns";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/patterns",
    ...categorySlugs.map((slug) => `/patterns/${slug}`),
    ...patterns.map(getPatternPath),
  ];

  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
