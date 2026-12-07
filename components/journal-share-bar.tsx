"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import type { JournalLocale } from "@/lib/blog";
import styles from "./blog-article.module.css";

const copy = {
  en: {
    share: "Share",
    copy: "Copy link",
    copied: "Link copied.",
    manual: "Article link to copy",
    facebook: "Share on Facebook",
    whatsapp: "Share on WhatsApp",
  },
  ro: {
    share: "Distribuie",
    copy: "Copiază linkul",
    copied: "Link copiat.",
    manual: "Linkul articolului de copiat",
    facebook: "Distribuie pe Facebook",
    whatsapp: "Distribuie pe WhatsApp",
  },
};

export function JournalShareBar({ url, title, locale }: { url: string; title: string; locale: JournalLocale }) {
  const labels = copy[locale];
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  function shareOnFacebook() {
    const shareUrl = new URL("https://www.facebook.com/sharer/sharer.php");
    shareUrl.searchParams.set("u", url);
    window.open(shareUrl.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <div className={styles.share} aria-label={labels.share} role="group">
      <span className={styles.kicker}>{labels.share}</span>
      <button type="button" onClick={copyLink} aria-label={labels.copy} title={labels.copy}>
        <Share2 size={15} aria-hidden="true" /> <span className={styles.shareLabel}>{labels.copy}</span>
      </button>
      <button type="button" onClick={shareOnFacebook} aria-label={labels.facebook} title={labels.facebook}><img className={styles.shareIcon} src="/images/social/facebook.svg" alt="" width={18} height={18} /><span className={styles.shareLabel}>Facebook</span></button>
      <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label={labels.whatsapp} title={labels.whatsapp}><img className={styles.shareIcon} src="/images/social/whatsapp.svg" alt="" width={18} height={18} /><span className={styles.shareLabel}>WhatsApp</span></a>
      <span role="status" className={styles.status}>{status === "copied" ? labels.copied : status === "manual" ? labels.manual : ""}</span>
      {status === "manual" && (
        <input
          type="url"
          aria-label={labels.manual}
          readOnly
          value={url}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </div>
  );
}
