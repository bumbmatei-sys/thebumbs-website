import type { Metadata } from "next";
import { getBlogPost, journalPath, type BlogPost, type JournalLocale } from "@/lib/blog";

export function journalArticleMetadata(post: BlogPost, locale: JournalLocale): Metadata {
  const url = journalPath(locale, post.slug);
  const title = post.title;
  const description = post.excerpt;
  const images = post.cover ? [{ url: post.cover, alt: post.coverAlt }] : [];
  const languages = Object.fromEntries((["en", "ro"] as const).filter((language) => getBlogPost(post.slug, language)).map((language) => [language, journalPath(language, post.slug)]));
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { type: "article", siteName: "THEBUMBS", title, description, url, locale: locale === "ro" ? "ro_RO" : "en_US", images, publishedTime: post.dateISO },
    twitter: { card: post.cover ? "summary_large_image" : "summary", title, description, images },
  };
}
