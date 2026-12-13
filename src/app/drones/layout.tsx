// Layout anidado: solo envuelve las páginas de /drones y /drones/[slug].
// Se pinta DENTRO del layout raíz (la barra de navegación sigue arriba).

export default function DronesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      {/* Cabecera común a toda la sección de drones */}
      <header className="border-b border-slate-700 pb-4">
        <p className="text-sm uppercase tracking-wide text-orange-400">Sección</p>
        <h1 className="text-3xl font-bold">Mis drones</h1>
      </header>

      {children}
    </div>
  );
}
