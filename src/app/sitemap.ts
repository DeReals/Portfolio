import type { MetadataRoute } from "next";
import { LINKS } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: LINKS.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
