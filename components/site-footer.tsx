"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import styles from "./site-footer.module.css";

const copy = {
  en: {
    footer: "Website footer",
    home: "Home",
    tagline: "Until the whole world hears.",
    description: "Sharing the Gospel and walking with people wherever God leads us.",
    explore: "Explore",
    about: "About us",
    journal: "Journal",
    getInvolved: "Get involved",
    partner: "Partner with us",
    newsletter: "Newsletter",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    stayConnected: "Stay connected",
    rights: "All rights reserved.",
    back: "Back to top",
  },
  ro: {
    footer: "Subsolul site-ului",
    home: "Acasă",
    tagline: "Până când întreaga lume va auzi.",
    description: "Vestind Evanghelia și mergând alături de oameni oriunde ne conduce Dumnezeu.",
    explore: "Explorează",
    about: "Despre noi",
    journal: "Jurnal",
    getInvolved: "Implică-te",
    partner: "Devino partener",
    newsletter: "Buletin informativ",
    contact: "Contact",
    legal: "Informații legale",
    privacy: "Confidențialitate",
    terms: "Termeni și condiții",
    stayConnected: "Rămâi aproape",
    rights: "Toate drepturile rezervate.",
    back: "Înapoi sus",
  },
};

const socialLinks = [
  ["WhatsApp", "https://whatsapp.com/channel/0029Vb6jl7GEAKW7CeyUOx01"],
  ["Instagram", "https://instagram.com/mateibumb"],
  ["Facebook", "https://www.facebook.com/share/1F3zUkkWkk/"],
  ["Call to Reset", "https://calltoreset.site/"],
] as const;

const narrationRoutes = new Set([
  "/about",
  "/journal/why-were-keeping-a-journal",
  "/journal/why-partners-not-donors",
]);

export function SiteFooter() {
  const path = usePathname().replace(/\/$/, "");
  const ro = path === "/ro" || path.startsWith("/ro/");
  const locale = ro ? "ro" : "en";
  const labels = copy[locale];
  const root = ro ? "/ro" : "";
  const home = root || "/";

  return (
    <footer className={styles.footer} data-footer-design="illustrated" lang={locale} aria-label={labels.footer}>
      <img className={styles.art} src="/images/footer/bible-and-olive-branch.webp" alt="" aria-hidden="true" width={1586} height={992} loading="lazy" decoding="async" />
      <div className={styles.top}>
        <div className={styles.lead}>
          <Link className={styles.brand} href={home} aria-label={`THEBUMBS · ${labels.home}`}>THEBUMBS</Link>
          <p className={styles.kicker}>Matei &amp; Larisa Bumb</p>
          <p className={styles.tagline}>{labels.tagline}</p>
          <p className={styles.description}>{labels.description}</p>
        </div>
        <nav className={styles.group} aria-labelledby="footer-explore-label">
          <h2 id="footer-explore-label">{labels.explore}</h2>
          <Link href={home}>{labels.home}</Link>
          <Link href={`${root}/about`}>{labels.about}</Link>
          <Link href={`${root}/journal`}>{labels.journal}</Link>
        </nav>
        <nav className={styles.group} aria-labelledby="footer-involved-label">
          <h2 id="footer-involved-label">{labels.getInvolved}</h2>
          <Link href={`${root}/partner`}>{labels.partner}</Link>
          <Link href={`${home}#stay-connected`}>{labels.newsletter}</Link>
          <Link href={`${root}/contact`}>{labels.contact}</Link>
        </nav>
        <nav className={styles.group} aria-labelledby="footer-legal-label">
          <h2 id="footer-legal-label">{labels.legal}</h2>
          <Link href="/privacy">{labels.privacy}</Link>
          <Link href="/terms">{labels.terms}</Link>
          {narrationRoutes.has(path) && <p className={styles.disclosure}>Audio narration is AI-generated.</p>}
        </nav>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>© {new Date().getFullYear()} Matei &amp; Larisa Bumb. <span className={styles.rights}>{labels.rights}</span></p>
        <nav className={styles.socials} id="footer-destinations" aria-labelledby="footer-social-label">
          <h2 id="footer-social-label">{labels.stayConnected}</h2>
          <div className={styles.socialLinks}>
            {socialLinks.map(([label, href]) => <a href={href} key={label} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </div>
        </nav>
        <a href="#main-content" className={styles.back}>{labels.back} <ArrowUp size={13} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
