"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { routes, t, type PageKey } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { Logo } from "./logo";

const items = ["mariages", "sport", "entreprise", "taswirty", "contact"] as const;

export function Header({ locale }: { locale: Locale }) {
  const path = usePathname();
  const head = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const copy = t(locale);
  const own = routes[locale];
  const other: Locale = locale === "fr" ? "en" : "fr";
  const page = (Object.keys(own) as PageKey[]).find((key) => own[key] === path) ?? "home";
  const close = () => dialog.current?.close();

  // The header outlives page changes, so the back gesture would otherwise leave the menu open
  useEffect(() => dialog.current?.close(), [path]);

  // On the home page the header lies over the film, then turns solid when the headline reaches it
  const film = path === own.home;
  const [past, setPast] = useState(false);
  useEffect(() => {
    if (!film) return;
    const read = () => setPast((document.querySelector(".hero h1")?.getBoundingClientRect().top ?? 0) <= (head.current?.offsetHeight ?? 0));
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, [film]);

  // Turning a tablet to landscape brings the full navigation back
  useEffect(() => {
    const wide = matchMedia("(min-width: 62.01rem)");
    const leave = () => { if (wide.matches) dialog.current?.close(); };
    wide.addEventListener("change", leave);
    return () => wide.removeEventListener("change", leave);
  }, []);

  const links = (
    <>
      {items.map((key) => (
        <Link key={key} href={own[key]} aria-current={page === key ? "page" : undefined} onClick={close}>
          {copy.nav[key]}
        </Link>
      ))}
      {/* A plain link: each language has its own document, so its lang attribute stays right */}
      <a className="lang" href={routes[other][page]} hrefLang={other} lang={other}>
        {copy.language}
      </a>
    </>
  );

  return (
    <header ref={head} className={`head${film ? " film" : ""}${film && past ? " past" : ""}`}>
      <div className="wrap">
        <Link href={own.home}><Logo /></Link>
        <nav className="nav" aria-label={copy.menu}>{links}</nav>
        <button type="button" className="burger" onClick={() => dialog.current?.showModal()}>{copy.menu}</button>
      </div>
      <dialog ref={dialog} className="sheet" aria-label={copy.menu}>
        <div className="top">
          <Link href={own.home} onClick={close}><Logo /></Link>
          <button type="button" className="burger" onClick={close}>{copy.close}</button>
        </div>
        <nav aria-label={copy.menu}>{links}</nav>
      </dialog>
    </header>
  );
}
