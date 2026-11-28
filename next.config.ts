import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to /out,
// which can be uploaded to any hosting (Vercel, Netlify, Hostinger, etc.).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
