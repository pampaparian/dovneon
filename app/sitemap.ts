import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { shownWorks } from "@/lib";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/profile", ...shownWorks().map((w) => `/work/${w.slug}`)].map((p) => ({
    url: `${site.url}${p}`,
  }));
}
