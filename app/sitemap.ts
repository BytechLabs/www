import type { MetadataRoute } from "next";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";

export const dynamic = "force-static";

const SITE_URL = "https://bytechlabs.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/studio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  try {
    const reader = createReader(process.cwd(), keystaticConfig);
    const [workSlugs, industrySlugs] = await Promise.all([
      reader.collections.work.list(),
      reader.collections.industries.list(),
    ]);

    for (const slug of workSlugs) {
      const item = await reader.collections.work.read(slug);
      entries.push({
        url: `${SITE_URL}/work/${slug}`,
        ...(item?.publishedDate ? { lastModified: new Date(item.publishedDate) } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const slug of industrySlugs) {
      entries.push({
        url: `${SITE_URL}/industries/${slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  } catch (error) {
    console.error("Error reading Keystatic collections for sitemap:", error);
  }

  return entries;
}
