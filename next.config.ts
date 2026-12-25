import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/stylezone",
        destination: "/projects/finesa",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
