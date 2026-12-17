import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/**" },
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
      { protocol: "https", hostname: "ui-avatars.com", pathname: "/**" },
      { protocol: "https", hostname: "www.gfmer.ch", pathname: "/**" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async redirects() {
    return [
      {
        source: "/erp-for-plastic-injection-molding",
        destination: "/erp-for-plastic-industry",
        permanent: true,
      },
      {
        source: "/blog/best-erp-software-for-plastic-manufacturing-companies-in-2026-features-benefits-buying-guide",
        destination: "/erp-for-plastic-industry",
        permanent: true,
      },
      {
        source: "/custom-erp-software-for-manufacturing",
        destination: "/services/custom-erp",
        permanent: true,
      },
      {
        source: "/blog/how-much-does-a-saas-mvp-cost-to-build-in-2026-a-real-world-guide",
        destination: "/blog/what-is-a-saas-mvp-and-how-much-does-it-cost-to-build-in-2026",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
