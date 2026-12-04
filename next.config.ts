import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Don't write AGENTS.md / upgrade notes into the repository during dev/build.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
