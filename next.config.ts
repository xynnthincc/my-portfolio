import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    // Allow cache-busting query strings (e.g. ?v=3) on local images.
    localPatterns: [{ pathname: "/images/**" }],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
