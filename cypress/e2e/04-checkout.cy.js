describe('Requisito 4 - Finalização da Compra', () => {
  
  const generateUniqueEmail = () => {
    const timestamp = Date.now()
    return `marcos.checkout${timestamp}@example.com`
  }

  beforeEach(() => {
    cy.visit('/')
  })

  it('CT13 - Finalizar compra com usuário logado e cartão válido', () => {
    const uniqueEmail = generateUniqueEmail()
    const nome = 'Marcos Silva'
    const senha = 'Senha123!'

    // Register and login user
    cy.contains('Signup / Login').click()
    cy.get('[data-qa="signup-name"]').type(nome)
    cy.get('[data-qa="signup-email"]').type(uniqueEmail)
    cy.get('[data-qa="signup-button"]').click()

    cy.get('input[type="radio"][value="Mr"]').check()
    cy.get('[data-qa="password"]').type(senha)
    cy.get('[data-qa="days"]').select('1')
    cy.get('[data-qa="months"]').select('January')
    cy.get('[data-qa="years"]').select('2000')
    cy.get('[data-qa="first_name"]').type('Marcos')
    cy.get('[data-qa="last_name"]').type('Silva')
    cy.get('[data-qa="address"]').type('Rua Teste, 123')
    cy.get('[data-qa="state"]').type('California')
    cy.get('[data-qa="city"]').type('Los Angeles')
    cy.get('[data-qa="zipcode"]').type('90001')
    cy.get('[data-qa="mobile_number"]').type('11999999999')
    cy.get('[data-qa="create-account"]').click()
    cy.get('[data-qa="continue-button"]').click()

    // Add product to cart
    cy.contains('Blue Top').click()
    cy.contains('Add to cart').click()
    cy.contains('Continue Shopping', { timeout: 5000 }).click()

    // Proceed to checkout
    cy.contains('Cart').click()
    cy.contains('Proceed To Checkout').click()

    // Place order
    cy.contains('Place Order').click()

    // Fill payment details
    cy.get('input[data-qa="name-on-card"]').type('Marcos Silva')
    cy.get('input[data-qa="card-number"]').type('4111111111111111')
    cy.get('input[data-qa="cvc"]').type('123')
    cy.get('input[data-qa="expiry-month"]').type('12')
    cy.get('input[data-qa="expiry-year"]').type('2030')
    cy.get('button[data-qa="pay-and-confirm-order"]').click()

    // Verify order placed message
    cy.contains('Order Placed!').should('be.visible')
  })

  it('CT14 - Tentar finalizar sem estar logado', () => {
    // Add product to cart without logging in
    cy.contains('Blue Top').click()
    cy.contains('Add to cart').click()
    cy.contains('Continue Shopping', { timeout: 5000 }).click()

    // Try to proceed to checkout
    cy.contains('Cart').click()
    cy.contains('Proceed To Checkout').click()

    // Verify redirect to login page
    cy.url().should('include', '/login')
    cy.contains('Login to your account').should('be.visible')
  })
})
