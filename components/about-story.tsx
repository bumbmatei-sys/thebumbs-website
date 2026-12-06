import Link from "next/link";
import { ListenBar } from "./listen-bar";
import styles from "./about-story.module.css";

const story = {
  en: {
    heading: "About Us",
    coverAlt: "Matei and Larisa beside a stone wall with wooded hills in the background",
    intro: "We’re Matei and Larisa Bumb, a married couple from Romania. Jesus is at the center of our lives. He loved us first, gave His life for us, and rose again. Because of Him, there is forgiveness, new life, and hope. That is why we want people everywhere to hear the Gospel, encounter Jesus personally, and discover the new life found in Him.",
    ministry: "For us, ministry begins at His feet. Before we go out to tell others about Jesus, we want to remain close to Him ourselves—listening to His voice, following His leading, and depending on the Holy Spirit in everything we do. Wherever He leads us, our heart is to preach the Gospel and make disciples. Whether through street evangelism, missionary journeys, or personal conversations, our desire remains the same: to make Jesus known.",
    discipleship: "The mission doesn’t end when the crowd goes home. We don't simply want people to hear the Gospel for a moment. We long to see them follow Jesus for a lifetime. We love serving alongside local churches and walking with people as they grow in faith, find a church family, and learn to share the Gospel in their own communities.",
    invitation: "The Great Commission is something we get to carry together. This vision is bigger than the two of us, and we believe it is worth pursuing together. If you share the desire to see the Gospel reach more people and disciples raised up among the nations, we invite you to be part of this mission. Whether you pray with us, serve alongside us, or ",
    link: "partner with us financially to help carry this vision forward",
    thanks: ", we’re grateful to share in this mission with you.",
    signoff: "Until the whole world hears.",
  },
  ro: {
    heading: "Despre noi",
    coverAlt: "Matei și Larisa lângă un zid de piatră, cu dealuri împădurite în fundal",
    intro: "Suntem Matei și Larisa Bumb, un cuplu din România. Isus este în centrul vieții noastre. El ne-a iubit mai întâi, Și-a dat viața pentru noi și a înviat. Prin El găsim iertare, viață nouă și speranță. De aceea vrem ca oamenii de pretutindeni să audă Evanghelia, să-L cunoască personal pe Isus și să descopere viața nouă pe care El o oferă.",
    ministry: "Pentru noi, slujirea începe la picioarele lui Isus. Înainte de a le vorbi altora despre El, vrem să rămânem noi înșine aproape de El: să-I ascultăm glasul, să-I urmăm călăuzirea și să depindem de Duhul Sfânt în tot ceea ce facem. Oriunde ne conduce Dumnezeu, vrem să vestim Evanghelia și să facem ucenici. Fie că evanghelizăm pe stradă, mergem în călătorii misionare sau vorbim cu oamenii față în față, dorința noastră este aceeași: să-L facem cunoscut pe Isus.",
    discipleship: "Misiunea nu se încheie când mulțimea pleacă acasă. Ne dorim ca oamenii să nu se oprească la auzirea Evangheliei, ci să-L urmeze pe Isus toată viața. De aceea, ne bucurăm să slujim alături de bisericile locale, să-i ajutăm pe oameni să crească în credință, să-și găsească locul într-o biserică și să vestească mai departe Evanghelia în comunitățile lor.",
    invitation: "Marea Trimitere este o misiune pe care o putem împlini împreună. Viziunea aceasta este mai mare decât noi doi. Dacă și tu îți dorești ca tot mai mulți oameni să audă Evanghelia și să facem ucenici oriunde ne conduce Dumnezeu, te invităm să faci parte din această lucrare. Fie că te rogi alături de noi, slujești împreună cu noi sau ",
    link: "devii partener financiar în această viziune",
    thanks: ", suntem recunoscători că putem sluji împreună.",
    signoff: "Până când întreaga lume va auzi.",
  },
};

export function AboutStory({ locale }: { locale: keyof typeof story }) {
  const copy = story[locale];
  return (
    <main className={styles.page} lang={locale} aria-labelledby="about-title">
      <header className={styles.hero}>
        <h1 id="about-title">{copy.heading}</h1>
        <img
          className={styles.cover}
          src="/images/about/matei-larisa-cover.webp"
          width={1440}
          height={1254}
          alt={copy.coverAlt}
          fetchPriority="high"
          decoding="async"
        />
        {locale === "en" && <ListenBar src="/audio/about-en-cedar-warm.m4a" locale="en" />}
      </header>
      <div className={styles.copy}>
        <p>{copy.intro}</p>
        <p>{copy.ministry}</p>
        <p>{copy.discipleship}</p>
        <p>{copy.invitation}<Link href={locale === "ro" ? "/ro/partner" : "/partner"}>{copy.link}</Link>{copy.thanks}</p>
        <div className={styles.signoff} id="about-signoff">
          <p><strong>{copy.signoff}</strong></p>
          <img
            className={styles.signature}
            src="/images/about/matei-larisa-signature-height.svg"
            width={240}
            height={240}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </main>
  );
}
