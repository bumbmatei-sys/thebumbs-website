import styles from "./journal-mission-notes.module.css";

const copy = {
  en: {
    eyebrow: "Mission notes",
    heading: "Where the Holy Spirit leads.",
    intro: "Every journey has a purpose: to share Jesus, serve people, and strengthen the work of the local church.",
    items: [
      { title: "Training & preparation", place: "Orlando, United States", text: "A season of ministry training with Christ for All Nations, preparing for evangelism and outreach." },
      { title: "Tanzania outreach", place: "Tanzania", text: "We're looking forward to our next mission trip to Tanzania, where we'll spend three weeks beginning in mid-April. Our desire is to preach the Gospel to thousands of people, see lives transformed and people healed through the power of Jesus, make disciples, and work alongside local churches." },
      { title: "Looking toward Asia", place: "Asia", text: "God has placed in our hearts a desire to bring the Good News of Jesus and reveal the Father's love to people who have had little opportunity to hear the gospel." },
    ],
  },
  ro: {
    eyebrow: "Din misiune",
    heading: "Unde ne poartă Duhul Sfânt.",
    intro: "Fiecare călătorie are un scop: să-L vestim pe Isus, să-i conducem pe oameni la El și să facem ucenici.",
    items: [
      { title: "Formare și pregătire", place: "Orlando, Statele Unite", text: "Suntem într-o perioadă de doi ani de pregătire pentru slujire, evanghelizare și misiune la Christ for All Nations School of Ministry." },
      { title: "Evanghelizare în Tanzania", place: "Tanzania", text: "Așteptăm cu bucurie următoarea noastră călătorie misionară în Tanzania, unde vom petrece trei săptămâni, începând de la mijlocul lunii aprilie. Ne dorim să vestim Evanghelia miilor de oameni, să vedem vieți transformate și oameni vindecați prin puterea lui Isus, să facem ucenici și să lucrăm alături de bisericile locale." },
      { title: "Cu gândul la Asia", place: "Asia", text: "Dumnezeu a pus în inimile noastre dorința de a duce Vestea Bună despre Isus și de a arăta dragostea Tatălui unor popoare care au avut puține ocazii să audă Evanghelia." },
    ],
  },
};

export function JournalMissionNotes({ locale = "en" }: { locale?: keyof typeof copy }) {
  const notes = copy[locale];
  return (
    <section className={styles.section} aria-labelledby="mission-notes-title">
      <span className="eyebrow">{notes.eyebrow}</span>
      <h2 id="mission-notes-title">{notes.heading}</h2>
      <p className="lead">{notes.intro}</p>
      <div className={styles.grid}>
        {notes.items.map(({ title, place, text }) => (
          <article key={title}>
            <span className="eyebrow">{place}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
