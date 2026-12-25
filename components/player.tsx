"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Labels = { close: string; videoError: string };

/** Any trigger that opens a film in a full-size player. Nothing loads before the click. */
export function PlayButton({ src, title, poster, className, labels, children, ...rest }: {
  src: string;
  title: string;
  poster?: string;
  className?: string;
  labels: Labels;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  // Next.js keeps the previous page alive but hidden, so leaving with the player open must stop the sound and close it
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    element.showModal();
    return () => {
      element.querySelector("video")?.pause();
      element.close();
      setOpen(false);
    };
  }, [open]);

  return (
    <>
      <button type="button" className={className} aria-label={rest["aria-label"]} onClick={() => { setFailed(false); setOpen(true); }}>
        {children}
      </button>
      {open && createPortal(
        <dialog
          ref={dialog}
          className="player"
          aria-label={title}
          onClose={() => setOpen(false)}
          onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        >
          <div className="bar">
            <span>{title}</span>
            <button type="button" onClick={() => dialog.current?.close()}>{labels.close}</button>
          </div>
          {failed && <p className="error" role="alert">{labels.videoError}</p>}
          <video src={src} poster={poster} controls autoPlay playsInline onError={() => setFailed(true)} />
        </dialog>,
        document.body,
      )}
    </>
  );
}
