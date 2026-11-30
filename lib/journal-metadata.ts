import type { Metadata } from "next";
import { journalPath, type BlogPost, type JournalLocale } from "@/lib/blog";

export function journalArticleMetadata(post: BlogPost, locale: JournalLocale): Metadata {
  const url = journalPath(locale, post.slug);
  const title = post.title;
  const description = post.excerpt;
  const images = [{ url: post.cover, alt: post.coverAlt }];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: journalPath("en", post.slug), ro: journalPath("ro", post.slug) } },
    openGraph: { type: "article", siteName: "THEBUMBS", title, description, url, locale: locale === "ro" ? "ro_RO" : "en_US", images, publishedTime: post.dateISO },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
