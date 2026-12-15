import { NextResponse } from 'next/server';
import { quitarDominio } from '@/lib/dominios';

type Contexto = {
  params: Promise<{ id: string }>;
};

// DELETE /api/dominios/[id] → 200 con {} como json-server, o 404 si no hay un dominio con ese id
export async function DELETE(request: Request, { params }: Contexto) {
  const { id } = await params;
  if (!quitarDominio(Number(id))) {
    return NextResponse.json({ error: 'Dominio no encontrado' }, { status: 404 });
  }
  return NextResponse.json({});
}
