import type { MetadataRoute } from "next";

import { SITE_URL } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/nurbek-soliyev.jpg`]
    }
  ];
}
