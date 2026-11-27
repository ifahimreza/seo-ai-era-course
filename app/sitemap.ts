import type { MetadataRoute } from "next";
import { getLessons } from "@/lib/lessons";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const lessons = getLessons();

  return [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...lessons.map((lesson) => ({
      url: `${base}/day/${lesson.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
