import type { MetadataRoute } from "next";
import { serviceAreas, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const topLevelPages = [
    "paint-repair",
    "scratch-repair",
    "bumper-repair",
    "dent-repair",
    "gallery",
    "about",
    "contact",
    "blog",
  ];

  return [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...topLevelPages.map((slug) => ({
      url: `${site.url}/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...serviceAreas.map((area) => ({
      url: `${site.url}/service-areas/${area.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
