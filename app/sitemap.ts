import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";

const routes = [
  "",
  "/services",
  "/process",
  "/sample-audit",
  "/case-studies",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/terms"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
