import type { NextConfig } from "next";

// Configuración de Next.js.
// Quitamos cacheComponents y partialPrefetching (los activa create-next-app por defecto),
// porque en la asignatura trabajamos sin Cache Components (tema 6, sección 3).
const nextConfig: NextConfig = {
  // Tailwind v4 se conecta a Turbopack con este paquete (tema 6, nota de la sección 3)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
