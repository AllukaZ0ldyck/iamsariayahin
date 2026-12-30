import type { MetadataRoute } from "next";
import { allBarangaySlugs } from "@/data/barangays";
import { heritageCatalog } from "@/data/heritageCatalog";
import { allMeasureSlugs } from "@/data/legislation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-29");
  const staticRoutes = [
    "",
    "/heritage",
    "/barangays",
    "/culture",
    "/explore",
    "/community",
    "/legislation",
    "/discover",
    "/history",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${siteUrl}${path || "/"}`,
      lastModified: now,
    })),
    ...allBarangaySlugs().map((slug) => ({
      url: `${siteUrl}/barangays/${slug}`,
      lastModified: now,
    })),
    ...heritageCatalog.map((item) => ({
      url: `${siteUrl}/heritage/${item.id}`,
      lastModified: now,
    })),
    ...allMeasureSlugs().map((slug) => ({
      url: `${siteUrl}/legislation/${slug}`,
      lastModified: now,
    })),
  ];
}
