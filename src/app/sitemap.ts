import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { WORK_ITEMS } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mitchellbassett.com";
  return ["", "/experience", "/about", "/projects", ...PROJECTS.map((project) => `/projects/${project.slug}`), ...WORK_ITEMS.map((item) => `/work/${item.slug}`)].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
