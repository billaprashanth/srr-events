import type { MetadataRoute } from "next";
import { PHOTOS, SITE } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/gallery`, changeFrequency: "monthly", priority: 0.8 },
    ...PHOTOS.map((p) => ({ url: `${SITE}/design/${p.id}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
