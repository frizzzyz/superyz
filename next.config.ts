import type { NextConfig } from "next";

// VERCEL_ENV is "production" | "preview" | "development" on Vercel, unset locally.
const isProduction =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HSTS is served by Vercel already; keep it off here to avoid duplicate headers.
  {
    // Report-Only so nothing breaks while the policy is tuned. Switch the key to
    // "Content-Security-Policy" once the report shows no violations.
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    const headers = isProduction
      ? securityHeaders
      : [
          ...securityHeaders,
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ];

    return [{ source: "/(.*)", headers }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
