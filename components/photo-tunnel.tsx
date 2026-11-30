"use client";

import { useEffect, useRef, useState } from "react";

const photos = [
  { file: "01-matei-larisa-portrait.jpg", en: "Matei and Larisa together", ro: "Matei și Larisa împreună" },
  { file: "02-matei-speaking-approved.jpg", en: "Matei speaking at the microphone", ro: "Matei vorbind la microfon" },
  { file: "matei-larisa-city-walk.webp", en: "Matei and Larisa walking along a city street", ro: "Matei și Larisa la plimbare pe o stradă din oraș" },
  { file: "05-street-evangelism.jpg", en: "Sharing the Gospel outdoors", ro: "Vestind Evanghelia în aer liber" },
  { file: "prayer-at-worship-gathering.webp", en: "People praying near a stage lit in blue", ro: "Oameni rugându-se lângă o scenă luminată în albastru" },
  { file: "matei-preaching-in-city-square.webp", en: "Matei speaking into a microphone in a city square", ro: "Matei vorbind la microfon într-o piață din oraș" },
  { file: "matei-worship-hands-raised-edited.webp", en: "Matei worshipping with both hands raised", ro: "Matei închinându-se cu mâinile ridicate" },
  { file: "matei-larisa-evening-outreach.webp", en: "Matei and Larisa in front of a lit outdoor stage", ro: "Matei și Larisa în fața unei scene luminate în aer liber" },
  { file: "10-matei-larisa-together.png", en: "Matei and Larisa together at a gathering", ro: "Matei și Larisa împreună la o întâlnire" },
] as const;

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function PhotoTunnel({ locale = "en" }: { locale?: "en" | "ro" }) {
  const root = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const updateMotion = () => setReducedMotion(media.matches);
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const distance = Math.max(1, node.offsetHeight - window.innerHeight);
        setProgress(clamp(-rect.top / distance));
      });
    };
    updateMotion();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  // Move the viewer through spaced photographs rather than stacking cards.
  // Stop the tunnel on the final photo. Keep it visible until the sticky
  // section ends and the next section scrolls directly into view.
  const step = progress * (photos.length - 1);
  const titleOpacity = reducedMotion ? 1 : clamp(1 - progress * 4.5);

  return (
    <section id="intro-tunnel" className="photo-tunnel" ref={root} aria-label={locale === "ro" ? "Călătoria noastră în fotografii" : "Our journey in photographs"}>
      <div className="photo-tunnel-stage">
        <div className="photo-tunnel-perspective">
          {photos.map((photo, index) => {
            const { file } = photo;
            // Photos travel along alternating left/right lanes, rather than
            // appearing in a stack at the center of the screen.
            const passed = step - index;
            const side = index % 2 === 0 ? -1 : 1;
            // Every photo approaches from a side, then finishes in the
            // exact horizontal center when it reaches its full size.
            const approach = clamp(passed + 1);
            // Approach in perspective, then STOP growing before the image
            // fills the viewport. Let it slide past and fade out instead.
            const depth = Math.max(-1000, Math.min(310, 50 + passed * 960));
            const horizontal = side * 24 * Math.pow(1 - approach, 1.35);
            const entering = clamp((passed + 1.05) / 0.55);
            const leaving = clamp((0.7 - passed) / 0.36);
            const opacity = reducedMotion ? 1 : Math.min(entering, leaving);
            const transform = reducedMotion
              ? undefined
              : `translate(-50%, -50%) translate3d(${horizontal}vw, 0, ${depth}px)`;
            return (
              <figure
                className="tunnel-photo"
                key={file}
                style={{ opacity, transform, zIndex: photos.length - index }}
              >
                <img src={`/images/scroll/${file}${file === "10-matei-larisa-together.png" ? "?v=10-png" : ""}`} alt={photo[locale]} loading="eager" decoding="async" />
              </figure>
            );
          })}
        </div>
        <div className="photo-tunnel-label" aria-hidden="true">
          <span>{String(Math.min(photos.length, Math.floor(step) + 1)).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
        </div>
        <div
          className="intro-brand-lockup"
          style={{
            opacity: titleOpacity,
            transform: reducedMotion ? undefined : `translateY(${(1 - titleOpacity) * 24}px)`,
          }}
        >
          <h1 id="hero-title" className="cinematic-title">THEBUMBS</h1>
        </div>
      </div>
    </section>
  );
}
