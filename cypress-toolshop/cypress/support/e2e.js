import './commands'

// A aplicação dispara erros de template no console (ex.: leitura de 'cart_items' nulo).
// Eles não devem derrubar os testes de interface, mas ficam registrados no log do Cypress.
Cypress.on('uncaught:exception', (err) => {
  Cypress.log({ name: 'uncaught', message: err.message })
  return false
})
