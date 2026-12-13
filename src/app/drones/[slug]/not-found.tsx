// Se muestra cuando la página del dron llama a notFound()
// (por ejemplo /drones/dron-que-no-existe).

import Link from "next/link";

export default function DronNoEncontrado() {
  return (
    <div className="space-y-2 rounded-lg bg-slate-800 p-6">
      <h2 className="text-xl font-bold">Este dron no está en el hangar</h2>
      <Link href="/drones" className="text-orange-400 underline">
        Ver todos los drones
      </Link>
    </div>
  );
}
