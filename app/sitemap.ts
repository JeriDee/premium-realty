import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { properties } from "@/data/properties";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "properties", priority: 0.9 },
    { path: "about", priority: 0.7 },
    { path: "contact", priority: 0.7 },
  ];

  const propertyRoutes = properties.map((p) => ({
    path: `properties/${p.slug}`,
    priority: 0.8,
  }));

  return [...staticRoutes, ...propertyRoutes].map(({ path, priority }) => ({
    url: `${site.url}/${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority,
  }));
}
