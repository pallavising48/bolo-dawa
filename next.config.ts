import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep better-sqlite3 as a server-only native module (not bundled by webpack)
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
