"use client";

import { useState } from "react";
import styles from "./partner-budget.module.css";

const categories = [
  { en: "Bootcamp & Tanzania", ro: "Bootcamp și Tanzania", min: 12000, max: 12000, color: "#C96A50" },
  { en: "Living expenses in Orlando", ro: "Cheltuieli de trai în Orlando", min: 5000, max: 5000, color: "#C6A46B" },
  { en: "Accommodation in Orlando", ro: "Cazare în Orlando", min: 4000, max: 5000, color: "#8C9369" },
  { en: "Transportation", ro: "Transport", min: 3000, max: 3000, color: "#72949C" },
  { en: "Equipment", ro: "Echipamente", min: 2500, max: 2500, color: "#A78A9E" },
  { en: "Cluj–Orlando flights", ro: "Zboruri Cluj–Orlando", min: 2400, max: 2400, color: "#D8C6B0" },
] as const;

const copy = {
  en: {
    period: "ORLANDO & TANZANIA · JAN–MAY 2027",
    heading: "Our estimated budget",
    intro: "The following estimates cover both of us for this season of training and ministry. The Bootcamp and Tanzania allowance includes travel and living costs during the Africa mission.",
    range: "Estimated total range",
    controls: "Budget estimate",
    scenarios: ["Lower", "Midpoint", "Upper"],
    total: "Estimated total",
    category: "Expense",
    amount: "USD",
    share: "Share",
    note: "Figures are planning estimates, not actual expenditure or a fixed allocation of every gift. Future missions in Asia are not included.",
  },
  ro: {
    period: "ORLANDO ȘI TANZANIA · IAN–MAI 2027",
    heading: "Bugetul nostru estimativ",
    intro: "Estimările de mai jos ne privesc pe amândoi pentru această perioadă de pregătire și slujire. Suma pentru Bootcamp și Tanzania include transportul și cheltuielile de trai din timpul misiunii în Africa.",
    range: "Intervalul estimat",
    controls: "Estimarea bugetului",
    scenarios: ["Minim", "Mediu", "Maxim"],
    total: "Total estimat",
    category: "Cheltuială",
    amount: "USD",
    share: "Pondere",
    note: "Sumele sunt estimări pentru planificare, nu cheltuieli efective și nici o repartizare fixă a fiecărui dar. Misiunile viitoare din Asia nu sunt incluse.",
  },
};

export function PartnerBudget({ locale = "en" }: { locale?: "en" | "ro" }) {
  const [scenario, setScenario] = useState(1);
  const c = copy[locale];
  const format = (n: number) => new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", { maximumFractionDigits: 0 }).format(n);
  const money = (n: number) => locale === "ro" ? format(n) + " USD" : "$" + format(n);
  const minimum = categories.reduce((sum, item) => sum + item.min, 0);
  const maximum = categories.reduce((sum, item) => sum + item.max, 0);
  const values = categories.map(item => item.min + (item.max - item.min) * scenario / 2);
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
        <div className={styles.range}><span>{c.range}</span><strong>{money(minimum)} – {money(maximum)}</strong></div>
      </figcaption>
      <div className={styles.controls} role="group" aria-label={c.controls}>
        {c.scenarios.map((label, index) => (
          <button key={label} type="button" aria-pressed={scenario === index} onClick={() => setScenario(index)}>{label}</button>
        ))}
      </div>
      <div className={styles.visual}>
        <div className={styles.donut}>
          <svg viewBox="0 0 220 220" aria-hidden="true" focusable="false">
            <circle cx="110" cy="110" r="87" fill="none" stroke="var(--line)" strokeWidth="24" />
            {segments.map((segment, i) => (
              <circle key={categories[i].en} cx="110" cy="110" r="87" fill="none" stroke={categories[i].color} strokeWidth="24" pathLength="100" strokeDasharray={Math.max(0,segment.percent - .65) + " " + (100 - Math.max(0,segment.percent - .65))} strokeDashoffset={-segment.offset} transform="rotate(-90 110 110)" />
            ))}
          </svg>
          <div className={styles.center} aria-live="polite"><span>{c.total}</span><strong>{money(total)}</strong></div>
        </div>
        <div className={styles.details}>
          <table>
            <thead><tr><th scope="col">{c.category}</th><th scope="col">{c.amount}</th><th scope="col">{c.share}</th></tr></thead>
            <tbody>{categories.map((item, i) => (
              <tr key={item.en}><th scope="row"><span className={styles.swatch} style={{background:item.color}} />{item[locale]}</th><td>{format(values[i])}</td><td>{Math.round(segments[i].percent)}%</td></tr>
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
