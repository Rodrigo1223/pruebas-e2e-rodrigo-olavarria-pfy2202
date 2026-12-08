/* eslint-disable no-undef */

describe('RutaAndina Viajes - Pruebas E2E', () => {
  const APP_URL = 'http://localhost:5173';

  beforeEach(() => {
    cy.visit(APP_URL);
  });

  it('1. Carga la aplicación y muestra la navegación principal', () => {
    cy.get('nav').should('be.visible');
    cy.contains(/destinos \(rest\)/i).should('be.visible');
    cy.contains(/vuelos y hoteles \(graphql\)/i).should('be.visible');
  });

  it('2. Visualiza destinos y navega al detalle o planificador del destino', () => {
    cy.contains(/bariloche/i).should('be.visible');
    cy.contains(/cusco/i).should('be.visible');
    cy.contains(/madrid/i).should('be.visible');

    cy.contains(/ver vuelos y hoteles/i).first().click();
    cy.get('main').should('be.visible');
    cy.contains(/planificación de viaje: bariloche/i).should('be.visible');
  });

  it('3. Navega a Vuelos y Hoteles (GraphQL) y permite cambiar de destino', () => {
    cy.contains(/vuelos y hoteles \(graphql\)/i).click();

    cy.get('select').then(($selects) => {
      if ($selects.length > 0) {
        cy.wrap($selects.first()).select('cusco');
        cy.contains(/planificación de viaje: cusco/i).should('be.visible');
      }
    });

    cy.get('main').should('be.visible');
  });

  it('4. Maneja rutas inexistentes sin romper la aplicación', () => {
    cy.visit(`${APP_URL}/ruta-que-no-existe`);
    cy.get('body').should('be.visible');
    cy.contains(/rutaandina viajes/i).should('be.visible');
  });
});