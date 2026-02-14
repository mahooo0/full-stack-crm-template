import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: [
    "@workspace/ui",
    "@workspace/hooks",
    "@workspace/providers",
    "@workspace/types",
    "@workspace/utils",
    "@workspace/services",
    "@workspace/config",
    "@workspace/widgets",
    "@workspace/env",
  ],
}

export default nextConfig
