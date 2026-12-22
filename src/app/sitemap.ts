import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { ALL_CONVERTERS } from "@/lib/converters/registry";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const lastModified = new Date();

  const staticRoutes = [
    "/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];

  const converterRoutes = ALL_CONVERTERS.map((c) => `/${c.slug}/`);

  return [...staticRoutes, ...converterRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : converterRoutes.includes(route) ? 0.8 : 0.5,
  }));
}
