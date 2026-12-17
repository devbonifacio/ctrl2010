import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Esconde a bolinha "N" do Next.js que aparece no canto no modo dev (atrapalhava o orb)
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
