// Página de vuelos (ruta /vuelos). Es un Server Component:
// obtiene los drones en el servidor y se los pasa al Client Component por props.

import type { Metadata } from "next";
import { obtenerDrones } from "@/lib/drones";
import RegistroVuelos from "@/components/RegistroVuelos";

export const metadata: Metadata = {
  title: "Vuelos | Hangar FPV",
};

export default async function VuelosPage() {
  const drones = await obtenerDrones();

  // Solo pasamos lo que el cliente necesita (slug y nombre)
  const opciones = drones.map((d) => ({ slug: d.slug, nombre: d.nombre }));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Registro de vuelos</h1>
      {/* Esta es la única parte interactiva de la página */}
      <RegistroVuelos drones={opciones} />
    </div>
  );
}
