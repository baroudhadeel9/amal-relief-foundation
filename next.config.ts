import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.vimeocdn.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/en",
        permanent: false,
      },
      {
        source: "/about-us",
        destination: "/en/about",
        permanent: true,
      },
      {
        source: "/events",
        destination: "/en/updates",
        permanent: true,
      },
      {
        source: "/fundraising-events",
        destination: "/en/get-involved",
        permanent: true,
      },
      {
        source: "/legal-%26-transparency",
        destination: "/en/legal-transparency",
        permanent: true,
      },
      {
        source: "/legal-&-transparency",
        destination: "/en/legal-transparency",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/en/privacy-policy",
        permanent: true,
      },
      {
        source: "/ols/products",
        destination: "/en/get-involved",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
