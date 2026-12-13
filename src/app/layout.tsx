// Layout raíz: envuelve TODAS las páginas de la app.
// Es un Server Component (no lleva 'use client').

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

// Metadatos estáticos para toda la web (SEO)
export const metadata: Metadata = {
  title: "Hangar FPV",
  description: "Catálogo de mis drones FPV y registro de vuelos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-900 text-slate-100">
        {/* Barra de navegación: <Link> navega sin recargar la página */}
        <nav className="flex gap-6 bg-slate-800 p-4">
          <Link href="/" className="font-bold text-orange-400">
            Hangar FPV
          </Link>
          <Link href="/drones" className="hover:underline">
            Drones
          </Link>
          <Link href="/vuelos" className="hover:underline">
            Vuelos
          </Link>
        </nav>

        {/* Aquí se pinta la página de cada ruta */}
        <main className="mx-auto max-w-3xl p-8">{children}</main>
      </body>
    </html>
  );
}
