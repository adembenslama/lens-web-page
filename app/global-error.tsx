"use client";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="fr">
      <body style={{ font: "1.1rem/1.6 system-ui, sans-serif", background: "#eef2f3", color: "#0b1c27", padding: "12vh 8vw" }}>
        <title>Lens Production</title>
        <h1>La page ne se charge pas</h1>
        <p>Réessayez dans un instant.</p>
        <p lang="en">This page won’t load. Please try again in a moment.</p>
        <button onClick={() => retry()} style={{ font: "inherit", padding: ".7rem 1.4rem", border: 0, background: "#cf2318", color: "#fff" }}>Réessayer / Try again</button>
      </body>
    </html>
  );
}
