
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.srilankaelitetaxi.com";

  const pages = [
    "",
    "/activities",
    "/destinations",
    "/onedaytransfers",
    "/reviews",
    "/tours",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}
