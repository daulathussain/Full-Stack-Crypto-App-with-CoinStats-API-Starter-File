import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.coinstats.app" },
      { protocol: "https", hostname: "static.coinstats.app" },
      { protocol: "https", hostname: "coin-images.coingecko.com" },
      { protocol: "https", hostname: "cryptologos.cc" },
      { protocol: "https", hostname: "s2.coinmarketcap.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "**.coinstats.app" },
      // News article images come from many third-party domains
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
