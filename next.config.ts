import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind v4 is compiled through the Turbopack CSS loader.
  // cacheComponents stays off so unknown lesson URLs can use
  // dynamicParams = false and 404 at build time.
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
