import Link from "next/link";
import { getBlogPost, journalPath, type JournalLocale } from "@/lib/blog";
import article from "./blog-article.module.css";
import styles from "./partner-story-cards.module.css";

type PartnerStory = {
  slug?: string;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
};

export function PartnerStoryCards({ locale, stories }: { locale: JournalLocale; stories: PartnerStory[] }) {
  return (
    <ul className={styles.list}>
      {stories.map(({ slug, eyebrow, title, description, action }) => {
        const image = getBlogPost(slug ?? "why-were-keeping-a-journal", locale);
        return (
          <li key={title}>
            <Link href={journalPath(locale, slug)} className={`${article.readingCard} ${styles.card}`}>
              {image?.cover && <img className={article.readingThumb} src={image.cover} alt="" width={76} height={64}
                loading="lazy" decoding="async" style={image.coverPosition ? { objectPosition: image.coverPosition } : undefined} />}
              <div className={article.readingCopy}>
                <span className={styles.eyebrow}>{eyebrow}</span>
                <h3 className={`${article.readingTitle} ${styles.title}`}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <span className={article.readingLabel}>{action} <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
