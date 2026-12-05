import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Self-hosted JPGs in /public/images served as-is (no format
    // transcoding), so right-click "Open image" opens the .jpg directly.
    unoptimized: true,
  },
};

export default nextConfig;
