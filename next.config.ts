import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/courses/system-thinking",
        destination: "/courses/system-design#system-design-tier-0",
        permanent: true,
      },
      {
        source: "/courses/system-architecture",
        destination: "/courses/system-design#system-design-tier-1",
        permanent: true,
      },
      {
        source: "/courses/backend-polyglot",
        destination: "/courses/backend-engineering-polyglot",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
