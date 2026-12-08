import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve pre-generated files (scripts/optimize-images.mjs) instead of
    // Vercel's image optimizer, which has a metered free tier.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    deviceSizes: [640, 1200, 2400],
    imageSizes: [],
    qualities: [75, 90],
    // No local path may go through /_next/image, so old links cannot use quota.
    localPatterns: [],
  },
  async redirects() {
    return [
      // /portfolio was linked externally (job applications) before the site
      // restructure — redirect it to the home page rather than 404.
      {
        source: "/portfolio",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
