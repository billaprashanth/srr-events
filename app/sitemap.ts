import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/gallery`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
