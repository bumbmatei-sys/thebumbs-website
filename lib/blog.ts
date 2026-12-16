/** Only approved stories appear in the exported Journal. */
export type JournalLocale = "en" | "ro";
export type BlogAuthor = { name: string; avatar: string; portrait: string };
export type BlogPost = {
  author: BlogAuthor;
  slug: string;
  title: string;
  excerpt: string;
  subtitle?: string;
  category: string;
  date: string;
  dateISO: string;
  readingMinutes: number;
  cover: string;
  coverAlt: string;
  coverPosition?: string;
  references?: { section?: number; paragraph: number; links: { label: string; href: string }[] }[];
  endLink?: { lead: string; label: string; href: string };
  body: { heading?: string; paragraphs: string[]; quotes?: { paragraph: number; label: string; href: string; note?: string }[]; image?: string; imageAlt?: string; imagePortrait?: boolean; newsletterAfterParagraph?: number }[];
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
  excerpt: "What we witnessed in Thailand reminded us that those who go and those who send them share in the work of the Gospel.",
  subtitle: "Different roles. One mission. A shared reward.",
  category: "Reflection",
  date: "December 6, 2026",
  dateISO: "2026-12-06",
  readingMinutes: 4,
  cover: "/images/journal/why-partners-shared-light.webp",
  coverAlt: "One candle passing its flame to another",
  coverPosition: "center",
  body: [
    {
      "paragraphs": [
        "In Thailand, we stood among thousands of people who had gathered to hear the Gospel. Some had never heard the name of Jesus before. Yet there they were, calling upon Him as their Lord and Savior.",
        "As we witnessed this, we were reminded that what was happening in front of us was made possible by many people who were not standing there.",
        "People who prayed. People who gave. People who helped prepare the way for the Gospel to reach that place.",
        "Most of them would never meet the people in that crowd. They might never set foot in Thailand. Yet they had played a part in what was happening there.",
        "Not everyone was there, but everyone had a part."
      ]
    },
    {
      "heading": "Different roles, the same reward",
      "paragraphs": [
        "In 1 Samuel 30, David went to rescue the families who had been taken captive from Ziklag. Some of his men were too exhausted to continue and remained behind with the supplies.",
        "When David returned victorious, some of those who had fought didn't want to share the reward with those who had stayed behind.",
        "But David saw things differently.",
        "As his share is who goes down into the battle, so shall his share be who stays by the baggage. They shall share alike.",
        "Different responsibilities, but the same reward.",
        "We believe this reveals something beautiful about the Kingdom of God. The work of the Gospel is not accomplished only by those standing in front of a crowd.",
        "God also sees those who pray in their homes, those who give quietly, and those who serve faithfully without ever being recognized publicly.",
        "We believe that those who go and those who help send them share in the eternal reward of that work."
      ],
      "quotes": [
        {
          "paragraph": 3,
          "label": "1 Samuel 30:24",
          "href": "https://www.bible.com/bible/59/1SA.30.24.ESV"
        }
      ]
    },
    {
      "heading": "Partnership in the Gospel",
      "paragraphs": [
        "When Paul wrote to the Philippians, he thanked them for their partnership in the Gospel.",
        "Later, speaking about their financial generosity, he said:",
        "Not that I seek the gift, but I seek the fruit that increases to your credit.",
        "Paul understood that their generosity was more than financial assistance. They were participating alongside him in the work of the Gospel.",
        "That is how we understand partnership, too.",
        "Larisa and I have a desire to go wherever God leads us, to preach the Gospel, reveal the Father's love and make disciples of Jesus.",
        "But we don't believe the Great Commission was ever meant to be carried alone.",
        "Some go. Some send. Some intercede.",
        "Together, we serve the same purpose."
      ],
      "quotes": [
        {
          "paragraph": 2,
          "label": "Philippians 4:17",
          "href": "https://www.bible.com/bible/59/PHP.4.17.ESV"
        }
      ]
    },
    {
      "heading": "A vision greater than ourselves",
      "paragraphs": [
        "Jesus said that the Gospel of the Kingdom would be proclaimed throughout the whole world as a testimony to all nations.",
        "Even today, there are people who have never heard the Gospel.",
        "We don't want to simply wait for Jesus to return. We want to take part in the mission He entrusted to His Church.",
        "Our desire is not only to see people respond to the Gospel, but to see them grow in their relationship with Jesus, become established in their identity in Christ and learn to follow Him in everyday life.",
        "Accepting Jesus is not the finish line. It is the starting line."
      ]
    },
    {
      "heading": "Why partners, not donors?",
      "paragraphs": [
        "We are grateful for every gift, every prayer and every person who has encouraged us along the way.",
        "When we speak about partnership, we are inviting people to share in a vision, rather than simply support two individuals.",
        "A vision of people hearing the Gospel.",
        "Of people discovering the Father's love.",
        "Of people becoming disciples of Jesus.",
        "Whether through prayer, financial generosity or practical support, there are different ways to participate in this mission.",
        "If this is a vision you share, we would love to connect with you, tell you more about where we are headed and explore how we could serve together.",
        "Different roles. One mission. A shared reward.",
        "All glory belongs to Jesus.",
        "With love,",
        "Matei & Larisa"
      ]
    }
  ],
  references: [
    {
      "section": 2,
      "paragraph": 0,
      "links": [
        {
          "label": "Philippians 1:5",
          "href": "https://www.bible.com/bible/59/PHP.1.5.ESV"
        }
      ]
    },
    {
      "section": 3,
      "paragraph": 0,
      "links": [
        {
          "label": "Matthew 24:14",
          "href": "https://www.bible.com/bible/59/MAT.24.14.ESV"
        }
      ]
    }
  ],
  endLink: {"lead": "", "label": "Discover how to partner with us", "href": "/partner"},
};
const partnershipRo: BlogPost = {
  ...partnership,
  title: "De ce parteneri, nu susținători?",
  excerpt: "Ce am trăit în Thailanda ne-a amintit că la lucrarea Evangheliei iau parte și cei care merg, și cei care îi ajută să meargă.",
  subtitle: "Roluri diferite. O singură misiune. Aceeași răsplată.",
  category: "Reflecție",
  date: "6 decembrie 2026",
  coverAlt: "O lumânare o aprinde pe cealaltă",
  body: [
    {
      "paragraphs": [
        "În Thailanda, eram în mijlocul a mii de oameni care se adunaseră să audă Evanghelia. Unii nu mai auziseră niciodată Numele lui Isus. Și totuși, acolo, înaintea ochilor noștri, Îl chemau ca Domn și Mântuitor.",
        "Privindu-i, ne-am amintit de oamenii care nu erau acolo, dar care au făcut posibil ceea ce vedeam.",
        "Oameni care s-au rugat. Oameni care au dăruit. Oameni care au pregătit calea ca Evanghelia să ajungă în locul acela.",
        "Cei mai mulți dintre ei nu aveau să-i întâlnească niciodată pe oamenii din mulțime. Poate că nu vor ajunge niciodată în Thailanda. Și totuși, au avut și ei o parte în ceea ce se întâmpla acolo.",
        "Nu toți au fost acolo, dar toți au avut o parte."
      ]
    },
    {
      "heading": "Roluri diferite, aceeași răsplată",
      "paragraphs": [
        "În 1 Samuel 30, David a plecat să salveze familiile luate captive din Țiclag. Unii dintre oamenii lui erau prea obosiți să meargă mai departe, așa că au rămas în urmă să păzească proviziile.",
        "Când David s-a întors biruitor, unii dintre cei care luptaseră n-au vrut să împartă prada cu cei rămași în urmă.",
        "Dar David a văzut lucrurile altfel.",
        "Cel care a mers la luptă să primească aceeași parte ca acela care a rămas să păzească proviziile. Să împartă totul în mod egal.",
        "Au avut responsabilități diferite, dar au primit aceeași răsplată.",
        "Credem că aici se vede ceva frumos din Împărăția lui Dumnezeu. La lucrarea Evangheliei nu iau parte doar cei care stau în fața unei mulțimi.",
        "Dumnezeu îi vede și pe cei care se roagă acasă, pe cei care dăruiesc fără să atragă atenția și pe cei care slujesc cu credincioșie, chiar dacă nimeni nu le recunoaște slujirea în public.",
        "Credem că cei care merg și cei care îi ajută să meargă au parte de aceeași răsplată în cer."
      ],
      "quotes": [
        {
          "paragraph": 3,
          "label": "1 Samuel 30:24",
          "href": "https://www.bible.com/ro/bible/191/1SA.30.24.VDC",
          "note": "redare în cuvinte proprii"
        }
      ]
    },
    {
      "heading": "Parteneri în lucrarea Evangheliei",
      "paragraphs": [
        "Când le-a scris filipenilor, Pavel le-a mulțumit pentru că au luat parte alături de el la lucrarea Evangheliei.",
        "Mai târziu, vorbind despre dărnicia lor, le-a spus:",
        "Nu darul îl caut, ci rodul care crește în folosul vostru.",
        "Pavel a înțeles că dărnicia lor însemna mai mult decât ajutor financiar. Prin darurile lor, lucrau alături de el pentru Evanghelie.",
        "Așa înțelegem și noi ce înseamnă să fim parteneri.",
        "Eu și Larisa ne dorim să mergem oriunde ne călăuzește Dumnezeu, să vestim Evanghelia, să le arătăm oamenilor dragostea Tatălui și să facem ucenici ai lui Isus.",
        "Credem că Marea Trimitere nu ne-a fost încredințată ca s-o împlinim de unii singuri.",
        "Unii merg. Alții îi ajută să meargă. Alții mijlocesc în rugăciune.",
        "Împreună slujim aceluiași scop."
      ],
      "quotes": [
        {
          "paragraph": 2,
          "label": "Filipeni 4:17",
          "href": "https://www.bible.com/ro/bible/191/PHP.4.17.VDC",
          "note": "redare în cuvinte proprii"
        }
      ]
    },
    {
      "heading": "O viziune mai mare decât noi",
      "paragraphs": [
        "Isus a spus că Evanghelia Împărăției va fi vestită în toată lumea, ca mărturie pentru toate neamurile.",
        "Și astăzi sunt oameni care n-au auzit niciodată Evanghelia.",
        "Nu vrem doar să așteptăm revenirea lui Isus. Vrem să ne facem partea în misiunea pe care El a încredințat-o Bisericii Sale.",
        "Ne dorim să-i vedem pe oameni răspunzând Evangheliei, dar și crescând în relația lor cu Isus, înțelegând tot mai bine cine sunt în Hristos și învățând să-L urmeze în viața de zi cu zi.",
        "Când Îl primești pe Isus, nu ai ajuns la linia de sosire. Ai ajuns la linia de plecare."
      ]
    },
    {
      "heading": "De ce parteneri, nu susținători?",
      "paragraphs": [
        "Suntem recunoscători pentru fiecare dar, pentru fiecare rugăciune și pentru fiecare om care ne-a încurajat pe parcurs.",
        "Când vorbim despre parteneriat, vă invităm să împărtășiți o viziune cu noi, nu doar să ne susțineți pe noi doi.",
        "O viziune în care oamenii aud Evanghelia.",
        "Descoperă dragostea Tatălui.",
        "Devin ucenici ai lui Isus.",
        "Fie prin rugăciune, prin dăruire sau prin ajutor practic, fiecare poate lua parte la misiunea aceasta.",
        "Dacă împărtășiți această viziune, ne-ar face bucurie să stăm de vorbă, să vă spunem mai multe despre ce urmează și să vedem cum am putea sluji împreună.",
        "Roluri diferite. O singură misiune. Aceeași răsplată.",
        "Toată slava Îi aparține lui Isus.",
        "Cu drag,",
        "Matei și Larisa"
      ]
    }
  ],
  references: [
    {
      "section": 2,
      "paragraph": 0,
      "links": [
        {
          "label": "Filipeni 1:5",
          "href": "https://www.bible.com/ro/bible/191/PHP.1.5.VDC"
        }
      ]
    },
    {
      "section": 3,
      "paragraph": 0,
      "links": [
        {
          "label": "Matei 24:14",
          "href": "https://www.bible.com/ro/bible/191/MAT.24.14.VDC"
        }
      ]
    }
  ],
  endLink: {"lead": "", "label": "Află cum poți deveni partener", "href": "/ro/partner"},
};
const posts: Record<JournalLocale, BlogPost[]> = {
  en: [{ ...{
  "slug": "when-jesus-is-worth-everything",
  "dateISO": "2025-11-23",
  "readingMinutes": 5,
  "cover": "/images/journal/thailand/crowd-under-stage-lights.webp",
  "coverPosition": "center 62%",
  "title": "When Jesus Is Worth Everything: Our Thailand Experience",
  "excerpt": "Approximately 5,000 people said yes to Jesus in Chiang Rai. Our experience of the worth of Christ, the unity of His Church and the Father's goodness.",
  "category": "Ministry",
  "date": "November 2025",
  "coverAlt": "A large crowd gathered at night beneath beams of stage light",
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
      "image": "/images/journal/thailand/evening-prayer-line.webp",
      "imageAlt": "People standing in prayer at the evening gathering",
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
      "image": "/images/journal/thailand/serving-team.webp",
      "imageAlt": "Three people standing together beneath a tent at the event",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "What we particularly appreciated was the intentionality behind the follow-up process.",
        "Those who responded to the Gospel had their registration details collected so local churches could contact them and help them grow in Christ.",
        "The purpose was not simply to fill a field with people, but to see disciples made."
      ],
      "image": "/images/journal/thailand/outdoor-event-table.webp",
      "imageAlt": "People gathered around an outdoor table at sunset",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "That evening, thousands gathered.",
        "People as far as our eyes could see, each one personally known and deeply loved by the Father."
      ],
      "image": "/images/journal/thailand/families-in-the-crowd.webp",
      "imageAlt": "Children among the crowd at the evening gathering"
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
  "cover": "/images/journal/thailand/crowd-under-stage-lights.webp",
  "coverPosition": "center 62%",
  "title": "Când Isus merită totul: Experiența noastră în Thailanda",
  "excerpt": "Aproximativ 5.000 de oameni I-au spus da lui Isus în Chiang Rai. Despre valoarea lui Hristos, unitatea Bisericii și bunătatea Tatălui.",
  "category": "Slujire",
  "date": "noiembrie 2025",
  "coverAlt": "O mulțime adunată seara sub luminile scenei",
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
      "image": "/images/journal/thailand/evening-prayer-line.webp",
      "imageAlt": "Oameni rugându-se la întâlnirea de seară",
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
      "image": "/images/journal/thailand/serving-team.webp",
      "imageAlt": "Trei persoane împreună sub un cort la eveniment",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "Am apreciat în mod deosebit grija cu care era organizată ucenicizarea celor care răspundeau Evangheliei.",
        "Datele lor de înregistrare erau colectate pentru ca bisericile locale să îi poată contacta și ajuta să crească în Hristos.",
        "Scopul nu era doar să umplem un câmp cu oameni, ci să facem ucenici."
      ],
      "image": "/images/journal/thailand/outdoor-event-table.webp",
      "imageAlt": "Oameni adunați în jurul unei mese în aer liber, la apus",
      "imagePortrait": true
    },
    {
      "paragraphs": [
        "În acea seară s-au adunat mii de oameni.",
        "Oameni cât vedeai cu ochii, fiecare cunoscut personal și iubit profund de Tatăl Ceresc."
      ],
      "image": "/images/journal/thailand/families-in-the-crowd.webp",
      "imageAlt": "Copii în mulțime la întâlnirea de seară"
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
