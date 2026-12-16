"use client";

import { useState } from "react";
import styles from "./monthly-partnership.module.css";

const tiers = [50, 100, 200, 500, 1000] as const;
const goal = 6000;
const copy = {
  en: { eyebrow:"MONTHLY PARTNERSHIP", heading:"Different contributions. One shared mission.", intro:"Through regular partnership, you help cover the practical costs of preaching the Gospel, making disciples and serving wherever God leads us.", goal:"Monthly funding goal", goalNote:"Our goal for ministry travel, training, outreach and essential living expenses.", choose:"Choose an amount", monthly:"Monthly", once:"One-time", custom:"Other amount", customLabel:"Amount in US dollars", month:"/ month", selected:"Your selected amount", share:"of our monthly goal", next:"See ways to give", note:"Choose any amount you feel comfortable giving. For monthly support, arrange a recurring transfer where your payment provider allows it, or give each month. Selecting an amount here does not create a payment or subscription.", equal:"Every partnership matters, regardless of the amount." },
  ro: { eyebrow:"PARTENERIAT LUNAR", heading:"Contribuții diferite. Aceeași misiune.", intro:"Prin sprijinul regulat, ne ajuți să acoperim cheltuielile necesare pentru a vesti Evanghelia, a face ucenici și a sluji oriunde ne conduce Dumnezeu.", goal:"Obiectiv lunar de susținere", goalNote:"Obiectivul nostru pentru călătorii misionare, pregătire, evanghelizare și cheltuieli de trai esențiale.", choose:"Alege o sumă", monthly:"Lunar", once:"O singură dată", custom:"Altă sumă", customLabel:"Suma în dolari americani", month:"/ lună", selected:"Suma aleasă", share:"din obiectivul nostru lunar", next:"Vezi modalitățile de a dărui", note:"Alege orice sumă dorești și îți permiți să dăruiești. Pentru sprijin lunar, poți configura un transfer recurent dacă serviciul de plată permite acest lucru sau poți dărui în fiecare lună. Alegerea unei sume aici nu inițiază o plată sau un abonament.", equal:"Fiecare parteneriat contează, indiferent de sumă." }
};

export function MonthlyPartnership({locale = "en"}:{locale?:"en"|"ro"}) {
  const c = copy[locale];
  const [frequency, setFrequency] = useState<"monthly"|"once">("monthly");
  const [choice, setChoice] = useState<number|"custom"|null>(null);
  const [custom, setCustom] = useState("");
  const raw = choice === "custom" ? Number(custom) : choice;
  const amount = raw !== null && Number.isFinite(raw) && raw > 0 ? raw : null;
  const money = (value:number) => new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", {style:"currency",currency:"USD",maximumFractionDigits:2}).format(value);
  const percent = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", {style:"percent",maximumFractionDigits:1});
  return <section className={styles.section} aria-labelledby="monthly-partnership-title">
    <div className={styles.story}>
      <span className="eyebrow">{c.eyebrow}</span>
      <h3 id="monthly-partnership-title">{c.heading}</h3>
      <p>{c.intro}</p>
      <div className={styles.goal}><span>{c.goal}</span><strong>{money(goal)} <small>{c.month}</small></strong><p>{c.goalNote}</p></div>
    </div>
    <div className={styles.selector}>
      <div className={styles.frequency} role="group" aria-label={locale === "ro" ? "Frecvență" : "Giving frequency"}>
        <button type="button" aria-pressed={frequency === "monthly"} onClick={()=>setFrequency("monthly")}>{c.monthly}</button>
        <button type="button" aria-pressed={frequency === "once"} onClick={()=>setFrequency("once")}>{c.once}</button>
      </div>
      <fieldset className={styles.choices}>
        <legend>{c.choose}</legend>
        {tiers.map(tier=><label key={tier} className={styles.choice}><input type="radio" name="partner-amount" checked={choice===tier} onChange={()=>setChoice(tier)}/><span><strong>{money(tier)}</strong>{frequency==="monthly"&&<small> {c.month}</small>}</span></label>)}
        <label className={styles.choice}><input type="radio" name="partner-amount" checked={choice==="custom"} onChange={()=>setChoice("custom")}/><span>{c.custom}</span></label>
        {choice==="custom"&&<label className={styles.custom}>{c.customLabel}<input type="number" inputMode="decimal" min="0.01" step="0.01" value={custom} onChange={e=>setCustom(e.target.value)}/></label>}
      </fieldset>
      {amount!==null&&<div className={styles.selected} aria-live="polite"><span>{c.selected}</span><strong>{money(amount)}{frequency==="monthly"&&<small> {c.month}</small>}</strong>{frequency==="monthly"&&<p>{percent.format(amount/goal)} {c.share}</p>}</div>}
      <a className="button partner-hero-action" href="#giving">{c.next} <span aria-hidden="true">↓</span></a>
      <p className={styles.note}>{c.note}</p>
      <p className={styles.equal}>{c.equal}</p>
    </div>
  </section>;
}
