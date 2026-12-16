// HU-01 Busca de produtos | CA-01 e CA-02
describe('HU-01 - Busca de produtos', () => {
  let produtos

  before(() => {
    cy.fixture('produtos').then((p) => { produtos = p })
  })

  beforeEach(() => {
    cy.visit('/')
    cy.get('[data-test="product-name"]').should('have.length.greaterThan', 0)
  })

  it('CT-UI-01 [POS] lista apenas produtos que contêm o termo buscado', () => {
    // O front usa /products/search com o método HTTP QUERY (termo no corpo), então qualquer método é aceito
    cy.intercept({ pathname: '/products/search' }).as('busca')
    cy.buscarProduto(produtos.termoValido)
    cy.wait('@busca').its('response.statusCode').should('eq', 200)

    cy.get('[data-test="search-result-count"]').invoke('text').invoke('trim').should('match', /^\d+ products found for 'hammer'$/)
    cy.get('[data-test="product-name"]')
      .should('have.length.greaterThan', 0)
      .each(($nome) => {
        expect($nome.text().toLowerCase()).to.include(produtos.termoValido)
      })
  })

  it('CT-UI-02 [NEG] informa quando a busca não encontra produtos', () => {
    cy.buscarProduto(produtos.termoInexistente)

    cy.get('[data-test="search-result-count"]').should('contain.text', '0 products found')
    cy.get('[data-test="no-results"]').should('be.visible').and('have.text', 'There are no products found.')
    cy.get('[data-test="product-name"]').should('not.exist')
  })
})
