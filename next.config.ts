import type { NextConfig } from "next";

/* STATIC_EXPORT=1 builds a static site into out/ for GitHub Pages (see .github/workflows/pages.yml).
   Static exports can't use Cache Components or Partial Prefetching, so those stay on for every other build.
   NEXT_PUBLIC_BASE_PATH is the site's sub-path on Pages, e.g. /hosa-course-library-16. */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true } : { cacheComponents: true, partialPrefetching: true }),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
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
