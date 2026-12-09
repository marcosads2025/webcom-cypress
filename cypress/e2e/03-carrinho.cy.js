describe('Requisito 3 - Adição de Itens ao Carrinho de Compras', () => {
  
  beforeEach(() => {
    cy.visit('/')
  })

  it('CT09 - Adicionar 1 produto ao carrinho', () => {
    // Add product to cart
    cy.contains('Blue Top').click()
    cy.contains('Add to cart').click()
    
    // View cart
    cy.contains('Continue Shopping', { timeout: 5000 }).click()
    cy.contains('Cart').click()

    // Verify product is in cart
    cy.get('#cart_info_table').should('be.visible')
    cy.get('tr').should('have.length.greaterThan', 1)
  })

  it('CT12 - Remover produto do carrinho', () => {
    // Add product to cart first
    cy.contains('Blue Top').click()
    cy.contains('Add to cart').click()
    cy.contains('Continue Shopping', { timeout: 5000 }).click()
    
    // View cart
    cy.contains('Cart').click()

    // Remove product from cart
    cy.get('.cart_quantity_delete').click()

    // Verify cart is empty
    cy.get('b').should('contain', 'Cart is empty!')
  })
})
