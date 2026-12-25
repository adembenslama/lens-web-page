"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HIT = 10;
// The match sits in the middle of the wall
const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, HIT, 9, 12, 13, 14, 11, 15, 16, 17, 18, 3, 6, 1];

/** Shows what Taswirty does: among a wall of race photos, one is yours. */
export function Wall({ found }: { found: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.55 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className={`wall${seen ? " seen" : ""}`} aria-hidden="true">
      {ORDER.slice(0, 21).map((n, i) => (
        <li key={i} className={n === HIT ? "hit" : undefined} style={{ "--i": i } as React.CSSProperties}>
          <Image src={`/taswirty/${String(n).padStart(2, "0")}.jpg`} alt="" width={480} height={360} sizes={n === HIT ? "(max-width: 62rem) 38vw, 20vw" : "(max-width: 62rem) 19vw, 10vw"} />
          {n === HIT && <span>{found}</span>}
        </li>
      ))}
    </ul>
  );
}
