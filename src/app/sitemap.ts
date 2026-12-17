import type { MetadataRoute } from "next";
import { PROJECTS, UPDATES_AND_EVENTS } from "@/data/content";

const BASE = "https://amal-relief-and-renewal-foundation.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/our-work",
    "/impact",
    "/updates",
    "/get-involved",
    "/contact",
    "/privacy-policy",
    "/legal-transparency",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of ["en", "ar"]) {
    for (const p of staticPaths) {
      entries.push({
        url: `${BASE}/${locale}${p}`,
        changeFrequency: "weekly",
        priority: p === "" ? 1.0 : 0.8,
      });
    }
    for (const proj of PROJECTS) {
      entries.push({
        url: `${BASE}/${locale}/projects/${proj.slug}`,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
    for (const upd of UPDATES_AND_EVENTS) {
      entries.push({
        url: `${BASE}/${locale}/updates/${upd.slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
