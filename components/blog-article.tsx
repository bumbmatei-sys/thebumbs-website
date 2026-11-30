import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { journalPath, type BlogPost, type JournalLocale } from "@/lib/blog";
import { JournalShareBar } from "./journal-share-bar";
import styles from "./blog-article.module.css";

const copy = {
  en: {
    journal: "Journal",
    breadcrumb: "Breadcrumb",
    by: "By",
    authors: "Matei & Larisa Bumb",
    reading: "min read",
    aboutAuthors: "About the authors",
    writtenBy: "Written by",
    moreAbout: "More about Matei and Larisa",
    allArticles: "All articles",
  },
  ro: {
    journal: "Jurnal",
    breadcrumb: "Fir de navigare",
    by: "De",
    authors: "Matei și Larisa Bumb",
    reading: "min de lectură",
    aboutAuthors: "Despre autori",
    writtenBy: "Scris de",
    moreAbout: "Mai multe despre Matei și Larisa",
    allArticles: "Toate articolele",
  },
} satisfies Record<JournalLocale, Record<string, string>>;

export function BlogArticle({ post, locale = "en" }: { post: BlogPost; locale?: JournalLocale }) {
  const labels = copy[locale];
  const about = locale === "ro" ? "/ro/about" : "/about";
  const index = journalPath(locale);
  const canonical = new URL(journalPath(locale, post.slug), "https://thebumbs.com").toString();

  return (
    <main className={styles.page} lang={locale}>
      <article aria-labelledby="journal-article-title">
        <header className={styles.head}>
          <nav aria-label={labels.breadcrumb} className={styles.breadcrumb}>
            <Link href={index}>{labels.journal}</Link>
            <span aria-hidden="true">/</span>
            <span>{post.category}</span>
          </nav>
          <h1 id="journal-article-title" className={styles.title}>{post.title}</h1>
          <div className={styles.byline}>
            <span className={styles.bylineName}>
              <img src="/images/journal/matei-96.webp" alt="" width={28} height={28} decoding="async" />
              <span>{labels.by} <Link href={about}>{labels.authors}</Link></span>
            </span>
            <span className={styles.bylineItem}><time dateTime={post.dateISO}>{post.date}</time></span>
            <span className={styles.bylineItem}>{post.readingMinutes} {labels.reading}</span>
          </div>
        </header>

        {post.cover && (
          <figure className={styles.cover}>
            <img src={post.cover} alt={post.coverAlt} style={post.coverPosition ? { objectPosition: post.coverPosition } : undefined} fetchPriority="high" decoding="async" />
          </figure>
        )}

        <div className={styles.reader}>
          <div className={styles.prose}>
            {post.body.map((section, i) => (
              <section key={i}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.paragraphs.map((paragraph, j) => <p key={j}>{paragraph}</p>)}
                {section.image && (
                  <figure><img src={section.image} alt={section.imageAlt ?? ""} loading="lazy" decoding="async" /></figure>
                )}
              </section>
            ))}
          </div>

          <JournalShareBar url={canonical} title={post.title} locale={locale} />

          <aside className={styles.author} aria-label={labels.aboutAuthors}>
            <img src="/images/journal/matei.webp" alt="Matei Bumb" width={56} height={56} loading="lazy" decoding="async" />
            <div>
              <p className={styles.kicker}>{labels.writtenBy}</p>
              <p className={styles.authorName}>{labels.authors}</p>
              <Link href={about}>{labels.moreAbout} <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </div>
          </aside>

          <footer className={styles.back}>
            <Link href={index}>{labels.allArticles} <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </footer>
        </div>
      </article>
    </main>
  );
}
