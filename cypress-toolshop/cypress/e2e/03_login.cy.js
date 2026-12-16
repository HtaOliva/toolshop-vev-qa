// HU-03 Autenticação | CA-06 e CA-07
describe('HU-03 - Login do cliente', () => {
  let usuarios

  before(() => {
    cy.fixture('usuarios').then((u) => { usuarios = u })
  })

  it('CT-UI-06 [NEG] exige e-mail e senha', () => {
    cy.visit('/auth/login')
    cy.get('[data-test="login-submit"]').click()
    cy.get('[data-test="email-error"]').should('contain.text', 'Email is required')
    cy.get('[data-test="password-error"]').should('contain.text', 'Password is required')
    cy.url().should('include', '/auth/login')
  })

  it('CT-UI-07 [NEG] recusa credenciais inválidas', () => {
    cy.intercept('POST', '**/users/login').as('login')
    cy.login(usuarios.invalido.email, usuarios.invalido.senha)
    cy.wait('@login').its('response.statusCode').should('eq', 401)
    cy.get('[data-test="login-error"]').should('contain.text', 'Invalid email or password')
    cy.url().should('include', '/auth/login')
  })

  it('CT-UI-08 [POS] autentica cliente válido e abre Minha Conta', () => {
    cy.intercept('POST', '**/users/login').as('login')
    cy.login(usuarios.valido.email, usuarios.valido.senha)
    cy.wait('@login').its('response.statusCode').should('eq', 200)
    cy.url().should('include', '/account')
    cy.get('[data-test="nav-menu"]').should('be.visible')
    cy.get('[data-test="nav-sign-in"]').should('not.exist')
  })
})
