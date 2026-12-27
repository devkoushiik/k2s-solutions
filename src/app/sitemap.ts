import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { JOURNAL_ARTICLES } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://k2asolutions.com";

  const staticRoutes = [
    "",
    "/work",
    "/about",
    "/services",
    "/journal",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-09-18"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date("2026-09-18"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((article) => ({
    url: `${baseUrl}/journal/${article.slug}`,
    lastModified: new Date("2026-09-18"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
