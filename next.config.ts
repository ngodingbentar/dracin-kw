import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'awscover.netshort.com',
      },
      {
        protocol: 'https',
        hostname: 'static.netshort.com',
      },
      {
        protocol: 'https',
        hostname: 'awscdn.netshort.com',
      },
      {
        protocol: 'https',
        hostname: 'img.netshort.com',
      }
    ],
  },
};

export default nextConfig;
