import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import ListaApuntes from './ListaApuntes';

// ListaApuntes es un Server Component síncrono: se puede renderizar en el test como cualquier componente
afterEach(() => {
  cleanup();
});

describe('ListaApuntes', () => {
  it('sin apuntes lo dice y no pinta ninguna lista', () => {
    render(<ListaApuntes apuntes={[]} />);
    expect(screen.getByText('Aún no hay apuntes.')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('pinta un elemento por apunte, en el mismo orden', () => {
    render(
      <ListaApuntes
        apuntes={[
          { id: 1, misionSlug: 'm6-boss-final', texto: 'primero' },
          { id: 2, misionSlug: 'm6-boss-final', texto: 'segundo' },
        ]}
      />
    );
    const elementos = screen.getAllByRole('listitem');
    expect(elementos.map((elemento) => elemento.textContent)).toEqual(['primero', 'segundo']);
    expect(screen.queryByText('Aún no hay apuntes.')).not.toBeInTheDocument();
  });
});
