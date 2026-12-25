import type { NextConfig } from "next";

// Stops a Vercel build that would go live without a working dashboard or database. The previous version stays online.
if (process.env.VERCEL) {
  const shortest = { ADMIN_PASSWORD: 12, SESSION_SECRET: 32, DATABASE_URL: 1, DATABASE_AUTH_TOKEN: 1 };
  const wrong = Object.entries(shortest).filter(([name, length]) => (process.env[name] ?? "").length < length);
  if (wrong.length) throw new Error(`Missing or too short in the Vercel settings: ${wrong.map(([name]) => name).join(", ")}`);
}

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' https:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // On Vercel several servers run at once, and a dashboard save cannot clear what another one keeps in memory
  ...(process.env.VERCEL ? { cacheMaxMemorySize: 0 } : {}),
  serverExternalPackages: ["@libsql/client", "sharp"],
  experimental: {
    globalNotFound: true,
    serverActions: { bodySizeLimit: "4mb" },
  },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 82] },
  async redirects() {
    // Addresses used by the previous site
    return [
      { source: "/weddings", destination: "/en/weddings", permanent: true },
      { source: "/sports", destination: "/en/sports", permanent: true },
      { source: "/corporate", destination: "/en/corporate", permanent: true },
      { source: "/events", destination: "/en/corporate", permanent: true },
      { source: "/:old(photoshoots|reels|documentaries)", destination: "/en", permanent: true },
      // Its share image, still shown in older posts and messages
      { source: "/images/fullLogo.svg", destination: "/brand/og.jpg", permanent: true },
      { source: "/images/minimLogo.svg", destination: "/icon.svg", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/:dir(video|une|films|photos|team|partners|taswirty|brand)/:file+", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
