import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Internal telecaller guide: keep it out of search results.
      { source: "/tc-csl-k8m3x7p2q9n4/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/tc-csl-k8m3x7p2q9n4", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/tc-csl-k8m3x7p2q9n4",
        destination: "/tc-csl-k8m3x7p2q9n4/index.html",
      },
    ];
  },
};

export default nextConfig;
