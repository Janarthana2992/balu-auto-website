import type { MetadataRoute } from "next";
import { families } from "@/content/products";
import { site } from "@/content/site";

const LAST_MODIFIED = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/capabilities", "/products", "/industries", "/quality", "/infrastructure", "/downloads", "/careers", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: LAST_MODIFIED, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...families.map((f) => ({ url: `${site.url}/products/${f.slug}`, lastModified: LAST_MODIFIED, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
