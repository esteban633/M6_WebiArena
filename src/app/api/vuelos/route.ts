// Route Handler: nuestra propia mini-API (tema 6, sección 10)
// URL: /api/vuelos

import { NextResponse } from "next/server";
import { obtenerVuelos, guardarVuelo, validarVuelo } from "@/lib/vuelos";

// GET /api/vuelos → devuelve todos los vuelos en JSON (código 200)
export async function GET() {
  const vuelos = obtenerVuelos();
  return NextResponse.json(vuelos);
}

// POST /api/vuelos → añade un vuelo nuevo
export async function POST(request: Request) {
  // Leemos el body. Si no es un JSON válido, respondemos 400 (petición incorrecta)
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "El body no es un JSON válido" }, { status: 400 });
  }

  // Validamos los datos. Si hay error, respondemos 400 con el mensaje
  const error = validarVuelo(body);
  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  // Todo bien: guardamos y respondemos 201 (creado)
  const nuevo = guardarVuelo({
    dron: body.dron,
    lugar: body.lugar.trim(),
    minutos: body.minutos,
  });
  return NextResponse.json(nuevo, { status: 201 });
}
