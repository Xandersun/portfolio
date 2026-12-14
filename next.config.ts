import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone Home Depot preview: a static, self-contained page in
  // public/home-depot/, served at /home-depot and kept out of search.
  async rewrites() {
    return [
      { source: "/home-depot", destination: "/home-depot/index.html" },
      // /thehomedepot: standalone static portfolio in public/thehomedepot/.
      { source: "/thehomedepot", destination: "/thehomedepot/index.html" },
      {
        source:
          "/thehomedepot/:page(marriott-loyalty|free-night-awards|monster-modernization|capital-one-ai)",
        destination: "/thehomedepot/:page/index.html",
      },
    ];
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/thehomedepot", headers: noindex },
      { source: "/thehomedepot/:path*", headers: noindex },
      {
        source: "/home-depot/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/home-depot",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
