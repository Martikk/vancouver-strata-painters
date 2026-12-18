import { paintingPages, localPages, guides } from "@/content/painting";
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...[...paintingPages, ...localPages, ...guides].map(page => ({ url: `${site.url}/${page.slug}`, priority: 0.8 })),
    { url: `${site.url}/summary`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
