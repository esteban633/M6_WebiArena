// Página de error de la sección /drones.
// Se muestra si algo falla al cargar los datos (por ejemplo, si obtenerDrones lanza un error).
'use client'; // error.tsx SIEMPRE es un Client Component (tiene un botón con onClick)

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="space-y-2 rounded-lg bg-red-900 p-6">
      <h2 className="text-xl font-bold">Algo ha fallado al cargar los drones</h2>
      <p className="text-sm">{error.message}</p>
      {/* reset() vuelve a intentar pintar la página */}
      <button onClick={reset} className="rounded bg-white px-4 py-1 text-red-900">
        Reintentar
      </button>
    </div>
  );
}
