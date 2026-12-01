import type { NextConfig } from "next";
import { REDIRECTS } from "./src/data/redirects";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Match the old WordPress URLs, which all end in a slash.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next.js 16: every quality value used by <Image> must be listed here.
    qualities: [75, 85],
  },
  async redirects() {
    return REDIRECTS.map((r) => ({ ...r, permanent: true }));
  },
  turbopack: {
    // A stray package-lock.json in the user folder confuses root detection.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
