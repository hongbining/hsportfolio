import type { NextConfig } from "next"
import { fileURLToPath } from "node:url"

const nextConfig: NextConfig = {
  // This repo sits next to another lockfile; pin the workspace root so Turbopack
  // traces files from this project rather than the inferred parent directory.
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
  // framer-motion is not in Next's default optimizePackageImports list; add it so
  // the single Reveal animation doesn't pull the full barrel into the client bundle.
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
}

export default nextConfig
