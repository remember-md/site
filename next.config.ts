import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Remotion uses dynamic imports that need this
  transpilePackages: ["remotion", "@remotion/player"],
  // The nav's Pricing link and any outside link to /pricing land on the plans section of the home page.
  async redirects() {
    return [{ source: "/pricing", destination: "/#pricing", permanent: false }];
  },
};

export default nextConfig;
