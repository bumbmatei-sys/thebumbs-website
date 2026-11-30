import { Clock3 } from "lucide-react";
import Link from "next/link";
import { getBlogPosts, journalPath, type BlogPost, type JournalLocale } from "@/lib/blog";
import styles from "./journal-card.module.css";

function JournalCard({ post, locale }: { post: BlogPost; locale: JournalLocale }) {
  const ro = locale === "ro";
  const headingId = `journal-title-${post.slug}`;
  const readingTime = ro
    ? `${post.readingMinutes} min de lectură`
    : `${post.readingMinutes} min read`;

  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <div className={styles.cover}>
        <img
          src={post.cover}
          alt={post.coverAlt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.badge}>{post.category}</span>
          <span className={styles.reading}><Clock3 size={14} aria-hidden="true" />{readingTime}</span>
        </div>
        <h3 id={headingId}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <div className={styles.author}>
          <img src="/images/matei-larisa-portrait.jpg" alt="" width={40} height={40} loading="lazy" decoding="async" />
          <div><strong>{ro ? "Matei și Larisa Bumb" : "Matei & Larisa Bumb"}</strong><time dateTime={post.dateISO}>{post.date}</time></div>
        </div>
        <Link className={styles.action} href={journalPath(locale, post.slug)} aria-label={`${ro ? "Citește articolul" : "Read article"}: ${post.title}`}>
          {ro ? "Citește articolul" : "Read article"}
        </Link>
      </div>
    </article>
  );
}

export function BlogGrid({ locale = "en" }: { locale?: JournalLocale }) {
  const ro = locale === "ro";
  const posts = getBlogPosts(locale);
  const countLabel = ro ? (posts.length === 1 ? "ARTICOL" : "ARTICOLE") : (posts.length === 1 ? "ARTICLE" : "ARTICLES");

  return (
    <section className="blog-list" aria-labelledby="blog-list-heading">
      <div className="blog-list-heading">
        <div>
          <span className="eyebrow">{ro ? "DIN CĂLĂTORIA NOASTRĂ" : "FROM THE JOURNEY"}</span>
          <h2 id="blog-list-heading">{ro ? "Povești și noutăți." : "Latest from our journal."}</h2>
        </div>
        <span className="blog-count">{String(posts.length).padStart(2, "0")} {countLabel}</span>
      </div>
      {posts.length ? (
        <div className={styles.grid}>
          {posts.map((post) => <JournalCard post={post} locale={locale} key={post.slug} />)}
        </div>
      ) : (
        <div className="blog-empty">
          <span className="blog-empty-number">{ro ? "01 / ÎN CURÂND" : "01 / COMING SOON"}</span>
          <h3>{ro ? "Prima noastră poveste apare în curând." : "Our first journal entry is on its way."}</h3>
          <p>{ro ? "Pregătim primele povești și fotografii din călătoria noastră. Revino în curând." : "We're preparing the first story and photographs from our journey. Check back soon."}</p>
        </div>
      )}
    </section>
  );
}
