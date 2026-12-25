"use client";

import { useEffect, useRef, useState } from "react";

/** Silent background loop. Stays on its still image when the visitor prefers less motion. */
export function LoopVideo({ name, pause, resume }: { name: string; pause: string; resume: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!stopped.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) video?.play().catch(() => {});
    return () => video?.pause();
  }, []);

  return (
    <>
      <video ref={ref} className="fill" src={`/video/${name}.mp4`} poster={`/video/${name}.jpg`} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className={`toggle${playing ? "" : " off"}`} aria-label={playing ? pause : resume} onClick={() => { stopped.current = playing; if (playing) ref.current?.pause(); else ref.current?.play().catch(() => {}); }}><i /></button>
    </>
  );
}
