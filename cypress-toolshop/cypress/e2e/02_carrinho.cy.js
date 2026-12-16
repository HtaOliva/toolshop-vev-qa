// HU-02 Carrinho de compras | CA-04 e CA-05
describe('HU-02 - Carrinho de compras', () => {
  let produtos

  before(() => {
    cy.fixture('produtos').then((p) => { produtos = p })
  })

  // O Cypress já isola cookies, localStorage e sessionStorage entre os testes (testIsolation).

  it('CT-UI-03 [POS] adiciona produto e calcula o total corretamente', () => {
    cy.obterProdutoPorNome(produtos.emEstoque.nome).then((produto) => {
      cy.adicionarAoCarrinho(produto.id, 2)
      cy.get('[data-test="cart-quantity"]').should('have.text', '2')

      cy.visit('/checkout')
      cy.get('[data-test="product-title"]').should('contain.text', produto.name)
      cy.get('[data-test="product-quantity"]').should('have.value', '2')
      cy.get('[data-test="cart-total"]').should('have.text', `$${(produto.price * 2).toFixed(2)}`)
    })
  })

  it('CT-UI-04 [NEG] não permite quantidade 0 no carrinho (ajusta para 1)', () => {
    cy.obterProdutoPorNome(produtos.emEstoque.nome).then((produto) => {
      cy.adicionarAoCarrinho(produto.id, 1)
      cy.visit('/checkout')

      cy.get('[data-test="product-quantity"]').clear().type('0').blur()
      cy.get('#toast-container').should('contain.text', 'Product quantity updated')
      cy.get('[data-test="product-quantity"]').should('have.value', '1')
      cy.get('[data-test="cart-total"]').should('have.text', `$${produto.price.toFixed(2)}`)
    })
  })

  it('CT-UI-05 [NEG] bloqueia compra de produto sem estoque na interface', () => {
    cy.obterProdutoPorNome(produtos.semEstoque.nome).then((produto) => {
      expect(produto.in_stock, 'pré-condição: produto sem estoque').to.eq(false)
      cy.visit(`/product/${produto.id}`)
      cy.get('[data-test="out-of-stock"]').should('have.text', 'Out of stock')
      cy.get('[data-test="add-to-cart"]').should('be.disabled')
      cy.get('[data-test="quantity"]').should('be.disabled')
    })
  })
})
