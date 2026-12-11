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
  body: { heading?: string; paragraphs: string[]; image?: string; imageAlt?: string; imagePortrait?: boolean; newsletterAfterParagraph?: number }[];
};

const author = {
  name: "Matei Bumb",
  avatar: "/images/journal/matei-96.webp",
  portrait: "/images/journal/matei.webp",
} satisfies BlogAuthor;

const slug = "why-were-keeping-a-journal";
const cover = "/images/journal/why-we-keep-a-journal-filmstrip-black.webp";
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
    "When you partner with us, you’re not just supporting us. You’re helping bring the gospel to people who have never heard it, and you share in the eternal reward of that work.",
    "Jesus said the gospel of the Kingdom would be proclaimed to all nations, and then the end would come. Peter speaks of waiting for and hastening the day of God.",
    "That’s why we don’t want to simply wait for Jesus to return. We want to do our part by bringing the gospel where it hasn’t yet reached.",
  ] }],
  references: [
    { paragraph: 2, links: [{ label: "1 Samuel 30:9–10, 21–25", href: "https://www.bible.com/bible/59/1SA.30.ESV" }] },
    { paragraph: 5, links: [
      { label: "Philippians 1:5", href: "https://www.bible.com/bible/59/PHP.1.ESV" },
      { label: "Philippians 4:14–17", href: "https://www.bible.com/bible/59/PHP.4.ESV" },
    ] },
    { paragraph: 7, links: [
      { label: "Matthew 24:14", href: "https://www.bible.com/bible/59/MAT.24.14.ESV" },
      { label: "2 Peter 3:11–12", href: "https://www.bible.com/bible/59/2PE.3.11-12.ESV" },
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
    "Când deveniți partenerii noștri, nu ne susțineți doar pe noi. Ajutați ca Evanghelia să ajungă la oameni care nu au mai auzit-o niciodată și aveți și voi parte de răsplata veșnică a acestei lucrări.",
    "Isus a spus că Evanghelia Împărăției va fi vestită tuturor neamurilor și că apoi va veni sfârșitul. Petru vorbește despre așteptarea și grăbirea zilei lui Dumnezeu.",
    "De aceea nu vrem să stăm pur și simplu să așteptăm revenirea lui Isus. Vrem să ne facem partea, ducând Evanghelia acolo unde încă n-a ajuns.",
  ] }],
  references: [
    { paragraph: 2, links: [{ label: "1 Samuel 30:9–10, 21–25", href: "https://www.bible.com/ro/bible/191/1SA.30.VDC" }] },
    { paragraph: 5, links: [
      { label: "Filipeni 1:5", href: "https://www.bible.com/ro/bible/191/PHP.1.5.VDC" },
      { label: "Filipeni 4:14–17", href: "https://www.bible.com/ro/bible/191/PHP.4.14-17.VDC" },
    ] },
    { paragraph: 7, links: [
      { label: "Matei 24:14", href: "https://www.bible.com/ro/bible/191/MAT.24.14.VDC" },
      { label: "2 Petru 3:11–12", href: "https://www.bible.com/ro/bible/191/2PE.3.11-12.VDC" },
    ] },
  ],
  endLink: { lead: "Dacă vreți să luați parte la lucrarea aceasta, puteți afla", label: "cum să ne fiți alături în rugăciune sau prin dărnicie", href: "/ro/partner" },
};
const posts: Record<JournalLocale, BlogPost[]> = {
  en: [{ ...{
  "slug": "when-jesus-is-worth-everything",
  "dateISO": "2025-11-23",
  "readingMinutes": 5,
  "cover": "/images/journal/thailand/cover.webp",
  "coverPosition": "center 74%",
  "title": "When Jesus Is Worth Everything: Our Thailand Experience",
  "excerpt": "Approximately 5,000 people said yes to Jesus in Chiang Rai. Our experience of the worth of Christ, the unity of His Church and the Father's goodness.",
  "category": "Ministry",
  "date": "November 2025",
  "coverAlt": "A large crowd gathered at night under stage lights in Chiang Rai",
  "body": [
    {
      "paragraphs": [
        "What makes Jesus so precious that someone would risk losing everything to follow Him?",
        "During our time in Thailand, we witnessed people who had never heard the name of Jesus crying out to Him to be saved.",
        "For some, accepting Jesus could mean rejection by their families, losing relationships or even putting their lives at risk.",
        "Yet they chose Him.",
        "They considered Jesus more precious than what following Him might cost them.",
        "This is something we will carry in our hearts for a long time."
      ],
      "image": "/images/journal/thailand/evening-crowd.webp",
      "imageAlt": "People with raised hands in the crowd at the evening gathering",
      "imagePortrait": true
    },
    {
      "heading": "When God opens a door",
      "paragraphs": [
        "At the beginning of 2025, more than 3,000 Thai pastors and Christian leaders from different denominations gathered with one common purpose: to preach the Gospel.",
        "Christ for all Nations, together with Harvest Fields International, had invested in over 70 evangelistic trucks equipped with everything necessary to bring the Gospel to communities throughout Thailand.",
        "Teams of evangelists spent the year preaching in schools, universities, shopping centers and wherever opportunities arose.",
        "By the time we arrived, more than 40,000 decisions for Christ had been reported.",
        "As students at the Christ for all Nations School of Ministry, we had the privilege of joining a team serving at the first of 24 planned evangelistic crusades.",
        "In a predominantly Buddhist nation, doors had opened for the Gospel in remarkable ways.",
        "The event had received government approval and was even being promoted on national television.",
        "We were grateful to become part of what the Lord was already doing."
      ]
    },
    {
      "heading": "People as far as the eye could see",
      "paragraphs": [
        "On November 20, after traveling through China and Bangkok, we arrived in Chiang Rai.",
        "That same evening, we went to the local bazaar to preach the Gospel and invite people to the crusade.",
        "The following morning, we began preparing the event grounds, arranging chairs, organizing discipleship materials, preparing food and praying.",
        "Throughout the crusade, we served wherever we were needed, from hospitality and security to evangelism and prayer.",
        "Larisa even spent a considerable amount of time counting around 2,000 registration tickets!"
      ],
      "image": "/images/journal/thailand/handouts.webp",
      "imageAlt": "A hand holding a Thai-language booklet over a bag of copies",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "What we particularly appreciated was the intentionality behind the follow-up process.",
        "Those who responded to the Gospel had their registration details collected so local churches could contact them and help them grow in Christ.",
        "The purpose was not simply to fill a field with people, but to see disciples made."
      ],
      "image": "/images/journal/thailand/next-steps-booklet.webp",
      "imageAlt": "A Thai-language booklet with a tree and its roots on the cover",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "That evening, thousands gathered.",
        "People as far as our eyes could see, each one personally known and deeply loved by the Father."
      ],
      "image": "/images/journal/thailand/raised-hands.webp",
      "imageAlt": "People raising their hands at the evening gathering",
      "imagePortrait": true
    },
    {
      "heading": "When Jesus becomes worth everything",
      "paragraphs": [
        "Throughout the crusade, approximately 5,000 people said yes to Jesus.",
        "But what deeply impacted us was not simply the number of people responding to the Gospel, but the seriousness of their decision.",
        "Many came from families that had followed Buddhism for generations."
      ],
      "image": "/images/journal/thailand/evening-attendee.webp",
      "imageAlt": "A man wearing a cap amid the crowd under the lights",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "For some, choosing Christ meant risking everything familiar to them.",
        "And yet, there they stood, crying out to Jesus.",
        "Some had never heard His name before, but were now calling upon Him as their Lord and Savior.",
        "It challenged us personally."
      ],
      "image": "/images/journal/thailand/crowd-booklet.webp",
      "imageAlt": "A woman holding a booklet among the people in the crowd",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "How easily can we, who have the freedom to worship Jesus, sometimes take that privilege for granted?",
        "Watching these people respond to the Gospel reminded us of the words of Paul:",
        "“I consider everything a loss because of the surpassing worth of knowing Christ Jesus my Lord.” — Philippians 3:8",
        "Jesus Himself is the treasure."
      ],
      "image": "/images/journal/thailand/prayer-together.webp",
      "imageAlt": "Two women standing close together in the crowd",
      "imagePortrait": true
    },
    {
      "heading": "A true and living God",
      "paragraphs": [
        "Throughout the crusade, we witnessed and heard numerous testimonies of people who attributed their healing to Jesus.",
        "One woman testified that her hearing had been restored after experiencing significant hearing loss for twenty years.",
        "We also saw a man walking without the wheelchair he had previously depended on.",
        "But one testimony particularly stayed with Larisa.",
        "A woman diagnosed with a six-centimeter tumor had regularly experienced bleeding.",
        "During prayer, she felt a lightness throughout her body and subsequently discovered that the bleeding had stopped.",
        "The following day, she returned with her daughter and medical documents describing her condition.",
        "Filled with joy, she told Larisa:",
        "“Jesus healed me. I tell you, I told Thailand, and you tell others so everyone knows how happy I am and what God did for me.”",
        "On November 23, she confirmed that the bleeding still had not returned.",
        "What a privilege to witness her joy and hear her desire for others to know Jesus.",
        "He is not merely someone we read about in Scripture.",
        "He is alive."
      ]
    },
    {
      "heading": "When the Church becomes one",
      "paragraphs": [
        "On Saturday morning, more than forty pastors gathered to pray for unity within the Church.",
        "Pastors who had previously opposed the evangelistic event and other churches arrived unexpectedly."
      ],
      "image": "/images/journal/thailand/gathering-room.webp",
      "imageAlt": "A group standing together in a hall with red chairs"
    },
    {
      "paragraphs": [
        "They confessed, reconciled and prayed for one another.",
        "The presence of the Holy Spirit was so beautiful and tangible."
      ],
      "image": "/images/journal/thailand/kneeling-prayer.webp",
      "imageAlt": "People kneeling in prayer on the floor of a hall",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "We were reminded of Jesus' prayer in John 17, that His followers would be one so that the world might believe that the Father had sent Him.",
        "Our unity is not found in belonging to the same denomination, but in belonging to the same Christ.",
        "What a beautiful picture of what Heaven will look like."
      ]
    },
    {
      "heading": "Beyond the borders of Thailand",
      "paragraphs": [
        "On Sunday, our team traveled to the Golden Triangle, where Thailand, Myanmar and Laos meet.",
        "We were not there simply to visit.",
        "As we traveled along the Mekong River, we worshipped and interceded, asking the Lord to open doors for the Gospel in these neighboring nations.",
        "No nation is beyond His reach."
      ],
      "image": "/images/journal/thailand/weaving.webp",
      "imageAlt": "A woman working at a loom",
      "imagePortrait": true
    },
    {
      "heading": "The goodness of our Father",
      "paragraphs": [
        "Throughout our journey, the Lord continually reminded us of His goodness.",
        "Even on our way home, when a visa-related issue prevented us from boarding our flight, we experienced His provision.",
        "Within minutes of asking our team to pray, someone sent us the money needed to purchase new tickets.",
        "Another team member shared that the Holy Spirit had already led her to intercede for people traveling home that day.",
        "The Father had been working before we even knew we needed help.",
        "From beginning to end, Thailand was a reminder of how good our Father is and how wonderful it is to walk with Him."
      ]
    },
    {
      "heading": "The Great Commission. Together.",
      "paragraphs": [
        "To everyone who partnered with us through prayer, generosity and encouragement, thank you.",
        "Through your partnership, you became part of bringing the Gospel to people who had never heard the name of Jesus.",
        "We returned from Thailand with a deeper appreciation of the privilege of knowing Christ and making Him known.",
        "He is alive.",
        "He is good.",
        "And He is worthy of everything.",
        "All glory belongs to Jesus.",
        "With love,",
        "Matei & Larisa"
      ]
    }
  ]
}, author }, { ...{
  "slug": "beyond-the-past-redeemed-by-love",
  "dateISO": "2026-12-06",
  "readingMinutes": 4,
  "cover": "/images/journal/teen-challenge/cover.webp",
  "coverPosition": "center 66%",
  "title": "Redeemed by Love: Two Weeks at Teen Challenge",
  "excerpt": "Two weeks on a farm near the Dutch border, discovering the Father's redeeming love through everyday discipleship.",
  "category": "Ministry",
  "date": "December 6, 2026",
  "coverAlt": "A group standing together beside a canal",
  "body": [
    {
      "paragraphs": [
        "“Accepting Jesus is not the finish line. It’s the starting line.”",
        "That’s what we told a young man one evening who hadn’t yet given his life to Jesus. We shared how Jesus had changed our lives. Whether we’re facing addiction, anxiety, depression, or the weight of our past, we don’t have to carry it alone. Jesus invites us to find rest in him and begin a new life with him.",
        "We wanted him to know that we were made for fellowship with God. The Gospel isn’t just about leaving an old life behind; it’s about discovering what life with Jesus can be."
      ]
    },
    {
      "paragraphs": [
        "As a teenager, Larisa read Run Baby Run by Nicky Cruz. His story gave her a desire to help people struggling with addiction.",
        "During our last semester in Frankfurt, Larisa asked Teen Challenge if she could volunteer nearby. At first, there wasn’t an opening. But not long after, the team got back in touch. They felt the Holy Spirit was leading them to invite both of us to serve at their farm near the Dutch border. We prayed about it and both felt God was leading us there."
      ],
      "heading": "How we ended up on the farm",
      "image": "/images/journal/teen-challenge/farm-selfie.webp",
      "imageAlt": "Three people smiling for a selfie outside a brick farm building"
    },
    {
      "paragraphs": [
        "There were horses, chickens, and pigs on the farm. Every morning started with breakfast at eight, followed by Bible study. When we led the studies, we talked about the Father’s love and how it shows up even in Old Testament stories that are easy to misunderstand. We also talked about prayer and how to notice God’s presence in everyday life.",
        "We wanted the men to know that the Father isn’t distant or reluctant to love them. If you want to know what his heart is like, look at Jesus."
      ],
      "heading": "Following Jesus in everyday life",
      "image": "/images/journal/teen-challenge/board.webp",
      "imageAlt": "Someone writing on a flip chart headed Freiheit, the German word for freedom"
    },
    {
      "paragraphs": [
        "Afterward, we worked alongside the men. We raked leaves, put up an owl box, assembled a lawn tractor, and gathered natural Christmas decorations in the woods. We worked with wood, baked cookies to give away.",
        "We ate together and worked side by side. On some evenings, we ended the day singing and praying together."
      ],
      "image": "/images/journal/teen-challenge/workshop-solo.webp",
      "imageAlt": "A man in a light jacket and cap working at a bench in the farm workshop"
    },
    {
      "paragraphs": [
        "The men didn’t just want to know about Jesus. They wanted to know him personally. Some of our best conversations happened not during Bible study, but in the kitchen or while we worked.",
        "It reminded us that discipleship doesn’t always look like a lesson. Sometimes it looks like putting a lawn tractor together or stopping long enough to really listen to someone."
      ]
    },
    {
      "paragraphs": [
        "When we asked God how to serve the men, we both felt the Holy Spirit leading us toward one-on-one conversations.",
        "After one Bible study, Matei asked who wanted to experience the Father’s love for themselves. Most of the men responded, and he prayed with each of them individually. Some cried. We hugged, and we saw how deeply God’s love touched them."
      ],
      "heading": "Experiencing the Father’s love",
      "image": "/images/journal/teen-challenge/hug.webp",
      "imageAlt": "Two people embracing indoors"
    },
    {
      "paragraphs": [
        "Later, a man asked Larisa in the kitchen how we’d come to know the Father that way. He’d never heard anyone speak about God’s love like that before.",
        "“There’s nothing special about us,” Larisa told him. “We just want to know Jesus more.” She encouraged him to open his Bible, seek God for himself, and ask the Holy Spirit to show him what the Father is like.",
        "Another young man asked Matei to pray with him. Afterward, he said it felt as though a burden had been lifted. He said he felt lighter and full of life and light.",
        "During our evenings of worship and prayer, the Holy Spirit also gave us words of encouragement and prophetic words. The men told us how closely those words spoke to what they were going through. It reminded us how well the Father knows each of his children, even the parts of their stories no one else sees."
      ]
    },
    {
      "paragraphs": [
        "The farm felt like a family. There was structure and mutual respect, but the leaders didn’t place themselves above the men. They ate and worked alongside them, bought coffee for everyone, and made time for a hug. One leader had gone through the program himself. Now he helps people facing some of the same struggles. He received grace, and he helps others discover that same grace in Jesus.",
        "Jesus came not to be served, but to serve. We saw what that looks like in the way the team treated people when no one was watching.",
        "Matei was reminded that God looks at the heart. Larisa was reminded how precious each person is to Jesus. Others might see the addiction or the mistakes first. Jesus sees the person. No one’s past puts them beyond his reach.",
        "“People look at the outward appearance, but the LORD looks at the heart.” (1 Samuel 16:7)",
        "We learned something practical, too. The men don’t use personal phones or computers during the program. When we started putting our own phones away more often, we found more time to talk, pray, and be present with each other.",
        "It’s easy to miss how much room there is in a day for a real conversation until you put the screen down."
      ],
      "heading": "What we took home",
      "newsletterAfterParagraph": 3
    },
    {
      "paragraphs": [
        "Your prayers, generosity, and encouragement made it possible for us to spend those two weeks with the men. You’re partners in what God has put on our hearts, and you share in what Jesus is doing there.",
        "Your partnership helps more people hear the Gospel, and we’re grateful we get to serve Jesus together. Thank you for walking alongside us.",
        "“Everyone who calls on the name of the Lord will be saved.” (Romans 10:13)",
        "All glory belongs to Jesus.",
        "With love,  ",
        "Matei & Larisa"
      ],
      "heading": "Thank you for serving with us",
      "image": "/images/journal/teen-challenge/christmas.webp",
      "imageAlt": "A group standing in front of a Christmas tree"
    }
  ]
}, author }, partnership, {
    slug,
    author,
    title: "Why we’re keeping a journal",
    excerpt: "Why we’re writing down what Jesus is doing, what we’re learning, and what we don’t want to forget.",
    category: "Reflection",
    date: "November 30, 2026",
    dateISO,
    readingMinutes: 1,
    cover,
    coverPosition: "center",
    coverAlt: "Illustrated filmstrip showing a winding road, two travelers, and a warmly lit doorway",
    body: [{ paragraphs: [
      "We want you to hear about the beautiful things Jesus is doing. When we see Him work in someone’s life, we want to tell the story so you can thank Him with us. That’s the first reason we’re keeping this journal.",
      "We’re writing it for ourselves too. Months or years from now, we’ll be able to come back to these pages and remember things we might otherwise forget. If we’re praying about something and don’t know how it will work out, it helps to read about a time when we didn’t know then either, and see how God took care of us. Remembering that gives us courage to trust Him with what’s in front of us now.",
      "We also want to share what the Lord is showing us. Sometimes it’s something we see in His Word that we hadn’t understood before. Other times it’s something we’re learning as we serve. We don’t have to wait until we’ve figured it all out to share what He’s already shown us.",
      "We hope what you read here helps you see Jesus more clearly and trust Him a little more.",
      "Matei & Larisa",
    ] }],
  }],
  ro: [{ ...{
  "slug": "when-jesus-is-worth-everything",
  "dateISO": "2025-11-23",
  "readingMinutes": 5,
  "cover": "/images/journal/thailand/cover.webp",
  "coverPosition": "center 74%",
  "title": "Când Isus merită totul: Experiența noastră în Thailanda",
  "excerpt": "Aproximativ 5.000 de oameni I-au spus da lui Isus în Chiang Rai. Despre valoarea lui Hristos, unitatea Bisericii și bunătatea Tatălui.",
  "category": "Slujire",
  "date": "noiembrie 2025",
  "coverAlt": "O mulțime adunată seara, sub luminile scenei, la Chiang Rai",
  "body": [
    {
      "paragraphs": [
        "Ce Îl face pe Isus atât de prețios încât cineva ar fi gata să riște să piardă totul pentru a-L urma?",
        "În timpul petrecut în Thailanda, am văzut oameni care nu mai auziseră niciodată Numele lui Isus strigând către El să-i mântuiască.",
        "Pentru unii, a-L primi pe Isus putea însemna respingerea din partea familiei, pierderea unor relații sau chiar punerea vieții în pericol.",
        "Și totuși, L-au ales pe El.",
        "Isus era pentru ei mai prețios decât orice i-ar fi putut costa decizia de a-L urma.",
        "Vom purta această imagine în inimile noastre multă vreme."
      ],
      "image": "/images/journal/thailand/evening-crowd.webp",
      "imageAlt": "Oameni cu mâinile ridicate, în mulțimea de la întâlnirea de seară",
      "imagePortrait": true
    },
    {
      "heading": "Când Dumnezeu deschide o ușă",
      "paragraphs": [
        "La începutul anului 2025, peste 3.000 de pastori și lideri creștini thailandezi din diferite denominațiuni s-au adunat cu un singur scop: vestirea Evangheliei.",
        "Christ for all Nations, împreună cu Harvest Fields International, au investit în peste 70 de camioane de evanghelizare, echipate cu tot ce era necesar pentru a duce Evanghelia în comunitățile din Thailanda.",
        "Echipele de evangheliști au petrecut anul predicând în școli, universități, centre comerciale și oriunde se ivea o ocazie.",
        "Până la sosirea noastră, fuseseră raportate peste 40.000 de decizii pentru Hristos.",
        "Ca studenți la School of Ministry din cadrul Christ for all Nations, am avut privilegiul de a ne alătura echipei care slujea la prima dintre cele 24 de campanii de evanghelizare planificate.",
        "Într-o țară predominant budistă, se deschiseseră uși pentru Evanghelie într-un mod remarcabil.",
        "Evenimentul primise aprobarea guvernului și era promovat chiar și la televiziunea națională.",
        "Eram recunoscători că puteam lua parte la ceea ce Domnul făcea deja."
      ]
    },
    {
      "heading": "Oameni cât vedeai cu ochii",
      "paragraphs": [
        "Pe 20 noiembrie, după ce am călătorit prin China și Bangkok, am ajuns în Chiang Rai.",
        "Chiar în acea seară, am mers în bazarul local să vestim Evanghelia și să invităm oamenii la campania de evanghelizare.",
        "În dimineața următoare, am început să pregătim locul evenimentului, să aranjăm scaunele, să organizăm materialele pentru ucenicizare, să pregătim mâncarea și să ne rugăm.",
        "Pe parcursul campaniei, am slujit oriunde era nevoie, de la ospitalitate și securitate până la evanghelizare și rugăciune.",
        "Larisa chiar a petrecut o bună parte din timp numărând aproximativ 2.000 de tichete de înregistrare!"
      ],
      "image": "/images/journal/thailand/handouts.webp",
      "imageAlt": "O mână ținând o broșură în limba thailandeză deasupra unei sacoșe cu exemplare",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "Am apreciat în mod deosebit grija cu care era organizată ucenicizarea celor care răspundeau Evangheliei.",
        "Datele lor de înregistrare erau colectate pentru ca bisericile locale să îi poată contacta și ajuta să crească în Hristos.",
        "Scopul nu era doar să umplem un câmp cu oameni, ci să facem ucenici."
      ],
      "image": "/images/journal/thailand/next-steps-booklet.webp",
      "imageAlt": "O broșură în limba thailandeză, cu un copac și rădăcinile sale pe copertă",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "În acea seară s-au adunat mii de oameni.",
        "Oameni cât vedeai cu ochii, fiecare cunoscut personal și iubit profund de Tatăl Ceresc."
      ],
      "image": "/images/journal/thailand/raised-hands.webp",
      "imageAlt": "Oameni ridicând mâinile la întâlnirea de seară",
      "imagePortrait": true
    },
    {
      "heading": "Când Isus merită totul",
      "paragraphs": [
        "Pe parcursul campaniei, aproximativ 5.000 de oameni I-au spus da lui Isus.",
        "Dar ceea ce ne-a marcat profund nu a fost doar numărul celor care au răspuns Evangheliei, ci seriozitatea deciziei lor.",
        "Mulți proveneau din familii care practicaseră budismul de generații."
      ],
      "image": "/images/journal/thailand/evening-attendee.webp",
      "imageAlt": "Un bărbat cu șapcă în mijlocul mulțimii, sub luminile evenimentului",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "Pentru unii, a-L alege pe Hristos însemna să riște să piardă tot ce le era familiar.",
        "Și totuși, erau acolo, strigând către Isus.",
        "Unii nu mai auziseră niciodată Numele Lui, dar acum Îl chemau ca Domn și Mântuitor.",
        "Acest lucru ne-a provocat și pe noi personal."
      ],
      "image": "/images/journal/thailand/crowd-booklet.webp",
      "imageAlt": "O femeie ținând o broșură în mijlocul mulțimii",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "Cât de ușor putem ajunge noi, cei care avem libertatea de a ne închina lui Isus, să nu mai prețuim acest privilegiu?",
        "Privindu-i cum răspundeau Evangheliei, ne-am amintit de cuvintele lui Pavel:",
        "„Privesc toate aceste lucruri ca o pierdere, față de prețul nespus de mare al cunoașterii lui Hristos Isus, Domnul meu.” — Filipeni 3:8",
        "Isus Însuși este comoara."
      ],
      "image": "/images/journal/thailand/prayer-together.webp",
      "imageAlt": "Două femei stând una lângă alta în mulțime",
      "imagePortrait": true
    },
    {
      "heading": "Un Dumnezeu viu și adevărat",
      "paragraphs": [
        "Pe parcursul campaniei, am fost martori și am auzit numeroase mărturii ale unor oameni care Îi atribuiau lui Isus vindecarea lor.",
        "O femeie a mărturisit că și-a recăpătat auzul după douăzeci de ani în care avusese probleme grave de auz.",
        "Am văzut și un bărbat mergând fără scaunul cu rotile de care depinsese înainte.",
        "Dar o mărturie i-a rămas în mod deosebit în inimă Larisei.",
        "O femeie diagnosticată cu o tumoare de șase centimetri se confrunta frecvent cu sângerări.",
        "În timpul rugăciunii, a simțit o ușurare în tot trupul, iar apoi a descoperit că sângerarea se oprise.",
        "În ziua următoare, s-a întors împreună cu fiica ei și cu documentele medicale care descriau afecțiunea sa.",
        "Plină de bucurie, i-a spus Larisei:",
        "„Isus m-a vindecat, îți zic ție, i-am zis Thailandei, și tu să zici la alții să știe toți ce fericită sunt și ce mi s-a întâmplat ieri.”",
        "Pe 23 noiembrie, a confirmat că sângerarea nu revenise.",
        "Ce privilegiu să fim martori ai bucuriei ei și să auzim cât de mult își dorea ca alții să-L cunoască pe Isus.",
        "El nu este doar Cineva despre care citim în Scriptură.",
        "El este viu."
      ]
    },
    {
      "heading": "Când Biserica devine una",
      "paragraphs": [
        "Sâmbătă dimineața, peste patruzeci de pastori s-au adunat pentru a se ruga pentru unitatea Bisericii.",
        "Pastori care înainte se împotriviseră campaniei de evanghelizare și altor biserici au venit pe neașteptate."
      ],
      "image": "/images/journal/thailand/gathering-room.webp",
      "imageAlt": "Un grup adunat într-o sală cu scaune roșii"
    },
    {
      "paragraphs": [
        "Și-au mărturisit greșelile, s-au împăcat și s-au rugat unii pentru alții.",
        "Prezența Duhului Sfânt a fost atât de frumoasă și de tangibilă."
      ],
      "image": "/images/journal/thailand/kneeling-prayer.webp",
      "imageAlt": "Oameni îngenuncheați în rugăciune pe podeaua unei săli",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "Ne-am amintit de rugăciunea lui Isus din Ioan 17, ca urmașii Lui să fie una, pentru ca lumea să creadă că Tatăl L-a trimis.",
        "Unitatea noastră nu vine din apartenența la aceeași denominațiune, ci din faptul că Îi aparținem aceluiași Hristos.",
        "Ce frumos va arăta cerul!"
      ]
    },
    {
      "heading": "Dincolo de granițele Thailandei",
      "paragraphs": [
        "Duminică, am mers împreună cu echipa la Triunghiul de Aur, locul unde se întâlnesc Thailanda, Myanmar și Laos.",
        "Nu eram acolo doar pentru a vizita.",
        "În timp ce călătoream pe râul Mekong, ne-am închinat și am mijlocit, cerându-I Domnului să deschidă uși pentru Evanghelie și în aceste țări vecine.",
        "Nicio națiune nu este dincolo de puterea Lui de a ajunge la ea."
      ],
      "image": "/images/journal/thailand/weaving.webp",
      "imageAlt": "O femeie lucrând la un război de țesut",
      "imagePortrait": true
    },
    {
      "heading": "Bunătatea Tatălui nostru",
      "paragraphs": [
        "Pe tot parcursul călătoriei, Domnul ne-a amintit mereu de bunătatea Lui.",
        "Chiar și la întoarcere, când o problemă legată de viză ne-a împiedicat să ne îmbarcăm, am experimentat purtarea Lui de grijă.",
        "În câteva minute după ce am cerut echipei să se roage, cineva ne-a trimis banii necesari pentru a cumpăra bilete noi.",
        "O altă persoană din echipă ne-a spus că Duhul Sfânt o călăuzise deja să mijlocească pentru cei care se întorceau acasă în acea zi.",
        "Tatăl lucra deja înainte ca noi să știm că aveam nevoie de ajutor.",
        "De la început până la sfârșit, Thailanda ne-a amintit cât de bun este Tatăl nostru și cât de minunat este să umblăm cu El."
      ]
    },
    {
      "heading": "Marea Trimitere. Împreună.",
      "paragraphs": [
        "Le mulțumim tuturor celor care ne-au fost parteneri prin rugăciune, generozitate și încurajare.",
        "Prin parteneriatul vostru, ați luat parte la ducerea Evangheliei la oameni care nu mai auziseră niciodată Numele lui Isus.",
        "Ne-am întors din Thailanda prețuind și mai mult privilegiul de a-L cunoaște pe Hristos și de a-L face cunoscut.",
        "El este viu.",
        "El este bun.",
        "Și El merită totul.",
        "Toată slava Îi aparține lui Isus.",
        "Cu drag,",
        "Matei și Larisa"
      ]
    }
  ]
}, author }, { ...{
  "slug": "beyond-the-past-redeemed-by-love",
  "dateISO": "2026-12-06",
  "readingMinutes": 4,
  "cover": "/images/journal/teen-challenge/cover.webp",
  "coverPosition": "center 66%",
  "title": "Răscumpărați prin dragoste: Două săptămâni la Teen Challenge",
  "excerpt": "Două săptămâni la o fermă lângă granița cu Olanda, descoperind dragostea răscumpărătoare a Tatălui prin ucenicizarea de zi cu zi.",
  "category": "Slujire",
  "date": "6 decembrie 2026",
  "coverAlt": "Un grup stă împreună lângă un canal",
  "body": [
    {
      "paragraphs": [
        "„A-L primi pe Isus nu e linia de sosire. E linia de start.”",
        "Asta i-am spus într-o seară unui tânăr care încă nu își încredințase viața lui Isus. I-am povestit cum ne-a schimbat Isus viața. Fie că ne luptăm cu dependența, anxietatea, depresia sau povara trecutului, nu trebuie să le ducem singuri. Isus ne cheamă să găsim odihnă în El și să începem o viață nouă cu El.",
        "Am vrut să știe că am fost creați să trăim aproape de Dumnezeu. Evanghelia nu înseamnă doar să lăsăm în urmă viața veche, ci să descoperim cum arată viața cu Isus."
      ]
    },
    {
      "paragraphs": [
        "În adolescență, Larisa a citit Run Baby Run, de Nicky Cruz. Povestea lui i-a trezit dorința de a-i ajuta pe cei care se luptă cu dependența.",
        "În ultimul nostru semestru la Frankfurt, Larisa a întrebat la Teen Challenge dacă putea să ajute ca voluntar în zonă. La început nu era niciun loc disponibil. Dar echipa a revenit curând. Au simțit că Duhul Sfânt îi îndemna să ne invite pe amândoi să slujim la ferma lor, lângă granița cu Olanda. Ne-am rugat și amândoi am simțit că Dumnezeu ne călăuzea acolo."
      ],
      "heading": "Cum am ajuns la fermă",
      "image": "/images/journal/teen-challenge/farm-selfie.webp",
      "imageAlt": "Trei persoane zâmbesc într-un selfie în fața unei clădiri de cărămidă de la fermă"
    },
    {
      "paragraphs": [
        "La fermă erau cai, găini și porci. În fiecare dimineață luam micul dejun împreună la opt, apoi studiam Biblia. Când am condus noi studiul, am vorbit despre dragostea Tatălui și despre cum o putem vedea chiar și în întâmplări din Vechiul Testament pe care le înțelegem ușor greșit. Am vorbit și despre rugăciune și despre cum putem recunoaște prezența lui Dumnezeu în viața de zi cu zi.",
        "Am vrut să înțeleagă că Tatăl nu e departe și că nu ezită să-i iubească. Dacă vrem să vedem cum este inima Lui, e de ajuns să ne uităm la Isus."
      ],
      "heading": "Ucenicizarea în viața de zi cu zi",
      "image": "/images/journal/teen-challenge/board.webp",
      "imageAlt": "O persoană scrie pe o planșă cu titlul Freiheit, cuvântul german pentru libertate"
    },
    {
      "paragraphs": [
        "Apoi lucram cot la cot cu băieții. Am strâns frunze, am montat o căsuță pentru bufnițe, am asamblat un tractor de tuns iarba și am adunat din pădure decorațiuni naturale pentru Crăciun. Am lucrat cu lemnul și am făcut biscuiți pe care să-i dăruim.",
        "Mâncam și lucram împreună, iar unele seri le încheiam cântând și rugându-ne."
      ],
      "image": "/images/journal/teen-challenge/workshop-solo.webp",
      "imageAlt": "Un bărbat în geacă deschisă la culoare lucrează la un banc din atelier"
    },
    {
      "paragraphs": [
        "Băieții nu voiau doar să afle lucruri despre Isus. Voiau să-L cunoască personal. Unele dintre cele mai frumoase conversații nu au avut loc la studiul biblic, ci în bucătărie sau în timp ce lucram.",
        "Asta ne-a amintit că ucenicizarea nu arată întotdeauna ca o lecție. Uneori se întâmplă când asamblezi un tractor împreună sau când îți faci timp să asculți cu adevărat pe cineva."
      ]
    },
    {
      "paragraphs": [
        "Când L-am întrebat pe Dumnezeu cum să le slujim, amândoi am simțit că Duhul Sfânt ne călăuzea spre conversații de la om la om.",
        "După un studiu biblic, Matei i-a întrebat cine și-ar dori să simtă personal dragostea Tatălui. Cei mai mulți au spus că da, iar el s-a rugat cu fiecare în parte. Unii au plâns. Ne-am îmbrățișat și am văzut cât de mult i-a atins dragostea lui Dumnezeu."
      ],
      "heading": "Cum am trăit dragostea Tatălui",
      "image": "/images/journal/teen-challenge/hug.webp",
      "imageAlt": "Două persoane se îmbrățișează"
    },
    {
      "paragraphs": [
        "Mai târziu, în bucătărie, unul dintre băieți a întrebat-o pe Larisa cum am ajuns să-L cunoaștem așa pe Tatăl. Nu mai auzise pe nimeni vorbind așa despre dragostea lui Dumnezeu.",
        "„Nu e nimic special la noi”, i-a spus Larisa. „Pur și simplu vrem să-L cunoaștem mai mult pe Isus.” L-a încurajat să deschidă Biblia, să-L caute personal pe Dumnezeu și să-I ceară Duhului Sfânt să-i arate cum este Tatăl.",
        "Un alt tânăr l-a rugat pe Matei să se roage cu el. După rugăciune, a spus că era ca și cum i s-ar fi luat o povară. Se simțea mai ușor, plin de viață și de lumină.",
        "În serile de închinare și rugăciune, Duhul Sfânt ne-a dat și cuvinte de încurajare și cuvinte profetice. Băieții ne-au spus cât de bine se potriveau cu lucrurile prin care treceau. Ne-a amintit cât de bine Își cunoaște Tatăl fiecare copil, chiar și acele părți din poveste pe care nu le vede nimeni."
      ]
    },
    {
      "paragraphs": [
        "La fermă ne-am simțit ca într-o familie. Era ordine și respect, dar liderii nu se puneau mai presus de băieți. Mâncau și lucrau cu ei, luau cafea pentru toți și își făceau timp pentru o îmbrățișare. Unul dintre lideri trecuse și el prin program. Acum îi ajută pe cei care duc lupte asemănătoare. A primit har și îi ajută pe alții să descopere același har în Isus.",
        "Isus n-a venit ca să fie slujit, ci ca să slujească. Am văzut ce înseamnă asta în felul în care echipa se purta cu oamenii chiar și atunci când nu-i privea nimeni.",
        "Matei și-a amintit din nou că Dumnezeu Se uită la inimă. Larisa a văzut din nou cât de prețios este fiecare om pentru Isus. Alții văd poate mai întâi dependența sau greșelile. Isus îl vede pe om. Nicio poveste nu e atât de grea încât Isus să nu poată ajunge la acel om.",
        "„Omul se uită la ceea ce izbește ochii, dar Domnul Se uită la inimă.” (1 Samuel 16:7)",
        "Am învățat și ceva practic. În timpul programului, băieții nu folosesc telefoane sau calculatoare personale. Când am început să lăsăm și noi telefoanele deoparte mai des, am găsit mai mult timp să vorbim, să ne rugăm și să fim prezenți unii pentru alții.",
        "Abia după ce lași telefonul deoparte îți dai seama cât timp ai într-o zi pentru o conversație adevărată."
      ],
      "heading": "Cu ce am plecat de acolo",
      "newsletterAfterParagraph": 3
    },
    {
      "paragraphs": [
        "Rugăciunile, generozitatea și încurajările voastre ne-au ajutat să petrecem aceste două săptămâni cu băieții. Sunteți parteneri în lucrarea pe care Dumnezeu ne-a pus-o pe inimă și luați parte la ceea ce face Isus acolo.",
        "Datorită parteneriatului vostru, mai mulți oameni pot auzi Evanghelia. Suntem recunoscători că Îl putem sluji pe Isus împreună. Vă mulțumim că mergeți alături de noi.",
        "„Oricine va chema Numele Domnului va fi mântuit.” (Romani 10:13)",
        "Toată slava Îi aparține lui Isus.",
        "Cu drag,",
        "Matei și Larisa"
      ],
      "heading": "Vă mulțumim că slujiți împreună cu noi",
      "image": "/images/journal/teen-challenge/christmas.webp",
      "imageAlt": "Un grup stă în fața unui brad de Crăciun"
    }
  ]
}, author }, partnershipRo, {
    slug,
    author,
    title: "De ce am început acest jurnal",
    excerpt: "De ce scriem despre ce face Isus, ce învățăm și ce nu vrem să uităm.",
    category: "Reflecție",
    date: "30 noiembrie 2026",
    dateISO,
    readingMinutes: 1,
    cover,
    coverPosition: "center",
    coverAlt: "Bandă de film ilustrată cu un drum șerpuit, doi călători și o ușă luminată",
    body: [{ paragraphs: [
      "Vrem să auziți despre lucrurile frumoase pe care le face Isus. Când Îl vedem lucrând în viața cuiva, vrem să vă povestim și vouă, ca să-I puteți mulțumi împreună cu noi. Acesta e primul motiv pentru care ținem acest jurnal.",
      "Îl scriem și pentru noi. Peste câteva luni sau peste câțiva ani, ne vom putea întoarce la aceste pagini și ne vom aminti lucruri pe care altfel le-am uita. Când ne rugăm pentru ceva și nu știm cum se va rezolva, ne ajută să citim despre o vreme când nici atunci nu știam cum vor ieși lucrurile și să vedem cum a avut Dumnezeu grijă de noi. Asta ne dă curaj să ne încredem în El pentru ce avem acum înaintea noastră.",
      "Vrem să împărtășim și ce ne arată Domnul. Uneori înțelegem ceva din Cuvântul Lui pe care înainte nu-l înțelegeam. Alteori e ceva ce învățăm în timp ce slujim. Nu trebuie să așteptăm până le înțelegem pe toate ca să împărtășim ce ne-a arătat deja.",
      "Sperăm ca ce citiți aici să vă ajute să-L vedeți mai clar pe Isus și să vă încredeți în El puțin mai mult.",
      "Matei și Larisa",
    ] }],
  }],
};

export const getBlogPosts = (locale: JournalLocale) => [...posts[locale]].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
export const getBlogPost = (slug: string, locale: JournalLocale) => getBlogPosts(locale).find(post => post.slug === slug);
export const journalPath = (locale: JournalLocale, slug?: string) => `${locale === "ro" ? "/ro" : ""}/journal${slug ? `/${slug}` : ""}`;
