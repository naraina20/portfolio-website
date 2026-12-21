import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bodhixtech.in";

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-20",
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}

