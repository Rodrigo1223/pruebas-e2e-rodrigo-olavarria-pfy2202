import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import PlanificadorPage from './PlanificadorPage';
import { handlers } from '../mocks/handlers';
import { obtenerDestinos } from '../services/destinosService';

jest.mock('../services/destinosService', () => ({
  obtenerDestinos: jest.fn(),
}));

jest.mock('@apollo/client/react', () => ({
  useQuery: jest.fn(),
}));

const destinosMock = [
  {
    id: 'bariloche',
    nombre: 'Bariloche',
    pais: 'Argentina',
    descripcion: 'Lagos cristalinos.',
    actividadesPopulares: ['Circuito Chico'],
  },
  {
    id: 'cusco',
    nombre: 'Cusco',
    pais: 'Perú',
    descripcion: 'Capital histórica.',
    actividadesPopulares: ['Machu Picchu'],
  },
];

const opcionesPorDestinoMock = {
  bariloche: {
    opcionesViaje: {
      destinoId: 'bariloche',
      vuelos: [
        {
          id: 'v-brc-1',
          aerolinea: 'Sky Airline',
          origen: 'Santiago (SCL)',
          fecha: '2026-12-10',
          precio: 245000,
          disponibilidad: '8 asientos disponibles',
        },
      ],
      hoteles: [
        {
          id: 'h-brc-1',
          nombre: 'Hotel Llao Llao View',
          noches: 4,
          periodoDisponibilidad: '2026-12-10 al 2026-12-14',
          precioNoche: 95000,
          disponibilidad: 'Disponible',
        },
      ],
    },
  },
  cusco: {
    opcionesViaje: {
      destinoId: 'cusco',
      vuelos: [
        {
          id: 'v-cuz-1',
          aerolinea: 'LATAM',
          origen: 'Santiago (SCL)',
          fecha: '2026-12-15',
          precio: 310000,
          disponibilidad: '11 asientos disponibles',
        },
      ],
      hoteles: [
        {
          id: 'h-cuz-1',
          nombre: 'Casa Andina Plaza Cusco',
          noches: 5,
          periodoDisponibilidad: '2026-12-15 al 2026-12-20',
          precioNoche: 82000,
          disponibilidad: 'Disponible',
        },
      ],
    },
  },
};

function renderConRuta(ruta = '/destino/bariloche') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/destino/:destinoId" element={<PlanificadorPage />} />
        <Route path="/planificador" element={<PlanificadorPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('PlanificadorPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza vuelos y hoteles disponibles para el destino seleccionado', async () => {
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: opcionesPorDestinoMock.bariloche,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/destino/bariloche');

    expect(
      await screen.findByRole('heading', {
        name: /planificación de viaje: bariloche/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByText('Sky Airline')).toBeInTheDocument();
    expect(screen.getByText(/2026-12-10$/)).toBeInTheDocument();
    expect(screen.getByText('Hotel Llao Llao View')).toBeInTheDocument();
    expect(screen.getByText(/4 noches/)).toBeInTheDocument();
    expect(screen.getByText(/2026-12-10 al 2026-12-14/)).toBeInTheDocument();
  });

  test('muestra error cuando el destino no existe en el catálogo', async () => {
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/destino/no-existe');

    expect(
      await screen.findByText(/no figura en el catálogo disponible/i)
    ).toBeInTheDocument();
  });

  test('muestra error al fallar la carga de destinos', async () => {
    obtenerDestinos.mockRejectedValueOnce(new Error('Error de red'));
    useQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/planificador');

    expect(
      await screen.findByText(/no se pudo cargar la lista de destinos: error de red/i)
    ).toBeInTheDocument();
  });

  test('cambia de destino y actualiza los vuelos y hoteles mostrados', async () => {
    const user = userEvent.setup();
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery
      .mockReturnValueOnce({
        data: undefined,
        loading: false,
        error: undefined,
        refetch: jest.fn(),
      })
      .mockReturnValueOnce({
        data: opcionesPorDestinoMock.bariloche,
        loading: false,
        error: undefined,
        refetch: jest.fn(),
      })
      .mockReturnValue({
        data: opcionesPorDestinoMock.cusco,
        loading: false,
        error: undefined,
        refetch: jest.fn(),
      });

    renderConRuta('/destino/bariloche');

    expect(
      await screen.findByRole('heading', {
        name: /planificación de viaje: bariloche/i,
      })
    ).toBeInTheDocument();
    expect(await screen.findByText('Sky Airline')).toBeInTheDocument();
    expect(screen.getByText('Hotel Llao Llao View')).toBeInTheDocument();

    const selector = screen.getByLabelText(/cambiar destino/i);
    await user.selectOptions(selector, 'cusco');

    expect(selector).toHaveValue('cusco');
    expect(
      await screen.findByRole('heading', {
        name: /planificación de viaje: cusco/i,
      })
    ).toBeInTheDocument();
    expect(await screen.findByText('LATAM')).toBeInTheDocument();
    expect(screen.getByText('Casa Andina Plaza Cusco')).toBeInTheDocument();
    expect(screen.queryByText('Hotel Llao Llao View')).not.toBeInTheDocument();
  });

  test('muestra error de consulta GraphQL y ejecuta refetch al reintentar', async () => {
    const user = userEvent.setup();
    const refetchMock = jest.fn();
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: new Error('Failed to fetch'),
      refetch: refetchMock,
    });

    renderConRuta('/destino/bariloche');

    expect(
      await screen.findByText(
        /error de conexión de red al consultar vuelos y hoteles\. intenta nuevamente\./i
      )
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /reintentar consulta/i })
    );

    expect(refetchMock).toHaveBeenCalledTimes(1);
  });

  test('registra el handler GraphQL GetOpcionesViaje en MSW', () => {
    const graphqlHandler = handlers.find(
      (h) => h.info?.operationName === 'GetOpcionesViaje'
    );
    expect(graphqlHandler).toBeDefined();
  });
});