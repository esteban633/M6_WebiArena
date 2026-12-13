// Datos de los drones del hangar.
// No usamos base de datos: los datos viven en un array, como la "BD simulada" del tema 6.

// Tipo que describe un dron
export type Dron = {
  slug: string; // identificador que va en la URL: /drones/[slug]
  nombre: string;
  tipo: string;
  estado: "Volando" | "En montaje";
  componentes: string[];
  descripcion: string;
};

// Lista de drones
const drones: Dron[] = [
  {
    slug: "firefly-20-pro",
    nombre: "Flywoo Firefly 20 Pro",
    tipo: "Dron FPV comprado",
    estado: "Volando",
    componentes: ["Dron completo de Flywoo"],
    descripcion: "El dron con el que aprendo a volar en FPV.",
  },
  {
    slug: "dron-propio",
    nombre: "Mi dron FPV",
    tipo: "Dron FPV montado por mí",
    estado: "En montaje",
    componentes: ["Frame Kayoumini", "Placa AIO HappyModel X14", "Cámara RunCam Nano 4"],
    descripcion: "Dron que estoy montando pieza a pieza.",
  },
];

// Devuelve todos los drones.
// Es async para que funcione igual que un fetch a una base de datos.
export async function obtenerDrones(): Promise<Dron[]> {
  return drones;
}

// Busca un dron por su slug. Si no existe devuelve undefined.
export async function obtenerDron(slug: string): Promise<Dron | undefined> {
  return drones.find((dron) => dron.slug === slug);
}

// Comprueba si existe un dron con ese slug (lo usa la validación de vuelos)
export function existeDron(slug: string): boolean {
  return drones.some((dron) => dron.slug === slug);
}
