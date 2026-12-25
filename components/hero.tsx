"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { disciplines, routes, t } from "@/lib/i18n";
import type { Discipline, Locale } from "@/lib/types";
import { PlayButton } from "./player";

/** Upright screens show a square cut of each film above the text; the others fill the screen. Same query in site.css. */
const UPRIGHT = "(max-aspect-ratio: 1/1)";

function Still({ name, first }: { name: Discipline; first: boolean }) {
  const common = { alt: "", loading: first ? "eager" : "lazy", fetchPriority: first ? "high" : "low", quality: 82 } as const;
  const wide = getImageProps({ ...common, src: `/video/hero-${name}.jpg`, width: 1920, height: 1080, sizes: "100vw" }).props;
  const square = getImageProps({ ...common, src: `/video/hero-${name}-s.jpg`, width: 800, height: 800, sizes: "100vw" }).props;
  return (
    <picture>
      <source media={UPRIGHT} srcSet={square.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative, alt="" comes with the props */}
      <img {...wide} />
    </picture>
  );
}

export function Hero({ locale, showreel }: { locale: Locale; showreel: string }) {
  const copy = t(locale);
  const own = routes[locale];

  const section = useRef<HTMLElement>(null);
  const videos = useRef<Partial<Record<Discipline, HTMLVideoElement | null>>>({});
  const words = useRef<Partial<Record<Discipline, HTMLAnchorElement | null>>>({});
  const held = useRef(false);
  const failed = useRef(new Set<Discipline>());

  const [shown, setShown] = useState<Discipline>("mariages");
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  // The two other films load once the first one runs
  const [warm, setWarm] = useState(false);

  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    // Browser-only state: known after hydration
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); // eslint-disable-line react-hooks/set-state-in-effect
    setReady(true);
    const watcher = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (section.current) watcher.observe(section.current);
    return () => watcher.disconnect();
  }, []);

  // Only the film on screen plays
  useEffect(() => {
    const video = videos.current[shown];
    if (!ready || !playing || !onScreen || !video) return;
    // A film that did not load gets another try each time it comes up again
    if (failed.current.delete(shown) || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) video.load();
    video.play().catch((error: DOMException) => {
      // Battery savers refuse to play: offer the play button instead. Other errors are our own pauses.
      if (error.name === "NotAllowedError") setPlaying(false);
    });
    return () => video.pause();
  }, [shown, playing, ready, onScreen]);

  function show(next: Discipline) {
    if (next === shown) return;
    const video = videos.current[next];
    if (video?.readyState) video.currentTime = 0;
    words.current[next]?.style.setProperty("--p", "0");
    setShown(next);
  }

  /** At the end of a film the next one starts, unless the visitor is pointing at a word. Films that did not load are skipped. */
  function ended(key: Discipline) {
    if (key !== shown) return;
    const from = disciplines.indexOf(key);
    const next = [1, 2].map((step) => disciplines[(from + step) % disciplines.length]).find((other) => !failed.current.has(other));
    if (!held.current && next) return show(next);
    const video = videos.current[key];
    if (!video || failed.current.has(key)) {
      if (!next) setPlaying(false);
      return;
    }
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  function lost(key: Discipline) {
    failed.current.add(key);
    if (playing) ended(key);
  }

  function release() {
    held.current = false;
    if (playing && failed.current.has(shown)) ended(shown);
  }

  const word = (key: Discipline) => (
    <Link
      ref={(node) => { words.current[key] = node; }}
      href={own[key]}
      className={`tint-${key}${shown === key ? " on" : ""}`}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") { held.current = true; show(key); } }}
      onPointerLeave={release}
      onFocus={() => { held.current = true; show(key); }}
      onBlur={release}
    >
      {copy.hero.words[key]}
    </Link>
  );

  return (
    <section className={`hero on-dark${playing ? "" : " still"}`} ref={section} aria-label="Lens Production">
      <div className="hero-film" aria-hidden="true">
        {disciplines.map((key, index) => (
          <div key={key} className={shown === key ? "shot on" : "shot"}>
            <Still name={key} first={index === 0} />
            <video
              ref={(node) => { videos.current[key] = node; }}
              preload={index === 0 ? "metadata" : "auto"}
              muted
              playsInline
              tabIndex={-1}
              onPlaying={() => setWarm(true)}
              onTimeUpdate={(event) => {
                const { currentTime, duration } = event.currentTarget;
                if (duration) words.current[key]?.style.setProperty("--p", Math.min(1, (currentTime + 0.25) / duration).toFixed(3));
              }}
              onEnded={() => ended(key)}
              // React also passes on errors from the sources, where skipping the cut meant for other screens counts as one
              onError={(event) => { if (event.target === event.currentTarget) lost(key); }}
            >
              {(index === 0 || warm || shown === key) && (
                <>
                  <source media={UPRIGHT} src={`/video/hero-${key}-s.mp4`} type="video/mp4" />
                  <source src={`/video/hero-${key}.mp4`} type="video/mp4" onError={() => lost(key)} />
                </>
              )}
            </video>
          </div>
        ))}
      </div>

      <div className="wrap hero-copy">
        <h1>
          {copy.hero.before} <span>{word("mariages")},</span> {word("sport")} {copy.hero.and}{" "}
          {copy.hero.after ? <>{word("entreprise")} {copy.hero.after}</> : <span>{word("entreprise")}.</span>}
        </h1>
        <div className="hero-foot">
          <p className="lead">{copy.hero.lead}</p>
          <div className="actions">
            <Link className="btn" href={own.contact}>{copy.hero.cta}</Link>
            <PlayButton className="btn ghost" src={showreel} title="Showreel 2026" labels={{ close: copy.close, videoError: copy.videoError }}>
              <span className="play" /> {copy.hero.showreel}
            </PlayButton>
          </div>
          <button type="button" className={`toggle${playing ? "" : " off"}`} aria-label={playing ? copy.pause : copy.resume} onClick={() => setPlaying(!playing)}>
            <i />
          </button>
        </div>
      </div>
    </section>
  );
}
