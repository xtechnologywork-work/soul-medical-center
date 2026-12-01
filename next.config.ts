import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs as a Node server (`npm run build && npm start`): the public pages are still prerendered,
  // and the server adds the bookings API and the /admin dashboard.
  trailingSlash: true,
  images: { unoptimized: true },
  async headers() {
    const privateHeaders = [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "no-store" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "same-origin" },
    ];
    return [
      { source: "/admin/:path*", headers: privateHeaders },
      { source: "/api/:path*", headers: privateHeaders },
    ];
  },
};

export default nextConfig;
