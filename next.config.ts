import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Block indexing of every preview / staging URL on *.vercel.app so the
   * future custom domain (navratilgroup.cz) is the canonical, indexed one.
   * The custom domain bypasses this header entirely.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: ".*\\.vercel\\.app",
          },
        ],
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
