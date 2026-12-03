import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/en", "/northside-arc", "/en/northside-arc"].map((p, i) => ({
    url: `${SITE.url}${p === "/" ? "/" : p}`,
    changeFrequency: "weekly" as const,
    priority: i < 2 ? 1 : 0.9,
  }));
}
