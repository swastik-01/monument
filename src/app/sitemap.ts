import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://monument-treasury.example";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/platform`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pricing`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/security`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
