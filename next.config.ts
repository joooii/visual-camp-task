import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
