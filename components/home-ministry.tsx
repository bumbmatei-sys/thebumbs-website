"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { EvangelismBootcampText } from "@/components/evangelism-bootcamp-link";
import styles from "./home-ministry.module.css";
import partnerLayout from "./partner-layout.module.css";

const copy = {
  en: {
    impactLabel: "FROM THE MISSION FIELD",
    impactTitle: "More than numbers. People loved by God.",
    impactIntro: "Every opportunity to share the Gospel reminds us that the mission is about people. Here is a glimpse of the journey so far.",
    thailandLabel: "CHIANG RAI, THAILAND · NOVEMBER 2025",
    thailandNumber: "≈5,000",
    thailandText: "People responded to the Gospel during the evangelistic crusade where we served alongside the ministry teams.",
    thailandAlt: "A woman holding a walking frame on stage at the Chiang Rai evangelistic crusade",
    readStory: "Read the story",
    orlandoLabel: "ORLANDO, USA · 2026",
    orlandoNumber: "5 months",
    orlandoText: "Serving alongside Nations Church through youth ministry, events and street evangelism.",
    germanyLabel: "GERMANY · 2026",
    germanyNumber: "6 months",
    germanyText: "Preaching, evangelism, personal discipleship and practical service, including at Teen Challenge.",
    journal: "Explore the journal",
    nextLabel: "THE NEXT CHAPTER",
    nextTitle: "Until the whole world hears.",
    nextIntro: "We are preparing for the next season of ministry, trusting God to guide us as we go.",
    plans: [
      { date:"JAN – APR 2027", place:"Orlando, USA", description:"Evangelism Bootcamp with Christ for all Nations, preparing for the mission in Africa." },
      { date:"APR – MAY 2027 · PLANNED", place:"Tanzania", description:"Evangelism and ministry alongside local churches, followed by a return to Orlando to complete Bootcamp." },
      { date:"BEYOND BOOTCAMP · IN PRAYER", place:"Asia and beyond", description:"Praying about future opportunities to share the Gospel. Destinations and dates are not yet confirmed." },
    ],
    explore:"Explore the vision",
  },
  ro: {
    impactLabel: "DE PE CÂMPUL DE MISIUNE",
    impactTitle: "Mai mult decât cifre. Oameni iubiți de Dumnezeu.",
    impactIntro: "Fiecare ocazie de a vesti Evanghelia ne amintește că misiunea este despre oameni. Iată câteva momente din călătoria noastră de până acum.",
    thailandLabel: "CHIANG RAI, THAILANDA · NOIEMBRIE 2025",
    thailandNumber: "≈5.000",
    thailandText: "De oameni au răspuns Evangheliei în cadrul evenimentului de evanghelizare la care am slujit alături de echipele de misiune.",
    thailandAlt: "O femeie ținând un cadru de mers pe scena evenimentului de evanghelizare din Chiang Rai",
    readStory: "Citește povestea",
    orlandoLabel: "ORLANDO, SUA · 2026",
    orlandoNumber: "5 luni",
    orlandoText: "Am slujit alături de Nations Church în lucrarea cu tinerii, la evenimente și prin evanghelizare stradală.",
    germanyLabel: "GERMANIA · 2026",
    germanyNumber: "6 luni",
    germanyText: "Predicare, evanghelizare, ucenicie personală și slujire practică, inclusiv la Teen Challenge.",
    journal: "Explorează jurnalul",
    nextLabel: "URMĂTORUL CAPITOL",
    nextTitle: "Până când întreaga lume va auzi.",
    nextIntro: "Ne pregătim pentru o nouă etapă a slujirii, încrezându-ne în călăuzirea lui Dumnezeu.",
    plans: [
      { date:"IAN – APR 2027", place:"Orlando, SUA", description:"Evangelism Bootcamp, programul Christ for all Nations, pentru pregătirea misiunii din Africa." },
      { date:"APR – MAI 2027 · ÎN PLAN", place:"Tanzania", description:"Evanghelizare și slujire alături de bisericile locale, urmate de întoarcerea în Orlando pentru a încheia programul Bootcamp." },
      { date:"DUPĂ BOOTCAMP · ÎN RUGĂCIUNE", place:"Asia și mai departe", description:"Ne rugăm pentru noi oportunități de a vesti Evanghelia. Destinațiile și datele nu sunt încă stabilite." },
    ],
    explore:"Descoperă viziunea",
  },
} as const;

export function HomeMinistry({locale="en"}:{locale?:"en"|"ro"}) {
  const c = copy[locale];
  const root = locale === "ro" ? "/ro" : "";
  const roadmap = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = roadmap.current;
    if (!list || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = Array.from(list.children);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "true");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
    steps.forEach(step => {
      // Only hide steps not yet on screen; the server-rendered list stays readable without JS.
      if (step.getBoundingClientRect().top > window.innerHeight - 24) {
        step.setAttribute("data-visible", "false");
        observer.observe(step);
      }
    });
    return () => {
      observer.disconnect();
      steps.forEach(step => step.removeAttribute("data-visible"));
    };
  }, []);
  return <>
    <section className={styles.section} aria-labelledby="home-impact-title">
      <header className={styles.intro}>
        <span className="eyebrow">{c.impactLabel}</span>
        <h2 id="home-impact-title">{c.impactTitle}</h2>
        <p>{c.impactIntro}</p>
      </header>
      <figure className={styles.feature}>
        <div><img src="https://s3.us-east-1.amazonaws.com/cfanweb.crusades/11252025-chiang-rai-thailand-crusade-2025/25%20THA%20ChR%20MD3-16725.jpg" alt={c.thailandAlt} loading="lazy" decoding="async" style={{aspectRatio:"3/2",objectPosition:"center"}}/><a href="https://cfan.org/crusades/chiang-rai-thailand-crusade-2025" target="_blank" rel="noopener noreferrer" style={{display:"block",fontSize:".75rem",color:"var(--muted)",marginTop:".5rem"}}>{locale==="ro"?"Foto: Christ for all Nations (CfaN)":"Photo: Christ for all Nations (CfaN)"}</a></div>
        <figcaption className={styles.featureCaption}>
          <span className="eyebrow">{c.thailandLabel}</span>
          <strong className={styles.number}>{c.thailandNumber}</strong>
          <p>{c.thailandText}</p>
          <Link className={styles.textLink} href={root+"/journal/when-jesus-is-worth-everything"}>{c.readStory}</Link>
        </figcaption>
      </figure>
      <div className={styles.highlights}>
        <article>
          <span className="eyebrow">{c.orlandoLabel}</span>
          <h3>{c.orlandoNumber}</h3><p>{c.orlandoText}</p>
        </article>
        <article>
          <span className="eyebrow">{c.germanyLabel}</span>
          <h3>{c.germanyNumber}</h3><p>{c.germanyText}</p>

        </article>
      </div>
      <Link className="button" href={root+"/journal"}>{c.journal}</Link>
    </section>
    <section className={styles.section+" "+styles.next} aria-labelledby="home-next-title">
      <header className={styles.intro}>
        <span className="eyebrow">{c.nextLabel}</span>
        <h2 id="home-next-title">{c.nextTitle}</h2>
        <p>{c.nextIntro}</p>
        <Link className="button" href={root+"/partner"}>{c.explore}</Link>
      </header>
      <ol ref={roadmap} className={partnerLayout.timeline+" "+styles.roadmap}>
        {c.plans.map(plan=><li key={plan.place}>
          <span className="eyebrow">{plan.date}</span><h3>{plan.place}</h3><p><EvangelismBootcampText text={plan.description}/></p>
        </li>)}
      </ol>
    </section>
  </>;
}
