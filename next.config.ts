import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Frühere Anmelde- und Rückblickseite, Link wurde verschickt.
        source: "/gluehwein-abend",
        destination: "/verein/vereinsleben",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/luzern-bewegt",
        destination: "/luzern-bewegt.html",
      },
    ];
  },
};

export default nextConfig;
