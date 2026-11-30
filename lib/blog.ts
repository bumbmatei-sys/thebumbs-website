/** Only approved stories appear in the exported Journal. */
export type JournalLocale = "en" | "ro";
export type BlogAuthor = { name: string; avatar: string; portrait: string };
export type BlogPost = {
  author: BlogAuthor;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  dateISO: string;
  readingMinutes: number;
  cover: string;
  coverAlt: string;
  coverPosition?: string;
  body: { heading?: string; paragraphs: string[]; image?: string; imageAlt?: string }[];
};

const author = {
  name: "Matei Bumb",
  avatar: "/images/journal/matei-96.webp",
  portrait: "/images/journal/matei.webp",
} satisfies BlogAuthor;

const slug = "why-were-keeping-a-journal";
const cover = "/images/journal/why-we-keep-a-journal.webp";
const dateISO = "2026-11-30";
const posts: Record<JournalLocale, BlogPost[]> = {
  en: [{
    slug,
    author,
    title: "Why we’re keeping a journal",
    excerpt: "What stayed with us after Thailand, and why we want to share what God is teaching us along the way.",
    category: "Reflection",
    date: "November 30, 2026",
    dateISO,
    readingMinutes: 1,
    cover,
    coverPosition: "center 29%",
    coverAlt: "Matei and Larisa Bumb walking with an alpaca along a tree-lined path",
    body: [{ paragraphs: [
      "When we went to Thailand in 2025, we went to preach the Gospel. One of the things that stayed with us was seeing local pastors come together. It reminded us that when an outreach ends, the work of walking with people and helping them follow Jesus is just beginning.",
      "That’s why we’re keeping this journal. We want to share what we’re seeing and learning as we go, from moments on the mission field to the quieter lessons God teaches us in between.",
      "We’ll tell you where we’ve been and what we’re praying about next. But more than anything, we want these stories to point to Jesus. He’s the reason we go, and He’s the one we want people to know.",
      "Matei & Larisa",
    ] }],
  }],
  ro: [{
    slug,
    author,
    title: "De ce am început acest jurnal",
    excerpt: "Ce ne-a rămas în inimă după Thailanda și de ce vrem să împărtășim ce ne învață Dumnezeu pe parcurs.",
    category: "Reflecție",
    date: "30 noiembrie 2026",
    dateISO,
    readingMinutes: 1,
    cover,
    coverPosition: "center 29%",
    coverAlt: "Matei și Larisa Bumb la plimbare cu o alpaca, pe o alee mărginită de copaci",
    body: [{ paragraphs: [
      "În 2025 am mers în Thailanda să vestim Evanghelia. Unul dintre lucrurile care ne-au rămas în inimă a fost să-i vedem pe pastorii locali uniți. Asta ne-a amintit că, atunci când se încheie o evanghelizare, abia începe lucrarea de a le fi alături oamenilor și de a-i ajuta să-L urmeze pe Isus.",
      "De aceea am început acest jurnal. Vrem să împărtășim ce vedem și ce învățăm pe parcurs, de la momentele de pe câmpul de misiune până la lecțiile pe care Dumnezeu ni le dă în perioadele mai liniștite.",
      "Vă vom povesti pe unde am fost și pentru ce ne rugăm în perioada care urmează. Dar, mai presus de toate, vrem ca aceste povești să îndrepte privirile spre Isus. El este motivul pentru care mergem și pe El vrem ca oamenii să-L cunoască.",
      "Matei și Larisa",
    ] }],
  }],
};

export const getBlogPosts = (locale: JournalLocale) => posts[locale];
export const getBlogPost = (slug: string, locale: JournalLocale) => getBlogPosts(locale).find(post => post.slug === slug);
export const journalPath = (locale: JournalLocale, slug?: string) => `${locale === "ro" ? "/ro" : ""}/journal${slug ? `/${slug}` : ""}`;
