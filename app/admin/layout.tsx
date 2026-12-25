import type { Metadata } from "next";
import { Suspense } from "react";
import { sans } from "@/components/fonts";
import "./admin.css";

export const metadata: Metadata = { title: "Tableau de bord | Lens Production", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={sans.variable}>
      <body><Suspense fallback={<p className="loading">Chargement…</p>}>{children}</Suspense></body>
    </html>
  );
}
