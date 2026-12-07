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
  en: [{ ...{
  "slug": "beyond-the-past-redeemed-by-love",
  "dateISO": "2026-12-06",
  "readingMinutes": 3,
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
        "That’s what we told a young man one evening who hadn’t yet given his life to Jesus. We shared how Jesus had changed our lives. Whether we’re facing addiction, anxiety, depression, or the weight of our past, we don’t have to carry it alone. Jesus invites us to find rest in him and begin a new life with him."
      ]
    },
    {
      "paragraphs": [
        "As a teenager, Larisa read Run Baby Run by Nicky Cruz. His story gave her a desire to help people struggling with addiction.",
        "During our last semester in Frankfurt, she asked Teen Challenge if she could volunteer. At first, there wasn’t an opening. But not long after, the team invited both of us to serve on their farm near the Dutch border. We prayed about it and both felt God was leading us there."
      ],
      "heading": "How we ended up on the farm",
      "image": "/images/journal/teen-challenge/farm-selfie.webp",
      "imageAlt": "Three people smiling for a selfie outside a brick farm building"
    },
    {
      "paragraphs": [
        "There were horses, chickens, and pigs on the farm. Every morning started with breakfast at eight, followed by Bible study. When we led the studies, we talked about the Father’s love and how it shows up even in Old Testament stories that are easy to misunderstand. We also talked about prayer and how to notice God’s presence in everyday life."
      ],
      "heading": "Following Jesus in everyday life",
      "image": "/images/journal/teen-challenge/board.webp",
      "imageAlt": "Someone writing on a flip chart headed Freiheit, the German word for freedom"
    },
    {
      "paragraphs": [
        "Afterward, we worked alongside the men. We raked leaves, put up an owl box, assembled a lawn tractor, and gathered natural Christmas decorations in the woods. We worked with wood, baked cookies to give away, and spent some evenings worshipping and praying together."
      ],
      "image": "/images/journal/teen-challenge/workshop-solo.webp",
      "imageAlt": "A man in a light jacket and cap working at a bench in the farm workshop"
    },
    {
      "paragraphs": [
        "The men didn’t just want to know about Jesus. They wanted to know him personally. Some of our best conversations happened not during Bible study, but in the kitchen or while we worked."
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
        "Another young man asked Matei to pray with him. Afterward, he said it felt as though a burden had been lifted. During our evenings of prayer, the Holy Spirit also gave us words of encouragement and prophetic words. The men told us how closely those words spoke to what they were going through."
      ]
    },
    {
      "paragraphs": [
        "The farm felt like a family. The leaders treated the men as friends. One of the leaders had gone through the program himself. Now he helps people facing some of the same struggles. He received grace, and he helps others discover that same grace in Jesus.",
        "Matei was reminded that God looks at the heart. Larisa was reminded how precious each person is to Jesus. Others might see the addiction or the mistakes first. Jesus sees the person. No one’s past puts them beyond his reach.",
        "We learned something practical, too. The men don’t use personal phones or computers during the program. When we started putting our own phones away more often, we found more time to talk, pray, and be present with each other."
      ],
      "heading": "What we took home"
    },
    {
      "paragraphs": [
        "Your prayers, generosity, and encouragement made it possible for us to spend those two weeks with the men. You’re partners in what God has put on our hearts, and you share in what Jesus is doing there.",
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
  ro: [{ ...{
  "slug": "beyond-the-past-redeemed-by-love",
  "dateISO": "2026-12-06",
  "readingMinutes": 8,
  "cover": "/images/journal/teen-challenge/cover.webp",
  "coverPosition": "center 66%",
  "title": "Dincolo de trecut, răscumpărați prin dragoste: O experiență la Teen Challenge",
  "excerpt": "Două săptămâni la o fermă lângă granița cu Olanda, descoperind dragostea răscumpărătoare a Tatălui prin ucenicizarea de zi cu zi.",
  "category": "Slujire",
  "date": "6 decembrie 2026",
  "coverAlt": "Un grup stă împreună lângă un canal",
  "body": [
    {
      "paragraphs": [
        "„A-L primi pe Isus nu înseamnă a trece linia de sosire, ci linia de start.”",
        "Acestea au fost câteva dintre cuvintele pe care le-am împărtășit într-o seară cu un tânăr de la Teen Challenge care încă nu își predase viața lui Hristos.",
        "În timp ce îi povesteam mărturiile noastre și felul în care Evanghelia ne-a transformat viețile, ne doream să înțeleagă că am fost creați pentru părtășie cu Dumnezeu.",
        "Nu am fost creați să purtăm singuri poverile vieții. Fie că este vorba despre dependență, depresie, anxietate sau povara trecutului nostru, Isus ne invită să venim la El și să găsim odihnă.",
        "Evanghelia nu este doar o invitație de a lăsa în urmă viața veche, ci de a descoperi o viață cu totul nouă în Hristos.",
        "Pe parcursul celor două săptămâni petrecute la Teen Challenge, acest adevăr a devenit tot mai prețios pentru noi."
      ]
    },
    {
      "heading": "O dorință sădită cu ani în urmă",
      "paragraphs": [
        "Încă din copilărie, una dintre cărțile preferate ale Larisei a fost Run Baby Run, scrisă de Nicky Cruz.",
        "Mărturia lui despre o viață transformată de Isus a inspirat-o și a sădit în inima ei dorința de a sluji oamenilor care se confruntă cu dependențe.",
        "În ultimul nostru semestru de școală la Frankfurt, Larisa a contactat Teen Challenge pentru a afla dacă existau posibilități de voluntariat în oraș. La început, nu erau locuri disponibile.",
        "Însă, la scurt timp, au contactat-o din nou, spunându-i că au simțit că Duhul Sfânt îi îndeamnă să ne invite pe amândoi să slujim la centrul lor din apropierea graniței cu Olanda.",
        "Am adus această invitație înaintea Domnului în rugăciune și amândoi am simțit că El ne călăuzea într-acolo.",
        "Și astfel am plecat."
      ],
      "image": "/images/journal/teen-challenge/farm-selfie.webp",
      "imageAlt": "Trei persoane zâmbesc într-un selfie în fața unei clădiri de cărămidă de la fermă"
    },
    {
      "heading": "O mică fermă lângă granița cu Olanda",
      "paragraphs": [
        "Despărțit de Olanda doar printr-un câmp deschis, centrul Teen Challenge se află la o fermă tradițională frumoasă din zona rurală a Germaniei.",
        "Acolo sunt cai, găini, porci, grădini și ateliere, iar treabă se găsește mereu.",
        "Dar dincolo de frumusețea și simplitatea locului se petrece ceva mult mai prețios.",
        "Vieți sunt reconstruite, inimi descoperă dragostea Tatălui, iar bărbați cu trecuturi foarte diferite învață ce înseamnă să umble cu Isus.",
        "Unul dintre primele lucruri care ne-au uimit a fost foamea lor după Hristos.",
        "Își doreau cu adevărat să-L cunoască personal, nu doar să știe lucruri despre El.",
        "Dorința lor de a se schimba, de a învăța și de a găsi libertate de lucrurile care îi ținuseră captivi ne-a atins profund.",
        "Ce privilegiu să putem împărtăși o mică parte din călătoria lor cu Isus."
      ]
    },
    {
      "heading": "Ucenicizarea în viața de zi cu zi",
      "paragraphs": [
        "Fiecare dimineață începea cu micul dejun împreună, la ora opt, urmat de studiul biblic.",
        "De câteva ori am avut ocazia să conducem aceste studii, vorbind despre dragostea lui Dumnezeu și despre felul în care caracterul Lui este descoperit în întreaga Scriptură.",
        "Am explorat diferite pasaje din Vechiul Testament, descoperind cum chiar și unele dintre acțiunile Lui cel mai greu de înțeles ne arată natura Sa iubitoare.",
        "Ne doream ca băieții să înțeleagă că Tatăl nu este distant și nici nu ezită să-i iubească.",
        "Isus este revelația desăvârșită a inimii Tatălui.",
        "Am vorbit și despre rugăciune, intimitatea cu Dumnezeu și despre cum putem cultiva conștientizarea prezenței Sale în viața de zi cu zi."
      ],
      "image": "/images/journal/teen-challenge/board.webp",
      "imageAlt": "O persoană scrie pe o planșă cu titlul Freiheit, cuvântul german pentru libertate"
    },
    {
      "paragraphs": [
        "După studiul biblic, mergeam să lucrăm la fermă.",
        "În unele zile adunam frunzele de toamnă, montam o căsuță pentru bufnițe într-un copac sau asamblam împreună un tractor de tuns iarba.",
        "Într-o altă zi am mers într-o pădure aflată la cinci kilometri distanță, pentru a aduna decorațiuni naturale de Crăciun.",
        "Am avut ateliere creative, am lucrat cu lemnul și am petrecut timp pregătind biscuiți pe care să-i dăruim.",
        "Mâncam împreună, lucram cot la cot, iar unele seri le petreceam în închinare și rugăciune."
      ],
      "image": "/images/journal/teen-challenge/workshop-solo.webp",
      "imageAlt": "Un bărbat în geacă deschisă la culoare lucrează la un banc din atelier"
    },
    {
      "paragraphs": [
        "Momentele aparent obișnuite deveneau adesea ocazii pentru conversații pline de însemnătate.",
        "Ucenicizarea nu are loc doar în spatele unui amvon sau într-o sală de curs.",
        "Uneori se întâmplă în jurul unei mese, în timp ce asamblezi un tractor de tuns iarba sau pur și simplu îți faci timp să asculți pe cineva."
      ]
    },
    {
      "heading": "Întâlnirea cu dragostea Tatălui",
      "paragraphs": [
        "Înainte de a le sluji băieților, L-am întrebat pe Domnul cum Își dorea să o facem.",
        "Amândoi am simțit că Duhul Sfânt ne călăuzea să investim în mod special în conversații personale, unu la unu.",
        "Pe parcursul timpului petrecut acolo, am fost martori la câteva momente frumoase.",
        "După unul dintre studiile biblice despre dragostea lui Dumnezeu, Matei i-a întrebat pe băieți cine își dorește să experimenteze dragostea Tatălui.",
        "Majoritatea au răspuns afirmativ.",
        "În timp ce Matei se ruga individual pentru fiecare dintre ei, am văzut cât de profund au fost atinși de Duhul Sfânt.",
        "Au fost lacrimi, îmbrățișări și momente de tandrețe sinceră, în timp ce experimentam împreună dragostea lui Dumnezeu."
      ],
      "image": "/images/journal/teen-challenge/hug.webp",
      "imageAlt": "Două persoane se îmbrățișează"
    },
    {
      "paragraphs": [
        "Dragostea Tatălui nu este doar un concept teologic de înțeles, ci o realitate pe care suntem invitați să o experimentăm personal.",
        "Cu altă ocazie, în timp ce Larisa ajuta în bucătărie, unul dintre băieți a venit la ea cu o întrebare.",
        "Voia să înțeleagă cum am ajuns să cunoaștem atât de clar inima Tatălui, pentru că nu mai auzise pe nimeni vorbind astfel despre dragostea lui Dumnezeu.",
        "Larisa i-a explicat că nu este nimic special la noi. Pur și simplu avem o foame de a-L cunoaște mai mult pe Isus.",
        "L-a încurajat să deschidă Biblia, să-L caute personal pe Domnul și să-I permită Duhului Sfânt să i-L descopere pe Tatăl prin Cuvântul Său.",
        "Acesta era mesajul central al lucrurilor pe care ne doream să le comunicăm în timpul petrecut acolo.",
        "Putem să-i încurajăm pe oameni, să ne rugăm cu ei și să le îndreptăm privirea spre Isus, dar nu-L putem cunoaște în locul lor.",
        "Fiecare dintre noi este invitat să-L descopere personal pe Tatăl, prin Cuvântul Său și prin Duhul Său.",
        "Un alt tânăr a venit la Matei și i-a cerut să se roage împreună cu el pentru câteva lucruri cu care se confrunta.",
        "După ce s-au rugat împreună, el a spus că se simțea de parcă i-ar fi fost luată o povară. A descris o stare de ușurare, de viață și de lumină.",
        "În serile de închinare și rugăciune, Duhul Sfânt ne-a dat și cuvinte de încurajare și cuvinte profetice pentru băieți.",
        "Văzând cât de profund erau atinși și auzindu-i confirmând lucrurile rostite în viețile lor, ne-am amintit din nou cât de bine îi cunoaște Tatăl pe fiecare dintre copiii Săi.",
        "El le cunoaște poveștile, luptele și cele mai adânci locuri ale inimilor lor."
      ]
    },
    {
      "heading": "O familie, nu doar un program",
      "paragraphs": [
        "Un lucru care ne-a impresionat profund a fost inima echipei și a voluntarilor care slujesc la Teen Challenge.",
        "Deși există conducere, structură și respect reciproc, liderii nu se așază mai presus de băieți.",
        "Dimpotrivă, îi tratează ca pe niște prieteni.",
        "Fie că mâncau împreună, cumpărau cafea pentru toți, lucrau cot la cot sau pur și simplu ofereau o îmbrățișare, afecțiunea și empatia lor se vedeau în cele mai mici gesturi.",
        "Ne-am simțit ca într-o familie.",
        "Unul dintre lideri trecuse el însuși prin programul Teen Challenge și apoi hotărâse să-și dedice viața slujirii celor care se confruntă cu lupte asemănătoare.",
        "Ce imagine frumoasă a răscumpărării.",
        "Un om care a primit har își dedică acum viața pentru a-i ajuta pe alții să descopere același har în Hristos.",
        "Despre asta este Împărăția lui Dumnezeu.",
        "Isus Însuși nu a venit să fie slujit, ci să slujească, și a fost frumos să vedem inima Lui reflectată în oamenii care lucrează acolo."
      ]
    },
    {
      "heading": "Ce ne-a învățat Domnul",
      "paragraphs": [
        "Deși am mers la Teen Challenge să slujim, Domnul ne-a învățat și pe noi atât de multe prin oamenii pe care i-am întâlnit.",
        "Pentru Matei, a fost o amintire profundă a faptului că Dumnezeu nu privește oamenii așa cum îi privește adesea lumea.",
        "El Se uită la inimă.",
        "Fiecare dintre acești băieți avea un trecut diferit, dar niciuna dintre poveștile lor nu era dincolo de puterea răscumpărătoare a lui Dumnezeu.",
        "Să experimentăm ceva din profunzimea dragostei Tatălui pentru ei a fost nespus de prețios.",
        "Pentru Larisa, a fost o amintire a valorii imense pe care fiecare om o are în ochii lui Hristos.",
        "Lumea poate privi un om și îi poate vedea greșelile, dependențele sau circumstanțele, dar Hristos îl privește diferit.",
        "Undeva în zona rurală a Germaniei, la o mică fermă de lângă granița cu Olanda, sunt oameni ale căror vieți sunt nespus de prețioase pentru Dumnezeu.",
        "Ceea ce se întâmplă acolo poate trece neobservat de o mare parte a lumii, dar are o însemnătate veșnică.",
        "Semințele Cuvântului care sunt sădite, viețile transformate și relațiile personale cu Isus care cresc sunt comori de valoare veșnică.",
        "Am avut și o lecție surprinzător de practică pentru amândoi.",
        "Băieții nu au acces la telefoane sau calculatoare personale în timpul programului.",
        "Văzând felul în care trăiesc, am fost provocați să ne gândim cât timp petrecem noi înșine pe telefoane.",
        "Când am început să lăsăm intenționat telefoanele deoparte, am descoperit cât de mult timp părea să fie într-o zi.",
        "Mai mult timp pentru conversații, relații, rugăciune și pentru a fi cu adevărat prezenți.",
        "Există atât de multă viață dincolo de ecranele noastre."
      ]
    },
    {
      "heading": "Privilegiul de a sluji împreună",
      "paragraphs": [
        "Dorim să le mulțumim și tuturor celor care au ales să fie parteneri cu noi în viziunea pe care Domnul a pus-o în inimile noastre.",
        "Prin rugăciunile, generozitatea și încurajările voastre, ați făcut posibil ca noi să petrecem aceste două săptămâni slujind și investind în viețile acestor băieți.",
        "Prin parteneriatul vostru, ne ajutați să ajungem la oameni cu mesajul Evangheliei care transformă vieți.",
        "Faceți parte din ceea ce Isus lucrează în viețile lor și suntem profund recunoscători că putem sluji Împărăției Sale împreună.",
        "Vă mulțumim că umblați alături de noi."
      ]
    },
    {
      "heading": "Nimeni nu este dincolo de dragostea Lui răscumpărătoare",
      "paragraphs": [
        "Dacă ar fi un singur adevăr pe care ne-am dori să-l luați cu voi din experiența noastră la Teen Challenge, acesta ar fi că trecutul niciunui om nu îl așază dincolo de puterea lui Isus Hristos de a-l răscumpăra.",
        "Dumnezeu nu definește oamenii prin înfățișarea lor, realizările sau eșecurile lor.",
        "El Se uită la inimă.",
        "„Omul se uită la ceea ce izbește ochii, dar Domnul Se uită la inimă.” — 1 Samuel 16:7",
        "Indiferent de unde vine cineva, ce a făcut sau cu ce s-a confruntat, invitația Evangheliei rămâne deschisă.",
        "„Oricine va chema Numele Domnului va fi mântuit.” — Romani 10:13",
        "Ce privilegiu să purtăm acest mesaj.",
        "Și ce Mântuitor minunat avem.",
        "Toată gloria Îi aparține lui Isus.",
        "Cu drag,",
        "Matei și Larisa"
      ],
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
