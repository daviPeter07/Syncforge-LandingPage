import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      // Domínio antigo: leva visitas e links já indexados para o domínio oficial.
      {
        source: "/:path*",
        has: [{ type: "host", value: "syncforge-business.vercel.app" }],
        destination: "https://syncforge.app.br/:path*",
        permanent: true,
      },
      // Produtos agora é uma seção da landing page.
      { source: "/produtos", destination: "/#produtos", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;
