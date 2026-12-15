import { NextResponse } from 'next/server';
import { crearDominio, obtenerDominios } from '@/lib/dominios';

// API de la demo de la M4, que en local usaba json-server (npm run api). Imita sus respuestas.

// GET /api/dominios → 200 con la lista; admite filtros ?campo=valor (p. ej. ?categoria=malware)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  return NextResponse.json(obtenerDominios(Object.fromEntries(searchParams)));
}

// POST /api/dominios con un objeto JSON → 201 con el dominio y su id; 400 si el cuerpo no es un objeto
export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: 'El cuerpo no es un JSON válido' }, { status: 400 });
  }

  if (typeof cuerpo !== 'object' || cuerpo === null || Array.isArray(cuerpo)) {
    return NextResponse.json({ error: 'El cuerpo tiene que ser un objeto' }, { status: 400 });
  }

  return NextResponse.json(crearDominio(cuerpo as Record<string, unknown>), { status: 201 });
}
