import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.scdn.co",
      },
    ],
  },
  redirects: async () => [
    {
      source: "/on-boarding",
      destination: "/on-boarding/genres",
      permanent: false,
    },
  ],
};

export default nextConfig;
