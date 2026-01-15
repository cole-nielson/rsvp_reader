import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable server-side features that conflict with pdf-parse
  serverExternalPackages: ["pdf-parse"],
};

export default nextConfig;
