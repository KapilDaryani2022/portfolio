// Khata is a separate project (own repo and Vercel deployment). Set KHATA_URL to its
// address, e.g. https://khata-xyz.vercel.app, and /tools/khata is served from there.
const khataUrl = process.env.KHATA_URL?.replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    if (!khataUrl) return [];
    return [
      { source: "/tools/khata", destination: `${khataUrl}/tools/khata` },
      { source: "/tools/khata/:path*", destination: `${khataUrl}/tools/khata/:path*` },
    ];
  },
};

export default nextConfig;
