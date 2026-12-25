"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Slide = { id: string; image: string; tag: string; title: string; text: string; when: string; ended: boolean; href: string; link: string };
type Labels = { title: string; text: string; previous: string; next: string; ended: string };

/** The "À la une" banners. The visitor moves them: nothing slides by itself, and the edge of the next one shows there is more. */
export function Headlines({ slides, labels }: { slides: Slide[]; labels: Labels }) {
  const row = useRef<HTMLUListElement>(null);
  // Where the arrows are heading while the row is still sliding, so quick clicks add up
  const target = useRef<number | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [at, setAt] = useState({ index: 0, start: true, end: slides.length < 2 });

  function settleSoon() {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => { target.current = null; }, 1000);
  }

  useEffect(() => {
    const list = row.current;
    if (!list) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const items = [...list.children] as HTMLElement[];
      if (!items.length || !list.clientWidth) return;
      const left = list.scrollLeft + items[0].offsetLeft;
      const gaps = items.map((item) => Math.abs(item.offsetLeft - left));
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
      setAt({ index: end ? items.length - 1 : gaps.indexOf(Math.min(...gaps)), start: list.scrollLeft < 4, end });
    };
    const queue = () => { frame ||= requestAnimationFrame(read); settleSoon(); };
    const taken = () => { target.current = null; };
    read();
    list.addEventListener("scroll", queue, { passive: true });
    list.addEventListener("wheel", taken, { passive: true });
    list.addEventListener("pointerdown", taken);
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle.current);
      target.current = null;
      list.removeEventListener("scroll", queue);
      list.removeEventListener("wheel", taken);
      list.removeEventListener("pointerdown", taken);
      removeEventListener("resize", queue);
    };
  }, [slides.length]);

  function move(step: number) {
    const list = row.current;
    if (!list) return;
    const items = [...list.children] as HTMLElement[];
    const index = Math.min(items.length - 1, Math.max(0, (target.current ?? at.index) + step));
    target.current = index;
    settleSoon();
    list.scrollTo({ left: items[index].offsetLeft - items[0].offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <section className="une" aria-labelledby="une">
      <header className="wrap">
        <div>
          <h2 id="une">{labels.title}</h2>
          <p>{labels.text}</p>
        </div>
        {slides.length > 1 && (
          <div className="arrows">
            <span aria-hidden="true">{at.index + 1} / {slides.length}</span>
            {/* aria-disabled keeps the keyboard focus on the button at either end */}
            <button type="button" aria-label={labels.previous} aria-disabled={at.start} onClick={() => move(-1)}><i className="back" /></button>
            <button type="button" aria-label={labels.next} aria-disabled={at.end} onClick={() => move(1)}><i /></button>
          </div>
        )}
      </header>
      <ul ref={row} className={slides.length === 1 ? "single" : undefined}>
        {slides.map((slide, index) => (
          <li key={slide.id}>
            <div className="banner"><Image src={slide.image} alt="" fill sizes={slides.length === 1 ? "92vw" : "(max-width: 62rem) 86vw, 74vw"} quality={82} /></div>
            <div className="body">
              <div>
                <p className="tag">{slide.tag}{slide.when && <span>{slide.when}</span>}{slide.ended && <b>{labels.ended}</b>}</p>
                <h3>{slide.title}</h3>
              </div>
              <div>
                <p>{slide.text}</p>
                {/* Tab goes from the arrows to the banner on screen, not back to the first one */}
                <Link className="link" href={slide.href} tabIndex={index === at.index ? undefined : -1}>{slide.link}</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
