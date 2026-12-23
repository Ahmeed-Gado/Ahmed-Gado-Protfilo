import type { NextConfig } from "next";

// No `output: "export"` here: a static export drops /api/chat, which left the assistant returning 404 in production.
const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/hero/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
    ];
  },
};

export default nextConfig;
