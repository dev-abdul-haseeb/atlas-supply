import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { POSTS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { p: "/", pr: 1 },
    { p: "/shop/", pr: 0.9 },
    { p: "/pack-builder/", pr: 0.8 },
    { p: "/journal/", pr: 0.7 },
    { p: "/about/", pr: 0.5 },
    { p: "/faq/", pr: 0.5 },
  ].map(({ p, pr }) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: pr }));
  return [
    ...pages,
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/shop/${p.slug}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...POSTS.map((g) => ({ url: `${SITE_URL}/journal/${g.slug}/`, lastModified: new Date(g.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
