"use client";

import { useState } from "react";
import { PartnershipDialog } from "./partnership-dialog";
import styles from "./monthly-partnership.module.css";

const tiers = [50, 100, 200, 500, 1000] as const;
const goal = 6000;
const copy = {
  en: { eyebrow:"MONTHLY PARTNERSHIP", heading:"Different contributions. One shared mission.", intro:"Through regular partnership, you help cover the practical costs of preaching the Gospel, making disciples and serving wherever God leads us.", goal:"Ongoing monthly goal after May 22", goalNote:"Our immediate need is $27,400 to cover January through May 22, 2027. All financial contributions during this period count toward this goal. Beyond May, our ongoing partnership goal is $6,000 per month to sustain our ministry and future mission trips.", choose:"Choose an amount", monthly:"Monthly", once:"One-time", custom:"Other amount", customLabel:"Amount in US dollars", month:"/ month", selected:"Your selected amount", share:"of our ongoing monthly goal after May 22", next:"Give", note:"At the moment, our website does not support automatic recurring donations. If you choose monthly partnership, please make your contribution manually each month using your preferred payment method.", equal:"Every partnership matters, regardless of the amount." },
  ro: { eyebrow:"PARTENERIAT LUNAR", heading:"Contribuții diferite. Aceeași misiune.", intro:"Prin sprijinul regulat, ne ajuți să acoperim cheltuielile necesare pentru a vesti Evanghelia, a face ucenici și a sluji oriunde ne conduce Dumnezeu.", goal:"Obiectiv lunar pentru lucrarea pe termen lung, după 22 mai", goalNote:"Nevoia noastră imediată este de 27.400 USD pentru perioada ianuarie–22 mai 2027. Toate contribuțiile financiare din această perioadă susțin acest obiectiv. După luna mai, obiectivul nostru de parteneriat lunar este de 6.000 USD pentru a susține lucrarea și viitoarele călătorii misionare.", choose:"Alege o sumă", monthly:"Lunar", once:"O singură dată", custom:"Altă sumă", customLabel:"Suma în dolari americani", month:"/ lună", selected:"Suma aleasă", share:"din obiectivul nostru lunar de după 22 mai", next:"Dăruiește", note:"Momentan, site-ul nostru nu permite donații recurente automate. Dacă alegi parteneriatul lunar, te rugăm să dăruiești manual în fiecare lună, prin metoda de plată preferată.", equal:"Fiecare parteneriat contează, indiferent de sumă." }
};

export function MonthlyPartnership({locale = "en"}:{locale?:"en"|"ro"}) {
  const c = copy[locale];
  const [frequency, setFrequency] = useState<"monthly"|"once">("monthly");
  const [choice, setChoice] = useState<number|"custom"|null>(null);
  const [custom, setCustom] = useState("");
  const [openRequest, setOpenRequest] = useState(0);
  const raw = choice === "custom" ? Number(custom) : choice;
  const amount = raw !== null && Number.isFinite(raw) && raw >= .01 && raw <= 100000 && Math.abs(raw*100-Math.round(raw*100))<.00001 ? raw : null;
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
        {choice==="custom"&&<label className={styles.custom}>{c.customLabel}<input type="number" inputMode="decimal" min="0.01" max="100000" step="0.01" value={custom} onChange={e=>setCustom(e.target.value)}/></label>}
      </fieldset>
      {amount!==null&&<div className={styles.selected} aria-live="polite"><span>{c.selected}</span><strong>{money(amount)}{frequency==="monthly"&&<small> {c.month}</small>}</strong>{frequency==="monthly"&&<p>{percent.format(amount/goal)} {c.share}</p>}</div>}
      <button className="button" type="button" onClick={()=>setOpenRequest(n=>n+1)}>{c.next}</button>
      {frequency==="monthly"&&<p className={styles.note}>{c.note}</p>}
      <p className={styles.equal}>{c.equal}</p>
    </div>
    <PartnershipDialog locale={locale} initialAmount={amount} initialFrequency={frequency} openRequest={openRequest}/>
  </section>;
}
