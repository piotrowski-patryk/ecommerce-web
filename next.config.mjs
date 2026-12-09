import { createMDX } from "fumadocs-mdx/next";

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
      "*.svg": {
        condition: { query: "?raw" },
        type: "text",
      },
    },
  },
};

export default createMDX()(nextConfig);
