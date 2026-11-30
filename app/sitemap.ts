import type { MetadataRoute } from "next";
import { getBlogPosts, journalPath } from "@/lib/blog";

export const dynamic = "force-static";

const base = "https://thebumbs.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = (["en", "ro"] as const).flatMap(locale => getBlogPosts(locale).map(post => journalPath(locale, post.slug)));
  return ["", "/about", "/ro/about", "/journal", "/ro/journal", "/partner", "/contact", "/privacy", "/terms", ...posts].map(path => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
