import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Modern formats first (AVIF, then WebP) so every visitor gets the smallest file that still looks sharp.
    formats: ["image/avif", "image/webp"],
    qualities: [100, 90, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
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
