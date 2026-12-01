import type { MetadataRoute } from "next";
import { categories } from "@/data/copy";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/products", "/price-estimator", "/patterns", "/projects", "/about", "/contact", "/privacy-policy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}/products/${c.slug}`, lastModified: now, priority: 0.9 })),
  ];
}
