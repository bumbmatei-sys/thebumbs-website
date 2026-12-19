import styles from "./partner-budget.module.css";

const categories = [
  { en: "Bootcamp & Tanzania", ro: "Bootcamp și Tanzania", amount: 12000, color: "#C96A50" },
  { en: "Living expenses in Orlando", ro: "Cheltuieli de trai în Orlando", amount: 4000, color: "#C6A46B" },
  { en: "Accommodation in Orlando", ro: "Cazare în Orlando", amount: 4000, color: "#8C9369" },
  { en: "Transportation", ro: "Transport", amount: 3000, color: "#72949C" },
  { en: "Equipment", ro: "Echipamente", amount: 2000, color: "#A78A9E" },
  { en: "Cluj–Orlando flights", ro: "Zboruri Cluj–Orlando", amount: 2400, color: "#D8C6B0" },
] as const;

const copy = {
  en: {
    period: "ORLANDO & TANZANIA · JAN–MAY 2027",
    heading: "Our estimated budget",
    intro: "This budget covers both of us from January through May 22, 2027, for our training in Orlando and the mission in Tanzania. All financial contributions during this period count toward this goal, including monthly gifts. The Bootcamp and Tanzania allowance includes travel and living costs during the Africa mission.",
    total: "Estimated total",
    category: "Expense",
    amount: "USD",
    share: "Share",
    note: "Figures are planning estimates, not actual expenditure or a fixed allocation of every gift. Future missions in Asia are not included.",
  },
  ro: {
    period: "ORLANDO ȘI TANZANIA · IAN–MAI 2027",
    heading: "Bugetul nostru estimativ",
    intro: "Bugetul acoperă cheltuielile pentru amândoi, din ianuarie până pe 22 mai 2027, pentru pregătirea din Orlando și misiunea din Tanzania. Toate contribuțiile financiare din această perioadă, inclusiv cele lunare, susțin acest obiectiv. Suma pentru Bootcamp și Tanzania include transportul și cheltuielile de trai din timpul misiunii în Africa.",
    total: "Total estimat",
    category: "Cheltuială",
    amount: "USD",
    share: "Pondere",
    note: "Sumele sunt estimări pentru planificare, nu cheltuieli efective și nici o repartizare fixă a fiecărui dar. Misiunile viitoare din Asia nu sunt incluse.",
  },
};

export function PartnerBudget({ locale = "en" }: { locale?: "en" | "ro" }) {
  const c = copy[locale];
  const format = (n: number) => new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", { maximumFractionDigits: 0 }).format(n);
  const share = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const money = (n: number) => locale === "ro" ? format(n) + " USD" : "$" + format(n);
  const values = categories.map(item => item.amount);
  const total = values.reduce((sum, value) => sum + value, 0);
  const segments = values.map((value, i) => ({
    percent: value / total * 100,
    offset: values.slice(0, i).reduce((sum, prior) => sum + prior, 0) / total * 100,
  }));
  return (
    <figure className={styles.budget} aria-labelledby="partner-budget-heading">
      <figcaption className={styles.intro}>
        <span className="eyebrow">{c.period}</span>
        <h3 id="partner-budget-heading">{c.heading}</h3>
        <p>{c.intro}</p>
      </figcaption>
      <div className={styles.visual}>
        <div className={styles.donut}>
          <svg viewBox="0 0 220 220" aria-hidden="true" focusable="false">
            <circle cx="110" cy="110" r="87" fill="none" stroke="var(--line)" strokeWidth="24" />
            {segments.map((segment, i) => (
              <circle key={categories[i].en} cx="110" cy="110" r="87" fill="none" stroke={categories[i].color} strokeWidth="24" pathLength="100" strokeDasharray={Math.max(0,segment.percent - .65) + " " + (100 - Math.max(0,segment.percent - .65))} strokeDashoffset={-segment.offset} transform="rotate(-90 110 110)" />
            ))}
          </svg>
          <div className={styles.center}><span>{c.total}</span><strong>{money(total)}</strong></div>
        </div>
        <div className={styles.details}>
          <table>
            <thead><tr><th scope="col">{c.category}</th><th scope="col">{c.amount}</th><th scope="col">{c.share}</th></tr></thead>
            <tbody>{categories.map((item, i) => (
              <tr key={item.en}><th scope="row"><span className={styles.swatch} style={{background:item.color}} />{item[locale]}</th><td>{format(values[i])}</td><td>{share.format(values[i] / total)}</td></tr>
            ))}</tbody>
            <tfoot><tr><th scope="row">{c.total}</th><td>{format(total)}</td><td>100%</td></tr></tfoot>
          </table>
          <div className={styles.bar} aria-hidden="true">{segments.map((segment, i) => <span key={categories[i].en} style={{width:segment.percent+"%",background:categories[i].color}} />)}</div>
        </div>
      </div>
      <p className={styles.note}>{c.note}</p>
    </figure>
  );
}
