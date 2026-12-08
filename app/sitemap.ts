import type { MetadataRoute } from "next";
import { caseProjects } from "@/data/projects";

// Дата последнего содержательного обновления страниц. Менять при правке текстов сайта:
// поисковики и нейросети по ней решают, когда перечитать страницы.
const lastModified = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://yurazlab.ru";
  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/projects`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...caseProjects.map((project) => ({
      url: `${siteUrl}/cases/${project.caseSlug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
