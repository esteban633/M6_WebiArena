// Ficha de un dron (ruta dinámica /drones/[slug]).
// Ejemplo: /drones/firefly-20-pro

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerDron } from "@/lib/drones";

// Metadatos dinámicos: el título de la pestaña es el nombre del dron
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params; // en Next.js 16 params es una Promise
  const dron = await obtenerDron(slug);
  return { title: dron ? `${dron.nombre} | Hangar FPV` : "Dron no encontrado" };
}

export default async function DronPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dron = await obtenerDron(slug);

  // Si el dron no existe, mostramos not-found.tsx (y Next.js responde 404)
  if (!dron) {
    notFound();
  }

  return (
    <article className="space-y-4 rounded-lg bg-slate-800 p-6">
      <h2 className="text-2xl font-bold">{dron.nombre}</h2>
      <p className="text-slate-400">
        {dron.tipo} · {dron.estado}
      </p>
      <p>{dron.descripcion}</p>

      <h3 className="font-semibold text-orange-400">Componentes</h3>
      <ul className="list-disc pl-6">
        {dron.componentes.map((componente) => (
          <li key={componente}>{componente}</li>
        ))}
      </ul>

      <Link href="/drones" className="inline-block text-orange-400 underline">
        ← Volver al listado
      </Link>
    </article>
  );
}
