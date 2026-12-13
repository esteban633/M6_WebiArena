// Tests de la lógica de vuelos con Vitest (tema 7).
// Probamos comportamiento: qué devuelve la función con cada entrada,
// incluidos los casos límite (vacío, null, extremos).

import { describe, it, expect } from "vitest";
import { validarVuelo, guardarVuelo, obtenerVuelos } from "./vuelos";

// Un vuelo correcto que usamos como base en varios tests
const vueloValido = { dron: "firefly-20-pro", lugar: "Parque", minutos: 5 };

describe("validarVuelo", () => {
  it("acepta un vuelo correcto", () => {
    expect(validarVuelo(vueloValido)).toBeNull();
  });

  it("rechaza que no lleguen datos", () => {
    expect(validarVuelo(null)).toBe("Faltan los datos del vuelo");
  });

  it("rechaza un dron que no existe", () => {
    expect(validarVuelo({ ...vueloValido, dron: "dron-falso" })).toBe("El dron no existe");
  });

  it("rechaza un lugar vacío o solo con espacios", () => {
    expect(validarVuelo({ ...vueloValido, lugar: "" })).toBe("El lugar es obligatorio");
    expect(validarVuelo({ ...vueloValido, lugar: "   " })).toBe("El lugar es obligatorio");
  });

  it("acepta los minutos en los extremos: 1 y 30", () => {
    expect(validarVuelo({ ...vueloValido, minutos: 1 })).toBeNull();
    expect(validarVuelo({ ...vueloValido, minutos: 30 })).toBeNull();
  });

  it("rechaza los minutos fuera de rango: 0 y 31", () => {
    expect(validarVuelo({ ...vueloValido, minutos: 0 })).toBe("Los minutos deben estar entre 1 y 30");
    expect(validarVuelo({ ...vueloValido, minutos: 31 })).toBe("Los minutos deben estar entre 1 y 30");
  });

  it("rechaza minutos que no son un número (texto o NaN)", () => {
    expect(validarVuelo({ ...vueloValido, minutos: "10" })).not.toBeNull();
    expect(validarVuelo({ ...vueloValido, minutos: NaN })).not.toBeNull();
  });
});

describe("guardarVuelo", () => {
  it("guarda el vuelo con un id y aparece en la lista", () => {
    const nuevo = guardarVuelo(vueloValido);
    expect(nuevo.id).toBeTypeOf("number");
    expect(obtenerVuelos()).toContainEqual(nuevo);
  });
});
