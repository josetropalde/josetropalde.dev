import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      { source: "/:locale(en|pt)/resume", destination: "/:locale/curriculo", permanent: true },
    ];
  },
};

export default config;
