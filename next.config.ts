import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone Home Depot preview: a static, self-contained page in
  // public/home-depot/, served at /home-depot and kept out of search.
  async rewrites() {
    return [{ source: "/home-depot", destination: "/home-depot/index.html" }];
  },
  async headers() {
    return [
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
