// Listado de drones (ruta /drones).
// Server Component async: obtiene los datos en el servidor con await.

import Link from "next/link";
import { obtenerDrones } from "@/lib/drones";

export default async function DronesPage() {
  // Data fetching en el servidor
  const drones = await obtenerDrones();

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {/* Recorremos los drones con map (cada elemento necesita su key) */}
      {drones.map((dron) => (
        <li key={dron.slug}>
          <Link
            href={`/drones/${dron.slug}`}
            className="block rounded-lg bg-slate-800 p-6 hover:bg-slate-700"
          >
            <h2 className="text-xl font-semibold">{dron.nombre}</h2>
            <p className="text-slate-400">{dron.tipo}</p>
            {/* El color de la etiqueta cambia según el estado */}
            <span
              className={`mt-2 inline-block rounded px-2 py-1 text-sm ${
                dron.estado === "Volando" ? "bg-green-700" : "bg-yellow-700"
              }`}
            >
              {dron.estado}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
