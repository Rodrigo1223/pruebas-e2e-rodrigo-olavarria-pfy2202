import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./components/Navbar', () => () => (
  <nav aria-label="Navegación principal">Barra de navegación</nav>
));

jest.mock('./pages/DestinosPage', () => () => (
  <div>Vista Destinos Mock</div>
));

jest.mock('./pages/PlanificadorPage', () => () => (
  <div>Vista Planificador Mock</div>
));

describe('App', () => {
  test('renderiza Navbar y DestinosPage en la ruta principal "/"', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText(/vista destinos mock/i)).toBeInTheDocument();
  });

  test('redirige a "/" cuando la ruta no existe', () => {
    render(
      <MemoryRouter initialEntries={['/ruta-inexistente']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/vista destinos mock/i)).toBeInTheDocument();
  });
});