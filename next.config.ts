import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // operators can paste any https image URL (ImgBB, Google, placehold.co, etc.)
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;