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
    x: "Share on X",
    facebook: "Share on Facebook",
    whatsapp: "Share on WhatsApp",
  },
  ro: {
    share: "Distribuie",
    copy: "Copiază linkul",
    copied: "Link copiat.",
    manual: "Linkul articolului de copiat",
    x: "Distribuie pe X",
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

  return (
    <div className={styles.share} aria-label={labels.share} role="group">
      <span className={styles.kicker}>{labels.share}</span>
      <button type="button" onClick={copyLink}>
        <Share2 size={15} aria-hidden="true" /> {labels.copy}
      </button>
      <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" aria-label={labels.x}>X</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label={labels.facebook}>Facebook</a>
      <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label={labels.whatsapp}>WhatsApp</a>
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
