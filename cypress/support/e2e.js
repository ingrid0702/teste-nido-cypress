// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// // Configurações globais
// beforeEach(() => {
//     // Interceptar requisições de analytics para evitar falhas
//     cy.intercept('GET', '**/analytics/**', { statusCode: 200 }).as('analytics');
//     cy.intercept('POST', '**/analytics/**', { statusCode: 200 }).as('analyticsPost');
    
//     // Interceptar requisições de tracking
//     cy.intercept('GET', '**/tracking/**', { statusCode: 200 }).as('tracking');
    
//     // Configurar viewport padrão
//     cy.viewport(1366, 768);
// });

// // Hook para capturar screenshots em caso de falha
// Cypress.on('test:after:run', (attributes) => {
//     if (attributes.state === 'failed') {
//         const screenshot = `${attributes.name}.png`;
//         cy.screenshot(screenshot);
//     }
// });

// // Hook para log de comandos (útil para debug)
// Cypress.on('command:start', (command) => {
//     cy.log(`Executando comando: ${command.name}`);
// });

// Configuração para ignorar erros de recursos externos
Cypress.on('uncaught:exception', (err, runnable) => {
    // Ignorar erros de recursos externos que podem falhar
    if (err.message.includes('Script error') || 
        err.message.includes('ResizeObserver') ||
        err.message.includes('Non-Error promise rejection')) {
        return false;
    }
    return true;
});

// Configuração para melhorar performance
Cypress.Commands.overwrite('visit', (originalFn, url, options) => {
    return originalFn(url, {
        ...options,
        timeout: 60000,
        failOnStatusCode: false
    });
});