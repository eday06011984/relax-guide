import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { stores } from "@/lib/stores";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = ["", "/health", "/stores", "/join", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
  for (const a of articles) {
    entries.push({
      url: `${SITE_URL}/health/${a.slug}`,
      lastModified: new Date(a.dateModified),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const s of stores) {
    entries.push({
      url: `${SITE_URL}/stores/${s.id}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }
  return entries;
}
