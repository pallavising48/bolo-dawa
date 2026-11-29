/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Keep better-sqlite3 as a server-only native module (not bundled by webpack)
    serverComponentsExternalPackages: ["better-sqlite3"],
  },
};

export default nextConfig;
