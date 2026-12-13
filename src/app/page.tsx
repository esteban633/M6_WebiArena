// Página de inicio (ruta "/"). Server Component.

import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Bienvenido al Hangar FPV</h1>
      <p className="text-slate-300">
        Aquí guardo la información de mis drones FPV y apunto los vuelos que hago.
      </p>

      {/* Dos tarjetas que llevan a las secciones principales */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/drones" className="rounded-lg bg-slate-800 p-6 hover:bg-slate-700">
          <h2 className="text-xl font-semibold text-orange-400">Drones</h2>
          <p className="text-slate-300">Ver el catálogo y la ficha de cada dron.</p>
        </Link>
        <Link href="/vuelos" className="rounded-lg bg-slate-800 p-6 hover:bg-slate-700">
          <h2 className="text-xl font-semibold text-orange-400">Vuelos</h2>
          <p className="text-slate-300">Apuntar un vuelo y ver el registro.</p>
        </Link>
      </div>
    </section>
  );
}
