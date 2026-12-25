"use client";

import { useEffect } from "react";

export default function AdminError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="login" role="alert">
      <h1>Le tableau de bord ne répond pas</h1>
      <p>La base de données est peut-être injoignable. Vos contenus et vos messages n’ont pas été modifiés.</p>
      <p><button className="btn" onClick={() => retry()}>Réessayer</button></p>
    </main>
  );
}
