import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { OFFERS } from "@/content/offers";
import { PROJECTS } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/a-propos", "/services", "/realisations", "/contact", "/mentions-legales"];
  return [
    ...pages.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path === "/services" || path === "/contact" ? 0.9 : 0.7,
    })),
    ...OFFERS.map((offer) => ({
      url: `${SITE.url}/services/${offer.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...PROJECTS.filter((project) => project.status === "publie").map((project) => ({
      url: `${SITE.url}/realisations/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
