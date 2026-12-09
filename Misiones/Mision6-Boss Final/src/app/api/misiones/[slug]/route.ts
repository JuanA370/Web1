import { NextResponse } from 'next/server';
import { obtenerMision } from '@/lib/misiones';

// GET /api/misiones/[slug] → 200 con la misión, o 404 si el slug no existe
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const mision = obtenerMision(slug);
  if (!mision) {
    return NextResponse.json({ error: 'Misión no encontrada' }, { status: 404 });
  }
  return NextResponse.json(mision);
}
