import { Fragment } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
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
    newsletter: "Get our next journal entry and occasional updates from wherever God leads us.",
    subscribe: "Subscribe",
    newsletterHref: "/#stay-connected",
  },
  ro: {
    journal: "Jurnal",
    breadcrumb: "Fir de navigare",
    by: "De",
    reading: "min de lectură",
    aboutAuthor: "Despre autor",
    writtenBy: "Scris de",
    continueReading: "Continuă să citești",
    newsletter: "Primește următorul articol din jurnal și, din când în când, vești de acolo unde ne călăuzește Dumnezeu.",
    subscribe: "Abonează-te",
    newsletterHref: "/ro#stay-connected",
  },
} satisfies Record<JournalLocale, Record<string, string>>;

export function BlogArticle({ post, locale = "en", audioSrc }: { post: BlogPost; locale?: JournalLocale; audioSrc?: string }) {
  const labels = copy[locale];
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
          {locale === "en" && audioSrc && <div className={styles.listen}><ListenBar src={audioSrc} locale="en" /></div>}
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
                  const links = i === 0 ? post.references?.find((reference) => reference.paragraph === j)?.links : undefined;
                  return <p key={j}>{paragraph}{links?.length ? <> ({links.map((link, index) => <Fragment key={link.label}>{index > 0 && "; "}<a href={link.href}>{link.label}</a></Fragment>)})</> : null}</p>;
                })}
                {section.image && (
                  <figure><img src={section.image} alt={section.imageAlt ?? ""} loading="lazy" decoding="async" /></figure>
                )}
              </section>
            ))}
            {post.endLink && <p>{post.endLink.lead} <Link href={post.endLink.href}>{post.endLink.label}</Link>.</p>}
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

          <aside className={styles.newsletterCard} aria-label={locale === "ro" ? "Abonare la newsletter" : "Newsletter signup"}>
            <Mail className={styles.newsletterIcon} size={20} strokeWidth={1.7} aria-hidden="true" />
            <p>{labels.newsletter}</p>
            <Link href={labels.newsletterHref} className={styles.newsletterLink}>{labels.subscribe}</Link>
          </aside>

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
