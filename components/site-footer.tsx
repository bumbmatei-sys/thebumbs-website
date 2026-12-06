"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUp, Globe2 } from "lucide-react";

const WHATSAPP_LOGO = "/images/social/whatsapp.svg";
const INSTAGRAM_LOGO = "/images/social/instagram.png";
const FACEBOOK_LOGO = "/images/social/facebook.svg";

const explore = [
  {href:"/",label:"Home"},
  {href:"/about",label:"About us"},
  {href:"/journal",label:"Journal"},
];
const participate = [
  {href:"/partner",label:"Partner with us"},
  {href:"/#stay-connected",label:"Newsletter"},
];

export function SiteFooter() {
  const path = usePathname();
  const ro = path === "/ro" || path.startsWith("/ro/");
  const normalizedPath = path.replace(/\/$/, "");
  const hasNarration = ["/about", "/journal/why-were-keeping-a-journal", "/journal/why-partners-not-donors"].includes(normalizedPath);
  return (
    <footer className="footer site-footer" aria-label="Website footer">
      <div className="site-footer-grid">
        <div className="site-footer-lead">
          <span className="eyebrow">MATEI &amp; LARISA BUMB</span>
          <h2>{ro ? "Până când întreaga lume va auzi." : "Until the whole world hears."}</h2>
          <p>{ro ? "Vestind Evanghelia, investind în oameni și invitându-i pe alții să ia parte la ceea ce face Dumnezeu printre națiuni." : "Sharing the Gospel, walking with people, and inviting others to be part of what God is doing across nations."}</p>
        </div>
        <nav className="site-footer-links" aria-label="Footer navigation">
          <div className="site-footer-link-group">
            <h3>{ro ? "Explorează" : "Explore"}</h3>
            {explore.map(({href,label})=><Link key={href} href={ro && href === "/" ? "/ro" : ro && (href === "/journal" || href === "/about") ? "/ro" + href : href}>{ro ? ({"Home":"Acasă","About us":"Despre noi","Journal":"Jurnal"}[label] || label) : label}</Link>)}
          </div>
          <div className="site-footer-link-group">
            <h3>{ro ? "Implică-te" : "Get involved"}</h3>
            {participate.map(({href,label})=><Link key={href} href={ro && href === "/partner" ? "/ro/partner" : href}>{ro && label === "Partner with us" ? "Devino Partener" : label}</Link>)}
          </div>
        </nav>
      </div>
      <Link className="footer-wordmark" href={ro ? "/ro#intro-tunnel" : "/#intro-tunnel"} aria-label="THEBUMBS — go to homepage"><span className="footer-wordmark-text" aria-hidden="true">THEBUMB<span className="footer-wordmark-last">S</span></span></Link>
      <nav id="footer-destinations" className="site-footer-destinations" aria-label={ro ? "Rețele sociale" : "Social links"}>
        <a href="https://whatsapp.com/channel/0029Vb6jl7GEAKW7CeyUOx01" target="_blank" rel="noopener noreferrer" aria-label={ro ? "Canal WhatsApp" : "WhatsApp channel"}><img className="site-footer-social-icon" src={WHATSAPP_LOGO} alt="" width="24" height="24" /></a>
        <a href="https://instagram.com/mateibumb" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img className="site-footer-social-icon" src={INSTAGRAM_LOGO} alt="" width="24" height="24" /></a>
        <a href="https://www.facebook.com/share/1F3zUkkWkk/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img className="site-footer-social-icon" src={FACEBOOK_LOGO} alt="" width="24" height="24" /></a>
        <a href="https://calltoreset.site/" target="_blank" rel="noopener noreferrer" aria-label="Call to Reset" title="Call to Reset"><Globe2 size={24} aria-hidden="true" /></a>
      </nav>
      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} Matei &amp; Larisa Bumb. {ro ? "Toate drepturile rezervate." : "All rights reserved."}</span>
        <nav aria-label="Legal and site information">
          <Link href="/privacy">{ro ? "Confidențialitate" : "Privacy"}</Link>
          <Link href="/terms">{ro ? "Termeni și condiții" : "Terms"}</Link>
          {hasNarration && <span>Audio narration is AI-generated.</span>}
          <a href="#main-content" className="site-footer-back">{ro ? "Înapoi sus" : "Back to top"} <ArrowUp size={14} aria-hidden="true"/></a>
        </nav>
      </div>
    </footer>
  );
}
