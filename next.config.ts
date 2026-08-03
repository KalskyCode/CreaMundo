import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  // Zmusza Next.js do wygenerowania lekkiej, samowystarczalnej paczki dla Dockera
  output: "standalone",
};

export default nextConfig;
