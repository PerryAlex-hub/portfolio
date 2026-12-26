import type { NextConfig } from "next";

const ONE_DAY = "public, max-age=86400, stale-while-revalidate=604800";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async headers() {
    return ["/media/:path*", "/walls/:path*", "/fonts/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: ONE_DAY }],
    }));
  },
  async redirects() {
    return [
      { source: "/Ifechukwu-resume.pdf", destination: "/Ifechukwu-Nwokedi-CV.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
