import type { MetadataRoute } from "next";
import { projectsData } from "@/content/projects";
import { absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/kejian-tong",
    // include all projects from data to avoid manual maintenance
    ...projectsData.map((p) => `/projects/${p.slug}`),
  ];

  return routes.map((path) => ({
    url: absoluteUrl(path),
  }));
}
