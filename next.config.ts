import type { NextConfig } from "next";

// GitHub Pages serves this site at https://sureshbjra.github.io/little-kingdom/
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/little-kingdom.
// Locally it stays empty, so `npm run dev` works at http://localhost:3000.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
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
