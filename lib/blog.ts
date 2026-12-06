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
  en: [{ ...{
  "slug": "beyond-the-past-redeemed-by-love",
  "dateISO": "2026-12-06",
  "readingMinutes": 8,
  "cover": "/images/journal/why-we-keep-a-journal.webp",
  "coverPosition": "center 29%",
  "title": "Beyond the Past, Redeemed by Love: A Teen Challenge Experience",
  "excerpt": "Two weeks on a farm near the Dutch border, discovering the Father's redeeming love through everyday discipleship.",
  "category": "Ministry",
  "date": "December 6, 2026",
  "coverAlt": "Matei and Larisa Bumb walking with an alpaca along a tree-lined path",
  "body": [
    {
      "paragraphs": [
        "“Accepting Jesus is not the finish line. It is the starting line.”",
        "These were some of the words we shared one evening with a young man at Teen Challenge who had not yet given his life to Christ.",
        "As we shared our personal testimonies and how the Gospel had transformed our lives, we wanted him to understand that we were created for fellowship with God.",
        "We were never meant to carry the burdens of life alone. Whether it is addiction, depression, anxiety or the weight of our past, Jesus invites us to come to Him and find rest.",
        "The Gospel is not merely an invitation to leave an old life behind, but an invitation to discover an entirely new life in Christ.",
        "Throughout our two weeks at Teen Challenge, this truth became increasingly precious to us."
      ]
    },
    {
      "heading": "A desire planted years ago",
      "paragraphs": [
        "Ever since Larisa was young, one of her favorite books has been Run Baby Run by Nicky Cruz.",
        "His testimony of a life transformed by Jesus inspired her and planted in her heart a desire to serve people struggling with addiction.",
        "During our last semester of school in Frankfurt, Larisa contacted Teen Challenge to see whether there were any opportunities to volunteer locally. Initially, there were none available.",
        "However, not long afterward, they contacted her again, sharing that they felt led by the Holy Spirit to invite both of us to serve at their center near the Dutch border.",
        "We took the invitation before the Lord in prayer, and both of us felt that He was leading us there.",
        "And so, we went."
      ]
    },
    {
      "heading": "A little farm near the Dutch border",
      "paragraphs": [
        "Separated from the Netherlands by nothing more than an open field, Teen Challenge is situated on a beautiful, traditional farm in the German countryside.",
        "Horses, chickens, pigs, gardens and workshops surround the property, and there is always something to do.",
        "But beyond the beauty and simplicity of the surroundings, something far more precious is taking place.",
        "Lives are being rebuilt, hearts are discovering the love of the Father, and men with very different backgrounds are learning what it means to walk with Jesus.",
        "One of the first things that amazed us was their hunger for Christ.",
        "They genuinely wanted to know Him personally, not merely know about Him.",
        "Their willingness to change, to learn and to find freedom from the things that had held them captive deeply touched us.",
        "What a privilege it was to share a small part of their journey with Jesus."
      ]
    },
    {
      "heading": "Discipleship in everyday life",
      "paragraphs": [
        "Every morning began with breakfast together at eight o'clock, followed by Bible study.",
        "On several occasions, we had the opportunity to lead these studies, speaking about the love of God and how His character is revealed throughout Scripture.",
        "We explored different passages from the Old Testament, discovering how even some of God's most misunderstood actions reveal His loving nature.",
        "We wanted the men to understand that the Father is not distant or reluctant to love them.",
        "Jesus is the perfect revelation of the Father's heart.",
        "We also spoke about prayer, intimacy with God and how to cultivate an awareness of His presence in everyday life.",
        "After Bible study, we would get to work around the farm.",
        "Some days we gathered autumn leaves, installed an owl house in a tree or assembled a lawn tractor together.",
        "On another occasion, we went into a forest five kilometers away to collect natural decorations for Christmas.",
        "There were creative workshops, woodworking and even afternoons spent baking cookies to give away.",
        "We shared our meals, worked side by side and spent some of our evenings worshipping and praying together.",
        "The seemingly ordinary moments often became opportunities for meaningful conversations.",
        "Discipleship does not happen exclusively behind a pulpit or inside a classroom.",
        "Sometimes, it happens around a kitchen table, while assembling a lawn tractor or simply taking the time to listen to someone."
      ]
    },
    {
      "heading": "Encountering the Father's love",
      "paragraphs": [
        "Before ministering to the men, we asked the Lord how He wanted us to serve them.",
        "Both of us felt that the Holy Spirit was leading us to invest especially in personal, one-to-one conversations.",
        "Throughout our time there, we witnessed some beautiful moments.",
        "After one of our Bible studies about the love of God, Matei asked the men who among them wanted to experience the Father's love.",
        "Most of them responded.",
        "As Matei prayed with each of them individually, we witnessed how deeply they were touched by the Holy Spirit.",
        "There were tears, embraces and moments of genuine tenderness as we experienced the love of God together.",
        "The Father's love is not merely a theological concept to be understood, but a reality we are invited to experience personally.",
        "On another occasion, while Larisa was helping in the kitchen, one of the men approached her with a question.",
        "He wanted to understand how we had come to know the Father's heart so clearly, because he had never heard anyone speak about God's love in quite that way before.",
        "Larisa explained that there was nothing special about us. We simply have a hunger to know Jesus more.",
        "She encouraged him to open his Bible, seek the Lord personally and allow the Holy Spirit to reveal the Father to him through His Word.",
        "This was at the heart of everything we wanted to communicate during our time there.",
        "We can encourage people, pray with them and point them toward Jesus, but we cannot know Him on their behalf.",
        "Each of us is invited to discover the Father personally through His Word and by His Spirit.",
        "Another young man approached Matei and asked for prayer concerning some things he was struggling with.",
        "After praying together, he described feeling as though a burden had been lifted from him. He spoke of feeling lighter and filled with life and light.",
        "During our worship and prayer evenings, the Holy Spirit also gave us words of encouragement and prophetic words for the men.",
        "Seeing how deeply they were touched, and hearing them confirm what was being spoken into their lives, reminded us once again of how intimately the Father knows each of His children.",
        "He knows their stories, their struggles and the deepest places of their hearts."
      ]
    },
    {
      "heading": "A family, not merely a program",
      "paragraphs": [
        "Something that deeply impressed us was the heart of the team and volunteers serving at Teen Challenge.",
        "Although there is leadership, structure and mutual respect, the leaders do not position themselves above the men.",
        "Instead, they treat them as friends.",
        "Whether it was sharing a meal, buying coffee for everyone, working together or simply giving someone a hug, their affection and empathy were evident in the smallest gestures.",
        "It felt like a family.",
        "One of the leaders had personally gone through the Teen Challenge program and had afterward decided to dedicate his life to serving others facing similar struggles.",
        "What a beautiful picture of redemption.",
        "Someone who has received grace is now dedicating his life to helping others discover that same grace in Christ.",
        "This is what the Kingdom of God is about.",
        "Jesus Himself came not to be served, but to serve, and it was beautiful to witness His heart reflected in the people working there."
      ]
    },
    {
      "heading": "What the Lord taught us",
      "paragraphs": [
        "Although we went to Teen Challenge to serve, the Lord also taught us so much through the people we met.",
        "For Matei, it was a profound reminder that God does not look at people the way the world often does.",
        "He looks at the heart.",
        "Each of these men came with a different past, yet none of their stories was beyond God's ability to redeem.",
        "Experiencing something of the depth of the Father's love for them was incredibly precious.",
        "For Larisa, it was a reminder of the immense value every person carries in the eyes of Christ.",
        "The world may look at someone and see their mistakes, addictions or circumstances, but Christ sees them differently.",
        "Somewhere in the German countryside, on a little farm beside the Dutch border, there are men whose lives are immensely precious to God.",
        "What is happening there may go unnoticed by much of the world, but it carries eternal significance.",
        "The seeds of the Word being planted, the lives being transformed and the personal relationships with Jesus being cultivated are treasures of eternal value.",
        "There was also a surprisingly practical lesson for both of us.",
        "The men do not have access to personal phones or computers during their time in the program.",
        "Seeing how they lived challenged us to reconsider how much of our own time we spend on our phones.",
        "As we intentionally began putting our phones aside, we discovered how much more time there seemed to be in a day.",
        "More time for conversations, relationships, prayer and simply being present.",
        "There is so much life beyond our screens."
      ]
    },
    {
      "heading": "The privilege of serving together",
      "paragraphs": [
        "We would also love to thank everyone who has chosen to partner with us in the vision the Lord has placed on our hearts.",
        "Through your prayers, generosity and encouragement, you have made it possible for us to spend these two weeks serving and investing in the lives of these men.",
        "Through your partnership, you are helping us reach people with the life-transforming message of the Gospel.",
        "You are part of what Jesus is doing in their lives, and we are deeply grateful that we get to serve His Kingdom together.",
        "Thank you for walking alongside us."
      ]
    },
    {
      "heading": "No one is beyond His redeeming love",
      "paragraphs": [
        "If there is one truth we would love for you to take away from our time at Teen Challenge, it is that no person's past places them beyond the reach of Jesus Christ.",
        "God does not define people by their outward appearance, their achievements or their failures.",
        "He looks at the heart.",
        "“People look at the outward appearance, but the LORD looks at the heart.” — 1 Samuel 16:7",
        "Regardless of where someone comes from, what they have done or what they have struggled with, the invitation of the Gospel remains open to them.",
        "“Everyone who calls on the name of the Lord will be saved.” — Romans 10:13",
        "What a privilege it is to carry this message.",
        "And what a beautiful Savior we have.",
        "All glory belongs to Jesus.",
        "With love,",
        "Matei & Larisa"
      ]
    }
  ]
}, author }, {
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
  "cover": "/images/journal/why-we-keep-a-journal.webp",
  "coverPosition": "center 29%",
  "title": "Dincolo de trecut, răscumpărați prin dragoste: O experiență la Teen Challenge",
  "excerpt": "Două săptămâni la o fermă lângă granița cu Olanda, descoperind dragostea răscumpărătoare a Tatălui prin ucenicizarea de zi cu zi.",
  "category": "Slujire",
  "date": "6 decembrie 2026",
  "coverAlt": "Matei și Larisa Bumb la plimbare cu o alpaca, pe o alee mărginită de copaci",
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
      ]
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
        "Am vorbit și despre rugăciune, intimitatea cu Dumnezeu și despre cum putem cultiva conștientizarea prezenței Sale în viața de zi cu zi.",
        "După studiul biblic, mergeam să lucrăm la fermă.",
        "În unele zile adunam frunzele de toamnă, montam o căsuță pentru bufnițe într-un copac sau asamblam împreună un tractor de tuns iarba.",
        "Într-o altă zi am mers într-o pădure aflată la cinci kilometri distanță, pentru a aduna decorațiuni naturale de Crăciun.",
        "Am avut ateliere creative, am lucrat cu lemnul și am petrecut timp pregătind biscuiți pe care să-i dăruim.",
        "Mâncam împreună, lucram cot la cot, iar unele seri le petreceam în închinare și rugăciune.",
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
        "Au fost lacrimi, îmbrățișări și momente de tandrețe sinceră, în timp ce experimentam împreună dragostea lui Dumnezeu.",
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
      ]
    }
  ]
}, author }, {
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
