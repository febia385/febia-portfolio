import type { NextConfig } from "next";

const isProduction =
  process.env.NODE_ENV === "production";

const cspDirectives = [
  "default-src 'self'",

  isProduction
    ? "script-src 'self' 'unsafe-inline'"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",

  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",

  isProduction
    ? "connect-src 'self'"
    : "connect-src 'self' ws://localhost:3000 ws://127.0.0.1:3000",

  "frame-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
];

const contentSecurityPolicy =
  cspDirectives.join("; ") + ";";

const securityHeaders = [
  ...(isProduction
    ? [
        {
          key: "Content-Security-Policy",
          value: contentSecurityPolicy,
        },
      ]
    : []),
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
      "accelerometer=()",
      "gyroscope=()",
      "magnetometer=()",
      "display-capture=()",
    ].join(", "),
  },
  {
    key: "X-XSS-Protection",
    value: "0",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "off",
  },
  ...(isProduction
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  poweredByHeader: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;