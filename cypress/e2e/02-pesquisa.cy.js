describe('Requisito 2 - Pesquisa e Visualização de Produtos', () => {
  
  beforeEach(() => {
    cy.visit('/')
  })

  it('CT05 - Pesquisar por produto existente "T-Shirt"', () => {
    // Search for existing product
    cy.get('input[type="text"]').first().type('T-Shirt')
    cy.get('button[type="submit"]').first().click()

    // Verify search results are displayed
    cy.get('.features_items').should('be.visible')
    
    // Verify at least one product is displayed
    cy.get('.productinfo').should('exist')
  })

  it('CT07 - Abrir detalhes de um produto', () => {
    // Click on a product to view details
    cy.contains('Blue Top').click()

    // Verify product details page is displayed
    cy.get('.product-information').should('be.visible')
    
    // Verify product details are shown
    cy.get('.product-information h2').should('be.visible')
    
    // Verify Add to cart button is present
    cy.contains('Add to cart').should('be.visible')
  })
})
