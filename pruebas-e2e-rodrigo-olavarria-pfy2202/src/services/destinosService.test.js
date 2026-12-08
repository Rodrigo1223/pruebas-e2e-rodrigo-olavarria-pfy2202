import { obtenerDestinos } from './destinosService';

describe('obtenerDestinos', () => {
  beforeEach(() => {
    globalThis.fetch = jest.fn();
  });

  afterEach(() => {
    delete globalThis.fetch;
  });

  test('obtiene la lista de destinos cuando la respuesta REST es exitosa', async () => {
    const destinosSimulados = [
      {
        id: 'bariloche',
        nombre: 'Bariloche',
        pais: 'Argentina',
        descripcion: 'Lagos cristalinos, bosques andinos y centros de ski.',
        actividadesPopulares: ['Circuito Chico'],
      },
    ];

    globalThis.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => destinosSimulados,
    });

    const destinos = await obtenerDestinos();

    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(destinos).toEqual(destinosSimulados);
  });

  test('lanza el mensaje del backend cuando el servidor responde con error JSON', async () => {
    globalThis.fetch.mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => ({ message: 'Servicio de destinos no disponible' }),
    });

    await expect(obtenerDestinos()).rejects.toThrow(
      'Servicio de destinos no disponible'
    );
  });

  test('lanza mensaje de error de conexión cuando falla fetch', async () => {
    globalThis.fetch.mockRejectedValueOnce(new Error('Failed to fetch'));

    await expect(obtenerDestinos()).rejects.toThrow(
      'Error de conexión de red. Verifica tu internet o el servicio simulado e intenta nuevamente.'
    );
  });
});