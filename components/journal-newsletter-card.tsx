"use client";

import Link from "next/link";
import { Mail, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import styles from "./blog-article.module.css";

const copy = {
  en: {
    title: "Join our newsletter",
    description: "Get our next journal entry and occasional updates from wherever God leads us.",
    name: "Your full name", email: "Your email address", submit: "Subscribe", busy: "Subscribing…", done: "Subscribed",
    privacy: "Unsubscribe at any time.", privacyLink: "Privacy policy", privacyHref: "/privacy",
    success: "You’re on the list!", error: "We couldn’t subscribe you. Please check your details and try again.",
    manage: "Manage or cancel your subscription",
  },
  ro: {
    title: "Abonează-te la newsletter",
    description: "Primește următorul articol din jurnal și vești din locurile în care ne călăuzește Dumnezeu.",
    name: "Numele tău complet", email: "Adresa ta de email", submit: "Abonează-te", busy: "Se procesează…", done: "Abonat",
    privacy: "Te poți dezabona oricând.", privacyLink: "Politica de confidențialitate", privacyHref: "/privacy",
    success: "Te-ai abonat!", error: "Nu am reușit să te abonăm. Verifică datele și încearcă din nou.",
    manage: "Gestionează sau anulează abonamentul",
  },
} as const;

export function JournalNewsletterCard({ locale }: { locale: "en" | "ro" }) {
  const t = copy[locale];
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [manageUrl, setManageUrl] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || done) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setFailed(false);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), website: data.get("website"), consent: true }),
      });
      const result = await response.json() as { ok?: boolean; unsubscribeUrl?: string };
      if (!response.ok || !result.ok) throw new Error("Signup failed");
      if (result.unsubscribeUrl?.startsWith("/unsubscribe?token=")) setManageUrl(result.unsubscribeUrl);
      setDone(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside id="journal-newsletter" className={styles.newsletterCard} aria-labelledby="journal-newsletter-title">
      <h2 id="journal-newsletter-title" className={styles.newsletterHeading}>{t.title}</h2>
      <p className={styles.newsletterDescription}>{t.description}</p>
      <form className={styles.newsletterForm} onSubmit={submit} aria-labelledby="journal-newsletter-title">
        <label className={styles.newsletterField}>
          <UserRound size={18} aria-hidden="true" />
          <input name="name" type="text" autoComplete="name" aria-label={t.name} placeholder={t.name} minLength={2} maxLength={120} required disabled={busy || done} />
        </label>
        <label className={styles.newsletterField}>
          <Mail size={18} aria-hidden="true" />
          <input name="email" type="email" autoComplete="email" aria-label={t.email} placeholder={t.email} maxLength={254} required disabled={busy || done} />
        </label>
        <label className={styles.newsletterTrap} aria-hidden="true">Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button className={styles.newsletterSubmit} type="submit" disabled={busy || done}>
          {done ? t.done : busy ? t.busy : t.submit}
        </button>
        {(failed || done) && <p className={styles.newsletterFeedback} role="status">{failed ? t.error : t.success}{done && manageUrl && <> <Link href={manageUrl}>{t.manage}</Link></>}</p>}
      </form>
      <p className={styles.newsletterPrivacy}>{t.privacy} <Link href={t.privacyHref}>{t.privacyLink}</Link></p>
    </aside>
  );
}
