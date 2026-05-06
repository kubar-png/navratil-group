import type { MetadataRoute } from "next";
import { REFERENCES } from "@/lib/references";

const BASE = "https://www.navratilgroup.cz";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "",
    "/sluzby",
    "/sluzby/zdroje",
    "/sluzby/regulace",
    "/sluzby/servis",
    "/sluzby/uprava-vody",
    "/reference",
    "/znacky",
    "/o-nas",
    "/o-nas/historie",
    "/faq",
    "/akce",
    "/kontakt",
  ];

  const referenceSlugs = REFERENCES.map((r) => `/reference/${r.slug}`);

  return [...staticPaths, ...referenceSlugs].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
