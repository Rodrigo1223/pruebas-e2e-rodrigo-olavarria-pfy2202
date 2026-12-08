import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DestinoCard from './DestinoCard';

const destinoEjemplo = {
  id: 'bariloche',
  nombre: 'Bariloche',
  pais: 'Argentina',
  descripcion: 'Lagos cristalinos, bosques andinos y centros de ski.',
  actividadesPopulares: [
    'Circuito Chico y mirador Campanario',
    'Navegación por Lago Nahuel Huapi',
  ],
};

describe('DestinoCard', () => {
  test('muestra país, nombre, descripción, actividades y enlace al planificador', () => {
    render(
      <MemoryRouter>
        <DestinoCard destino={destinoEjemplo} />
      </MemoryRouter>
    );

    expect(screen.getByText('Argentina')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bariloche' })).toBeInTheDocument();
    expect(
      screen.getByText('Lagos cristalinos, bosques andinos y centros de ski.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Circuito Chico y mirador Campanario')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Navegación por Lago Nahuel Huapi')
    ).toBeInTheDocument();

    const enlace = screen.getByRole('link', { name: /ver vuelos y hoteles/i });
    expect(enlace).toHaveAttribute('href', '/destino/bariloche');
  });
});