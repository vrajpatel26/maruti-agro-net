
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [60, 65, 75],
  },

  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async rewrites() {
    if (process.env.SITE_MODE === "coming-soon") {
      return {
        beforeFiles: [
          {
            source: "/",
            destination: "/coming-soon",
          },
        ],
      };
    }

    return [];
  },
};

export default nextConfig;
