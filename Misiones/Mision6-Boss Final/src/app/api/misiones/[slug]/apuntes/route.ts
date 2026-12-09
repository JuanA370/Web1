import { NextResponse } from 'next/server';
import { crearApunte, obtenerApuntes } from '@/lib/apuntes';
import { esquemaApunte } from '@/lib/esquemaApunte';
import { obtenerMision } from '@/lib/misiones';

type Contexto = {
  params: Promise<{ slug: string }>;
};

// GET /api/misiones/[slug]/apuntes → 200 con los apuntes, o 404 si la misión no existe
export async function GET(request: Request, { params }: Contexto) {
  const { slug } = await params;
  if (!obtenerMision(slug)) {
    return NextResponse.json({ error: 'Misión no encontrada' }, { status: 404 });
  }
  return NextResponse.json(obtenerApuntes(slug));
}

// POST /api/misiones/[slug]/apuntes con { texto } → 201 creado, 400 datos no válidos, 404 misión inexistente
export async function POST(request: Request, { params }: Contexto) {
  const { slug } = await params;
  if (!obtenerMision(slug)) {
    return NextResponse.json({ error: 'Misión no encontrada' }, { status: 404 });
  }

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: 'El cuerpo no es un JSON válido' }, { status: 400 });
  }

  const resultado = esquemaApunte.safeParse(cuerpo);
  if (!resultado.success) {
    return NextResponse.json({ error: resultado.error.issues[0].message }, { status: 400 });
  }

  const apunte = crearApunte(slug, resultado.data.texto);
  return NextResponse.json(apunte, { status: 201 });
}
