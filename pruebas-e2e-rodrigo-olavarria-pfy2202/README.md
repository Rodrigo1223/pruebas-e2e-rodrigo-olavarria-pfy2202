# RutaAndina Viajes — Pruebas Unitarias y E2E (Semana 7)

Aplicación de agencia de viajes hecha con React 19, Vite y React Router, trabajando sobre la base de la entrega anterior e incorporando pruebas unitarias e integración con Jest y React Testing Library, simulación de peticiones con MSW, revisión de estilo/linting y pruebas E2E con Cypress para la Semana 7 de Desarrollo Frontend II (PFY2202).

## Qué incluye el proyecto

- **Destinos (REST):** muestra el catálogo de destinos (país, descripción y actividades populares), manejando carga, errores y reintento.
- **Vuelos y Hoteles (GraphQL):** permite consultar opciones por destino y cambiar de destino desde el planificador.
- **Rutas y navegación:** usa React Router para moverse entre vistas, rutas por destino y rutas que no existen sin que se caiga la app.
- **Pruebas unitarias y de integración:** 6 suites y 17 pruebas en total cubriendo componentes, páginas y servicios.
- **Pruebas E2E (Cypress):** 4 pruebas en `cypress/e2e/ruta-andina.cy.js` probando navegación, visualización de destinos, cambio en el planificador y rutas inexistentes.

## Cobertura obtenida

Con `npm run test:coverage` se obtuvieron estos resultados (6/6 suites y 17/17 pruebas aprobadas):

- **Statements:** 92.55%
- **Branches:** 81.33%
- **Functions:** 93.54%
- **Lines:** 95.34%

## Cómo correrlo en local

1. Instalar dependencias:

```bash
npm install
```

2. Levantar la aplicación:

```bash
npm run dev
```

3. Correr pruebas unitarias y ver cobertura:

```bash
npm run test:coverage
```

4. Correr pruebas E2E con Cypress (teniendo `npm run dev` encendido en otra terminal):

```bash
npx cypress open
```

Luego eliges **E2E Testing**, seleccionas el navegador y ejecutas `cypress/e2e/ruta-andina.cy.js`. También puedes ejecutarlo en consola con:

```bash
npx cypress run --spec cypress/e2e/ruta-andina.cy.js
```

5. Compilar para producción (opcional):

```bash
npm run build
```

## Estructura principal

```text
├── cypress/
│   └── e2e/
│       └── ruta-andina.cy.js
├── evidencias/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── setupTests.js
├── jest.config.cjs
├── babel.config.cjs
├── vite.config.js
├── .oxlintrc.json
└── package.json
```

## Evidencias

En la carpeta `evidencias/` se guardan las capturas de respaldo de la ejecución:

- Reporte de cobertura y pruebas unitarias (`npm run test:coverage` / reporte HTML).
- Vista de la aplicación en el navegador y ejecución de las 4 pruebas E2E en Cypress.