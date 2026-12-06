"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play } from "lucide-react";
import styles from "./listen-bar.module.css";

const speeds = [1, 1.5, 2] as const;
const copy = {
  en: { label: "Listen to this page", voice: "AI narration", play: "Play", pause: "Pause", position: "Playback position", speed: "Playback speed", error: "Couldn’t play the audio. Try again.", download: "Open the audio file" },
  ro: { label: "Ascultă această pagină", voice: "Narațiune cu voce AI", play: "Redă", pause: "Pauză", position: "Poziția în înregistrare", speed: "Viteza de redare", error: "Sunetul nu a putut fi redat. Încearcă din nou.", download: "Deschide fișierul audio" },
};

function stamp(seconds: number) {
  const value = Math.floor(seconds);
  return Math.floor(value / 60) + ":" + String(value % 60).padStart(2, "0");
}

export function ListenBar({ src, locale }: { src: string; locale: keyof typeof copy }) {
  const label = copy[locale];
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<(typeof speeds)[number]>(1);
  const [error, setError] = useState(false);

  function syncDuration(player: HTMLAudioElement) {
    if (Number.isFinite(player.duration) && player.duration > 0) setDuration(player.duration);
  }

  useEffect(() => {
    if (audio.current) syncDuration(audio.current);
  }, [src]);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setError(false);
    if (player.error) player.load();
    if (player.ended) player.currentTime = 0;
    player.playbackRate = speed;
    try {
      await player.play();
    } catch {
      setError(true);
    }
  }

  return (
    <section className={styles.bar} aria-label={label.label}>
      <div className={styles.heading}><Headphones size={16} aria-hidden="true" /><span>{label.label}</span><span className={styles.voice}>{label.voice}</span></div>
      <div className={styles.controls}>
        <button type="button" className={styles.play} aria-label={playing ? label.pause : label.play} onClick={toggle}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <div className={styles.timeline}>
          <input
            aria-label={label.position}
            aria-valuetext={stamp(time) + " / " + stamp(duration)}
            type="range" min={0} max={duration || 1} step={0.1} value={Math.min(time, duration)}
            disabled={!duration}
            onChange={(event) => {
              const player = audio.current;
              if (!player) return;
              player.currentTime = Number(event.currentTarget.value);
              setTime(player.currentTime);
            }}
          />
          <span className={styles.timestamp} aria-hidden="true">{stamp(time)} / {stamp(duration)}</span>
        </div>
        <div className={styles.speeds} role="group" aria-label={label.speed}>
          {speeds.map((rate) => (
            <button key={rate} type="button" aria-pressed={speed === rate} onClick={() => {
              setSpeed(rate);
              if (audio.current) audio.current.playbackRate = rate;
            }}>{locale === "ro" ? String(rate).replace(".", ",") : rate}×</button>
          ))}
        </div>
      </div>
      <audio
        src={src} ref={audio} preload="metadata"
        onLoadedMetadata={(event) => syncDuration(event.currentTarget)}
        onDurationChange={(event) => syncDuration(event.currentTarget)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onPlay={(event) => { syncDuration(event.currentTarget); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true); }}
      />
      {error && <p className={styles.error} role="status">{label.error} <a href={src}>{label.download}</a></p>}
      <noscript><a href={src}>{label.download}</a></noscript>
    </section>
  );
}
