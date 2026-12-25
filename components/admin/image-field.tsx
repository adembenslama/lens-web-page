"use client";

import Image from "next/image";
import { useState } from "react";
import { uploadImage } from "@/app/admin/actions";

/** Shrinks large photos in the browser so uploads stay quick and under the request limit. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  // WebP keeps the transparency logos need. Safari falls back to PNG.
  const webp = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.88));
  if (webp && webp.type === "image/webp") return webp;
  if (webp && webp.size < 3_500_000) return webp;
  return (await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88))) ?? file;
}

export function ImageField({ name, label, hint, value, error, dark, onChange, onBusy }: { name: string; label: string; hint?: string; value: string; error?: string; dark: boolean; onChange: (value: string) => void; onBusy: (busy: boolean) => void }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const shown = problem || error;

  async function pick(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    onBusy(true);
    setProblem("");
    try {
      const image = await shrink(file).catch(() => null);
      if (!image) return setProblem("Cette image ne peut pas être lue. Essayez en JPG ou PNG.");
      const form = new FormData();
      form.set("file", image, "image");
      const result = await uploadImage(form);
      if (result.url) onChange(result.url);
      else setProblem(result.error ?? "L’envoi a échoué.");
    } catch {
      setProblem("L’envoi a échoué. Vérifiez votre connexion, puis choisissez l’image de nouveau.");
    } finally {
      setBusy(false);
      onBusy(false);
    }
  }

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {hint && <p className="hint">{hint}</p>}
      <div className="image-field">
        {value && <span className={`preview${dark ? " dark" : ""}`}><Image src={value} alt="Image actuelle" width={320} height={180} /></span>}
        <div>
          <input id={name} type="file" accept="image/*" disabled={busy} aria-invalid={shown ? true : undefined} aria-describedby={shown ? `${name}-error` : undefined} onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; pick(file); }} />
          <p className="hint" role="status">{busy ? "Envoi de l’image…" : ""}</p>
          {shown && <p className="error" id={`${name}-error`}>{shown}</p>}
        </div>
      </div>
    </div>
  );
}
