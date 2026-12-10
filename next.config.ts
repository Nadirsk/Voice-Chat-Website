import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes plain HTML/CSS/JS to `out/`, which any static host
 * (Cloudflare Pages, Netlify, GitHub Pages, cPanel) can serve. Cache Components and partial
 * prefetching are not supported with `output: "export"`, so they stay off.
 */
const nextConfig: NextConfig = {
  output: "export",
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
