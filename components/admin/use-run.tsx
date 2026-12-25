"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

/** Runs a dashboard action, then refreshes the list. A lost connection shows a message instead of breaking the page. */
export function useRun() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [failed, setFailed] = useState(false);
  const run = (action: () => Promise<void>) =>
    start(async () => {
      setFailed(false);
      try {
        await action();
        router.refresh();
      } catch (error) {
        // An expired session redirects to the sign-in page
        if ((error as { digest?: string }).digest?.startsWith("NEXT_")) throw error;
        setFailed(true);
      }
    });
  const notice = (
    <div role="alert">
      {failed && <p className="notice">L’action a échoué. Vérifiez votre connexion, puis réessayez. <button type="button" onClick={() => setFailed(false)}>Fermer</button></p>}
    </div>
  );
  return { pending, run, notice };
}
