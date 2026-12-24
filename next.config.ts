import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Modern formats first (AVIF, then WebP) so every visitor gets the smallest file that still looks sharp.
    formats: ["image/avif", "image/webp"],
    qualities: [100, 90, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "oradina.com", pathname: "/cdn/shop/files/**" },
      { protocol: "https", hostname: "portergulch.com", pathname: "/cdn/shop/files/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1558655146-d09347e92766" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1460925895917-afdab827c52f" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1608248543803-ba4f8c70ae0b" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1542744095-291d1f67b221" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1611930022073-b7a4ba5fcccd" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1547887538-e3a2f32cb1cc" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1600210492486-724fe5c67fb0" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1498050108023-c5249f4df085" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1551288049-bebda4e38f71" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1513364776144-60967b0f800f" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1552664730-d307ca884978" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/a/a5/Instagram_icon.png" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1451187580459-43490279c0fa" },
    ],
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
