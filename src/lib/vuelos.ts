// Registro de vuelos y su validación.
// Los vuelos se guardan en un array en memoria del servidor
// (si se reinicia el servidor, se pierden; para esta práctica es suficiente).

import { existeDron } from "./drones";

// Tipo que describe un vuelo
export type Vuelo = {
  id: number;
  dron: string; // slug del dron
  lugar: string;
  minutos: number;
};

// Array en memoria con los vuelos
const vuelos: Vuelo[] = [];

// Devuelve todos los vuelos
export function obtenerVuelos(): Vuelo[] {
  return vuelos;
}

// Añade un vuelo ya validado y lo devuelve con su id
export function guardarVuelo(datos: { dron: string; lugar: string; minutos: number }): Vuelo {
  const nuevo: Vuelo = { id: vuelos.length + 1, ...datos };
  vuelos.push(nuevo);
  return nuevo;
}

// Valida los datos de un vuelo.
// Es una función pura (sin React ni servidor) para poder probarla con Vitest (tema 7).
// Devuelve un texto con el error, o null si todo está bien.
// Los campos son "unknown" porque vienen del exterior (el body de la petición)
// y no sabemos qué tipo tienen hasta comprobarlo.
export function validarVuelo(
  datos: { dron?: unknown; lugar?: unknown; minutos?: unknown } | null
): string | null {
  // Si no llega un objeto, no hay nada que validar
  if (!datos || typeof datos !== "object") {
    return "Faltan los datos del vuelo";
  }

  // El dron tiene que existir en el hangar
  if (typeof datos.dron !== "string" || !existeDron(datos.dron)) {
    return "El dron no existe";
  }

  // El lugar no puede estar vacío (trim quita los espacios)
  if (typeof datos.lugar !== "string" || datos.lugar.trim() === "") {
    return "El lugar es obligatorio";
  }

  // Los minutos tienen que ser un número entre 1 y 30
  // (una batería de un dron pequeño no dura más)
  // Se escribe "!(… >= 1 && … <= 30)" para que NaN también dé error
  if (typeof datos.minutos !== "number" || !(datos.minutos >= 1 && datos.minutos <= 30)) {
    return "Los minutos deben estar entre 1 y 30";
  }

  return null;
}
