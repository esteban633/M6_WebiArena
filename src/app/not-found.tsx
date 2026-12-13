// Página 404 general: se muestra cuando la URL no existe en la app.
// Si no la creamos, Next.js muestra la suya en inglés.

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <Link href="/" className="text-orange-400 underline">
        Volver al inicio
      </Link>
    </div>
  );
}
