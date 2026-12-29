import type { NextConfig } from "next";

const pages = process.env.NEXT_PUBLIC_PAGES_EXPORT === "1";

const nextConfig: NextConfig = {
  output: pages ? "export" : undefined,
  cacheComponents: !pages,
  partialPrefetching: !pages,
  turbopack: {
    // Static builds cannot compile the Next.js "use cache" wrapper.
    resolveAlias: pages ? { "@/release": "./src/release-data.ts" } : {},
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
