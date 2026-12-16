// Comandos reutilizáveis (padrão simples de Page Actions)

const API_URL = 'https://api.practicesoftwaretesting.com'

// Os IDs de produto mudam quando o ambiente público é recriado,
// então o produto é localizado pelo nome na API antes de cada teste.
Cypress.Commands.add('obterProdutoPorNome', (nome) => {
  return cy
    .request(`${API_URL}/products/search?q=${encodeURIComponent(nome)}`)
    .then((res) => {
      expect(res.status).to.eq(200)
      const produto = res.body.data.find((p) => p.name === nome)
      expect(produto, `produto "${nome}" no catálogo`).to.exist
      return produto
    })
})

Cypress.Commands.add('buscarProduto', (termo) => {
  cy.get('[data-test="search-query"]').clear().type(termo)
  cy.get('[data-test="search-submit"]').click()
  cy.get('[data-test="search-caption"]').should('contain.text', termo)
})

Cypress.Commands.add('login', (email, senha) => {
  cy.visit('/auth/login')
  if (email) cy.get('[data-test="email"]').clear().type(email)
  if (senha) cy.get('[data-test="password"]').clear().type(senha, { log: false })
  cy.get('[data-test="login-submit"]').click()
})

Cypress.Commands.add('adicionarAoCarrinho', (produtoId, quantidade = 1) => {
  cy.visit(`/product/${produtoId}`)
  // Ao apagar o campo, a página volta o valor para 1 na hora; por isso o valor é selecionado e substituído
  cy.get('[data-test="quantity"]').type(`{selectall}${quantidade}`)
  cy.get('[data-test="quantity"]').should('have.value', String(quantidade))
  cy.get('[data-test="add-to-cart"]').should('be.enabled').click()
  cy.get('#toast-container').should('contain.text', 'Product added to shopping cart')
})
