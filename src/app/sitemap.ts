import type { MetadataRoute } from "next";
import { OUTLET_LOCATIONS } from "@/data/townData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://towncoffee.in";
  const staticRoutes = [
    "",
    "/menu",
    "/our-story",
    "/locations",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const outletRoutes = OUTLET_LOCATIONS.map((o) => `/locations/${o.slug}`);

  return [...staticRoutes, ...outletRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/menu" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/locations/") ? 0.85 : 0.8,
  }));
}
