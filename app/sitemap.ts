import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getPublishedProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://xynnthinc.id";
  const routes = ["", "/work", "/about", "/contact"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      entries.push({
        url: `${base}/${locale}${route}`,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1 : 0.7,
      });
    }
    for (const project of getPublishedProjects()) {
      entries.push({
        url: `${base}/${locale}/work/${project.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }
  return entries;
}
