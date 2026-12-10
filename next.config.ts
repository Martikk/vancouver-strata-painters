import type { NextConfig } from "next";

// Static export: the whole site is prerendered to ./out and served by
// Cloudflare Pages. The only server code is functions/api/quote.ts.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
