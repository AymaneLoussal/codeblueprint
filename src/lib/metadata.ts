import type { Metadata } from "next";
import { siteName } from "@/lib/site";

type PageInfo = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function createMetadata({
  title,
  description,
  path,
  type = "website",
}: PageInfo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName,
      locale: "fr_FR",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "CodeBlueprint, cours sur les Design Patterns",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
