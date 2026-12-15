import { NextResponse } from 'next/server';
import { filtrarMisiones } from '@/lib/misiones';

// GET /api/misiones?q=texto&unidad=U5 → 200 con las misiones que cumplen el filtro (lista vacía si ninguna)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const texto = searchParams.get('q') ?? '';
  const unidad = searchParams.get('unidad') ?? '';
  return NextResponse.json(filtrarMisiones(texto, unidad));
}
