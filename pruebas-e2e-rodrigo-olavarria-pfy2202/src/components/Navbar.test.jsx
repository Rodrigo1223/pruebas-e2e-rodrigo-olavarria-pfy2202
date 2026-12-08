import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

describe('Navbar', () => {
  test('renderiza la marca y los enlaces de navegación', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText(/rutaandina viajes/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /destinos \(rest\)/i })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /vuelos y hoteles \(graphql\)/i })
    ).toBeInTheDocument();
  });

  test('marca como activo el enlace correspondiente a la ruta actual', () => {
    render(
      <MemoryRouter initialEntries={['/planificador']}>
        <Navbar />
      </MemoryRouter>
    );

    const enlacePlanificador = screen.getByRole('link', {
      name: /vuelos y hoteles \(graphql\)/i,
    });
    const enlaceDestinos = screen.getByRole('link', {
      name: /destinos \(rest\)/i,
    });

    expect(enlacePlanificador).toHaveClass('active');
    expect(enlaceDestinos).not.toHaveClass('active');
  });
});