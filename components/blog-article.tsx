import Link from "next/link";
import { getBlogPost, journalPath, type BlogPost, type JournalLocale } from "@/lib/blog";
import { JournalShareBar } from "./journal-share-bar";
import styles from "./blog-article.module.css";

const copy = {
  en: {
    journal: "Journal",
    breadcrumb: "Breadcrumb",
    by: "By",
    reading: "min read",
    aboutAuthor: "About the author",
    writtenBy: "Written by",
    continueReading: "Continue reading",
    partnershipAnchor: "partner with us in the vision",
  },
  ro: {
    journal: "Jurnal",
    breadcrumb: "Fir de navigare",
    by: "De",
    reading: "min de lectură",
    aboutAuthor: "Despre autor",
    writtenBy: "Scris de",
    continueReading: "Continuă să citești",
    partnershipAnchor: "fie parteneri cu noi în viziunea",
  },
} satisfies Record<JournalLocale, Record<string, string>>;

export function BlogArticle({ post, locale = "en" }: { post: BlogPost; locale?: JournalLocale }) {
  const labels = copy[locale];
  const index = journalPath(locale);
  const partnership = post.slug === "beyond-the-past-redeemed-by-love"
    ? getBlogPost("why-partners-not-donors", "en")
    : undefined;
  const partnershipPath = partnership && journalPath("en", partnership.slug);
  const linkStyle = { textDecoration: "underline", textUnderlineOffset: ".18em" };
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
              <img src={post.author.avatar} alt="" width={28} height={28} decoding="async" />
              <span>{labels.by} <strong>{post.author.name}</strong></span>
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
                {section.paragraphs.map((paragraph, j) => {
                  const anchor = labels.partnershipAnchor;
                  const start = paragraph.indexOf(anchor);
                  if (!partnershipPath || start < 0) return <p key={j}>{paragraph}</p>;
                  return <p key={j}>{paragraph.slice(0, start)}<Link href={partnershipPath} hrefLang="en" style={linkStyle}>{anchor}</Link>{paragraph.slice(start + anchor.length)}</p>;
                })}
                {section.image && (
                  <figure><img src={section.image} alt={section.imageAlt ?? ""} loading="lazy" decoding="async" /></figure>
                )}
              </section>
            ))}
          </div>

          <JournalShareBar url={canonical} title={post.title} locale={locale} />

          <aside className={styles.author} aria-label={labels.aboutAuthor}>
            <img src={post.author.portrait} alt="" width={56} height={56} loading="lazy" decoding="async" />
            <div>
              <p className={styles.kicker}>{labels.writtenBy}</p>
              <p className={styles.authorName}>{post.author.name}</p>
            </div>
          </aside>

          {partnership && partnershipPath && (
            <nav aria-label={labels.continueReading} style={{ marginTop: "2rem" }}>
              <p className={styles.kicker}>{labels.continueReading}</p>
              <Link href={partnershipPath} hrefLang="en" style={linkStyle}>
                <span lang="en">{partnership.title}</span>{locale === "ro" && " (în engleză)"}
              </Link>
            </nav>
          )}
        </div>
      </article>
    </main>
  );
}
