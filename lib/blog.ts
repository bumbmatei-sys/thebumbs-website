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
  references?: { paragraph: number; links: { label: string; href: string }[] }[];
  endLink?: { lead: string; label: string; href: string };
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
export const partnershipSlug = "why-partners-not-donors";
const partnership: BlogPost = {
  slug: partnershipSlug,
  author,
  title: "Why Partners, Not Donors?",
  excerpt: "What a van, the story of David, and Paul’s letter to the Philippians teach us about sharing in the work of the gospel.",
  category: "Reflection",
  date: "December 6, 2026",
  dateISO: "2026-12-06",
  readingMinutes: 3,
  cover: "/images/journal/why-partners-shared-light.webp",
  coverAlt: "One candle passing its flame to another",
  coverPosition: "center",
  body: [{ paragraphs: [
    "Imagine Larisa and I run an orphanage. We have boxes of food ready to go, but no way to get them to the children. You hear about it and give the money for a van. We load the boxes and drive them over. The kids see us carry the food inside. They never see you. But without the van you helped buy, that food wouldn’t have reached them that day.",
    "So who brought the children their food? We drove the van, but we brought them the food together.",
    "When David went to rescue the families taken from Ziklag, some of his men stayed behind with the supplies. When he returned, he made sure those who stayed received the same share as those who fought.",
    "We believe that same principle applies today. Those who go and those who help send them share the same reward in heaven. God sees the person praying at home and the person giving quietly just as clearly as He sees the people standing in front of a crowd.",
    "Larisa and I don’t run an orphanage. But the same principle applies when we go to share the gospel. We might travel to different parts of the world, wherever God leads us. There, we get to tell people about Jesus and the love of the Father. Some may hear the gospel for the first time. Some may put their faith in Christ. They’ll see us, but they won’t see the people who prayed for them or helped make the trip possible. Without those partners, there are places we wouldn’t reach and people we wouldn’t get to tell about Jesus.",
    "That’s why we say partners. Paul thanked the Philippians for their partnership in the gospel. When they sent him practical help, he wanted them to know that the fruit of their giving wasn’t his alone. That’s how we see it, too. We’re grateful for every gift, but the point isn’t to invest in Matei and Larisa. It’s to invest in a shared vision: that people would hear the gospel, know the Father’s love, and learn to follow Jesus.",
  ] }],
  references: [
    { paragraph: 2, links: [{ label: "1 Samuel 30:9–10, 21–25", href: "https://www.bible.com/bible/59/1SA.30.ESV" }] },
    { paragraph: 5, links: [
      { label: "Philippians 1:5", href: "https://www.bible.com/bible/59/PHP.1.ESV" },
      { label: "Philippians 4:14–17", href: "https://www.bible.com/bible/59/PHP.4.ESV" },
    ] },
  ],
  endLink: { lead: "If you’d like to take part in that with us, here’s", label: "how to partner with us in prayer or through giving", href: "/partner" },
};
const partnershipRo: BlogPost = {
  ...partnership,
  title: "De ce parteneri, nu susținători?",
  excerpt: "Ce ne învață o dubă, povestea lui David și scrisoarea lui Pavel către filipeni despre cum luăm parte împreună la lucrarea Evangheliei.",
  category: "Reflecție",
  date: "6 decembrie 2026",
  coverAlt: "O lumânare o aprinde pe cealaltă",
  body: [{ paragraphs: [
    "Imaginați-vă că eu și Larisa avem grijă de un orfelinat. Avem cutii pline cu mâncare, dar nu avem cu ce să le ducem copiilor. Aflați de asta și ne dați banii pentru o dubă. Noi încărcăm cutiile și le ducem acolo. Copiii ne văd pe noi intrând cu mâncarea. Pe voi nu vă văd. Dar fără duba pe care ne-ați ajutat s-o cumpărăm, mâncarea n-ar fi ajuns la ei în ziua aceea.",
    "Atunci cine le-a dus copiilor mâncarea? Noi am condus duba, dar mâncarea le-am dus-o împreună.",
    "Când David a plecat să-i salveze pe cei luați prizonieri din Țiclag, o parte dintre oamenii lui au rămas să păzească proviziile. La întoarcere, David a avut grijă ca cei care au rămas în urmă să primească aceeași parte ca cei care au luptat.",
    "Credem că același lucru e valabil și astăzi. Cei care merg și cei care îi ajută să plece au parte de aceeași răsplată în cer. Dumnezeu îi vede la fel de bine pe cei care se roagă acasă sau dăruiesc fără să știe nimeni cum îi vede și pe cei care vorbesc în fața unei mulțimi.",
    "Eu și Larisa nu avem un orfelinat. Dar lucrurile stau la fel când mergem să vestim Evanghelia. S-ar putea să ajungem în diferite locuri din lume, oriunde ne va călăuzi Dumnezeu. Acolo le putem vorbi oamenilor despre Isus și despre dragostea Tatălui. Unii poate vor auzi Evanghelia pentru prima dată. Alții poate își vor pune credința în Hristos. Ne vor vedea pe noi, dar nu-i vor vedea pe cei care s-au rugat pentru ei sau ne-au ajutat să ajungem acolo. Fără acești parteneri, n-am ajunge în unele locuri și n-am avea ocazia să le vorbim unor oameni despre Isus.",
    "De aceea spunem parteneri. Pavel le-a mulțumit filipenilor pentru că au luat parte alături de el la lucrarea Evangheliei. Când l-au ajutat cu ce avea nevoie, a vrut ca ei să știe că au și ei parte de rodul acelei lucrări. Așa vedem și noi lucrurile. Suntem recunoscători pentru fiecare dar, dar nu despre noi doi e vorba. Împreună ne dorim același lucru: ca oamenii să audă Evanghelia, să cunoască dragostea Tatălui și să învețe să-L urmeze pe Isus.",
  ] }],
  references: [
    { paragraph: 2, links: [{ label: "1 Samuel 30:9–10, 21–25", href: "https://www.bible.com/ro/bible/191/1SA.30.VDC" }] },
    { paragraph: 5, links: [
      { label: "Filipeni 1:5", href: "https://www.bible.com/ro/bible/191/PHP.1.5.VDC" },
      { label: "Filipeni 4:14–17", href: "https://www.bible.com/ro/bible/191/PHP.4.14-17.VDC" },
    ] },
  ],
  endLink: { lead: "Dacă vreți să luați parte la lucrarea aceasta, puteți afla", label: "cum să ne fiți alături în rugăciune sau prin dărnicie", href: "/ro/partner" },
};
const posts: Record<JournalLocale, BlogPost[]> = {
  en: [partnership, {
    slug,
    author,
    title: "Why we’re keeping a journal",
    excerpt: "Why we’re writing down what Jesus is doing, what we’re learning, and what we don’t want to forget.",
    category: "Reflection",
    date: "November 30, 2026",
    dateISO,
    readingMinutes: 1,
    cover,
    coverPosition: "center 29%",
    coverAlt: "Matei and Larisa Bumb walking with an alpaca along a tree-lined path",
    body: [{ paragraphs: [
      "We want you to hear about the beautiful things Jesus is doing. When we see Him work in someone’s life, we want to tell the story so you can thank Him with us. That’s the first reason we’re keeping this journal.",
      "We’re writing it for ourselves too. Months or years from now, we’ll be able to come back to these pages and remember things we might otherwise forget. If we’re praying about something and don’t know how it will work out, it helps to read about a time when we didn’t know then either, and see how God took care of us. Remembering that gives us courage to trust Him with what’s in front of us now.",
      "We also want to share what the Lord is showing us. Sometimes it’s something we see in His Word that we hadn’t understood before. Other times it’s something we’re learning as we serve. We don’t have to wait until we’ve figured it all out to share what He’s already shown us.",
      "We hope what you read here helps you see Jesus more clearly and trust Him a little more.",
      "Matei & Larisa",
    ] }],
  }],
  ro: [partnershipRo, {
    slug,
    author,
    title: "De ce am început acest jurnal",
    excerpt: "De ce scriem despre ce face Isus, ce învățăm și ce nu vrem să uităm.",
    category: "Reflecție",
    date: "30 noiembrie 2026",
    dateISO,
    readingMinutes: 1,
    cover,
    coverPosition: "center 29%",
    coverAlt: "Matei și Larisa Bumb la plimbare cu o alpaca, pe o alee mărginită de copaci",
    body: [{ paragraphs: [
      "Vrem să auziți despre lucrurile frumoase pe care le face Isus. Când Îl vedem lucrând în viața cuiva, vrem să vă povestim și vouă, ca să-I puteți mulțumi împreună cu noi. Acesta e primul motiv pentru care ținem acest jurnal.",
      "Îl scriem și pentru noi. Peste câteva luni sau peste câțiva ani, ne vom putea întoarce la aceste pagini și ne vom aminti lucruri pe care altfel le-am uita. Când ne rugăm pentru ceva și nu știm cum se va rezolva, ne ajută să citim despre o vreme când nici atunci nu știam cum vor ieși lucrurile și să vedem cum a avut Dumnezeu grijă de noi. Asta ne dă curaj să ne încredem în El pentru ce avem acum înaintea noastră.",
      "Vrem să împărtășim și ce ne arată Domnul. Uneori înțelegem ceva din Cuvântul Lui pe care înainte nu-l înțelegeam. Alteori e ceva ce învățăm în timp ce slujim. Nu trebuie să așteptăm până le înțelegem pe toate ca să împărtășim ce ne-a arătat deja.",
      "Sperăm ca ce citiți aici să vă ajute să-L vedeți mai clar pe Isus și să vă încredeți în El puțin mai mult.",
      "Matei și Larisa",
    ] }],
  }],
};

export const getBlogPosts = (locale: JournalLocale) => posts[locale];
export const getBlogPost = (slug: string, locale: JournalLocale) => getBlogPosts(locale).find(post => post.slug === slug);
export const journalPath = (locale: JournalLocale, slug?: string) => `${locale === "ro" ? "/ro" : ""}/journal${slug ? `/${slug}` : ""}`;
