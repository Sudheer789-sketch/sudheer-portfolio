import type { MetadataRoute } from "next";
import { getPublished } from "@/lib/site-store";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  try {
    const doc = await getPublished();
    for (const project of doc.projects) {
      if (!project.visible) continue;
      entries.push({
        url: `${siteUrl}/work/${project.id}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  } catch {
    // Return home entry if database is unavailable
  }

  return entries;
}
