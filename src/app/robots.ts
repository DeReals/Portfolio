import type { MetadataRoute } from "next";
import { LINKS } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${LINKS.siteUrl}/sitemap.xml`,
  };
}
