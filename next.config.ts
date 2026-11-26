import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/docs/*": ["./src/app/docs/**/_content/**/*.mdx"],
  },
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

export default createMDX({
  options: {
    providerImportSource: "",
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      [
        "@shikijs/rehype",
        {
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        },
      ],
    ],
  },
})(nextConfig);
