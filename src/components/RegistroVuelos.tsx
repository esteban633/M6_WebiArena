// Registro de vuelos: formulario + lista.
// Tiene que ser Client Component porque usa estado (useState), efectos (useEffect)
// y eventos del navegador (onSubmit, onChange). Eso no existe en el servidor.
'use client';

import { useEffect, useState } from "react";

// Tipos de los datos que usamos en este componente
type Vuelo = { id: number; dron: string; lugar: string; minutos: number };
type OpcionDron = { slug: string; nombre: string };

export default function RegistroVuelos({ drones }: { drones: OpcionDron[] }) {
  // Estado de la lista y de la carga
  const [vuelos, setVuelos] = useState<Vuelo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Estado del formulario (formulario controlado, tema 4)
  const [dron, setDron] = useState(drones[0]?.slug ?? "");
  const [lugar, setLugar] = useState("");
  const [minutos, setMinutos] = useState("");

  // Al montar el componente, pedimos los vuelos a NUESTRA API con GET
  useEffect(() => {
    async function cargarVuelos() {
      try {
        const res = await fetch("/api/vuelos");
        // fetch no lanza error con un 404 o 500: hay que mirar res.ok
        if (!res.ok) throw new Error("No se pudieron cargar los vuelos");
        const datos: Vuelo[] = await res.json();
        setVuelos(datos);
      } catch {
        setError("No se pudieron cargar los vuelos");
      } finally {
        setCargando(false);
      }
    }
    cargarVuelos();
  }, []);

  // Al enviar el formulario, mandamos el vuelo nuevo con POST
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // evita que la página se recargue
    setError("");

    try {
      const res = await fetch("/api/vuelos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dron, lugar, minutos: Number(minutos) }),
      });
      const datos = await res.json();

      // Si la API responde 400, enseñamos el mensaje de error que nos manda
      if (!res.ok) {
        setError(datos.error);
        return;
      }

      // Si va bien (201), añadimos el vuelo a la lista y vaciamos el formulario
      setVuelos([...vuelos, datos]);
      setLugar("");
      setMinutos("");
    } catch {
      setError("Error de red: no se pudo guardar el vuelo");
    }
  }

  // Busca el nombre del dron a partir de su slug (para enseñarlo en la lista)
  function nombreDron(slug: string) {
    return drones.find((d) => d.slug === slug)?.nombre ?? slug;
  }

  return (
    <div className="space-y-8">
      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg bg-slate-800 p-6">
        <h2 className="text-xl font-semibold">Apuntar un vuelo</h2>

        <div className="flex flex-col gap-1">
          <label htmlFor="dron">Dron</label>
          <select
            id="dron"
            value={dron}
            onChange={(e) => setDron(e.target.value)}
            className="rounded bg-slate-700 p-2"
          >
            {drones.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="lugar">Lugar</label>
          <input
            id="lugar"
            value={lugar}
            onChange={(e) => setLugar(e.target.value)}
            className="rounded bg-slate-700 p-2"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="minutos">Minutos de vuelo</label>
          <input
            id="minutos"
            type="number"
            value={minutos}
            onChange={(e) => setMinutos(e.target.value)}
            className="rounded bg-slate-700 p-2"
          />
        </div>

        {/* Mensaje de error (role="alert" para que lo lean los lectores de pantalla) */}
        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        <button className="rounded bg-orange-500 px-4 py-2 font-semibold text-slate-900 hover:bg-orange-400">
          Guardar vuelo
        </button>
      </form>

      {/* Lista de vuelos */}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Vuelos registrados</h2>
        {cargando && <p>Cargando vuelos…</p>}
        {!cargando && vuelos.length === 0 && (
          <p className="text-slate-400">Todavía no hay vuelos.</p>
        )}
        <ul className="space-y-2">
          {vuelos.map((vuelo) => (
            <li key={vuelo.id} className="rounded bg-slate-800 p-3">
              <strong>{nombreDron(vuelo.dron)}</strong> · {vuelo.lugar} · {vuelo.minutos} min
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
