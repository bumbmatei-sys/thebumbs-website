import { Fragment } from "react";
import Link from "next/link";
import { JournalNewsletterCard } from "./journal-newsletter-card";
import { getBlogPost, getBlogPosts, journalPath, partnershipSlug, type BlogPost, type JournalLocale } from "@/lib/blog";
import { ListenBar } from "./listen-bar";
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



  },
  ro: {
    journal: "Jurnal",
    breadcrumb: "Fir de navigare",
    by: "De",
    reading: "min de lectură",
    aboutAuthor: "Despre autor",
    writtenBy: "Scris de",
    continueReading: "Continuă să citești",



  },
} satisfies Record<JournalLocale, Record<string, string>>;

export function BlogArticle({ post, locale = "en", audioSrc }: { post: BlogPost; locale?: JournalLocale; audioSrc?: string }) {
  const labels = copy[locale];
  // Editors can break up one text-only section per article; otherwise keep the signup at the end.
  const newsletterSection = post.body.findIndex((section) => !section.image && Number.isInteger(section.newsletterAfterParagraph) && (section.newsletterAfterParagraph ?? -1) >= 0 && (section.newsletterAfterParagraph ?? -1) < section.paragraphs.length);
  const nextLocale = getBlogPost(partnershipSlug, locale) ? locale : "en";
  const next = (post.slug !== partnershipSlug ? getBlogPost(partnershipSlug, nextLocale) : undefined)
    ?? getBlogPosts(locale).find((candidate) => candidate.slug !== post.slug);
  const cardLocale = next?.slug === partnershipSlug ? nextLocale : locale;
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
          {post.subtitle && <p className={styles.subtitle}>{post.subtitle}</p>}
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
          {audioSrc && <div className={styles.listen}><ListenBar src={audioSrc} locale={locale} ariaLabel={locale === "ro" ? "Comenzi audio pentru narațiunea în engleză" : undefined} /></div>}
          <div className={styles.prose}>
            {post.body.map((section, i) => (
              <section key={i}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.paragraphs.map((paragraph, j) => {
                  const partnerAnchor = locale === "ro" ? "parteneri în lucrarea pe care Dumnezeu ne-a pus-o pe inimă" : "partners in what God has put on our hearts";
                  const partnerIndex = post.slug === "beyond-the-past-redeemed-by-love" && next
                    ? paragraph.indexOf(partnerAnchor)
                    : -1;
                  if (partnerIndex !== -1 && next) {
                    return <p key={j}>{paragraph.slice(0, partnerIndex)}<Link href={journalPath(nextLocale, next.slug)}>{partnerAnchor}</Link>{paragraph.slice(partnerIndex + partnerAnchor.length)}</p>;
                  }
                  const quote = section.quotes?.find((entry) => entry.paragraph === j);
                  if (quote) {
                    return <figure className={styles.scripture} key={j}>
                      <blockquote><p>{paragraph}</p></blockquote>
                      <figcaption><a href={quote.href}>{quote.label}</a>{quote.note && <> ({quote.note})</>}</figcaption>
                    </figure>;
                  }
                  const links = post.references?.find((reference) => (reference.section ?? 0) === i && reference.paragraph === j)?.links;
                  return <Fragment key={j}><p>{paragraph}{links?.length ? <> ({links.map((link, index) => <Fragment key={link.label}>{index > 0 && "; "}<a href={link.href}>{link.label}</a></Fragment>)})</> : null}</p>{i === newsletterSection && j === section.newsletterAfterParagraph && <JournalNewsletterCard locale={locale} />}</Fragment>;
                })}
                {section.image && (
                  <figure className={section.imagePortrait ? styles.portraitFigure : undefined}><img src={section.image} alt={section.imageAlt ?? ""} loading="lazy" decoding="async" /></figure>
                )}
              </section>
            ))}
            {post.endLink && <p>{post.endLink.lead && `${post.endLink.lead} `}<Link href={post.endLink.href}>{post.endLink.label}</Link>{post.endLink.lead && "."}</p>}
          </div>

          {next && <nav className={styles.continueReading} aria-label={labels.continueReading}>
            <Link href={journalPath(cardLocale, next.slug)} hrefLang={cardLocale} className={styles.readingCard}>
              <img className={styles.readingThumb} src={next.cover} alt="" width={76} height={64} loading="lazy" decoding="async"
                style={next.coverPosition ? { objectPosition: next.coverPosition } : undefined} />
              <span className={styles.readingCopy}>
                <span className={styles.readingTitle} lang={cardLocale}>{next.title}</span>
                <span className={styles.readingLabel}>{labels.continueReading}{locale === "ro" && cardLocale === "en" && " (în engleză)"}</span>
              </span>
            </Link>
          </nav>}

          {newsletterSection === -1 && <JournalNewsletterCard locale={locale} />}

          <div className={styles.articleEnd}>
            <aside className={styles.author} aria-label={labels.aboutAuthor}>
              <img src={post.author.portrait} alt="" width={56} height={56} loading="lazy" decoding="async" />
              <div>
                <p className={styles.kicker}>{labels.writtenBy}</p>
                <p className={styles.authorName}>{post.author.name}</p>
              </div>
            </aside>
            <JournalShareBar url={canonical} title={post.title} locale={locale} />
          </div>

        </div>
      </article>
    </main>
  );
}
