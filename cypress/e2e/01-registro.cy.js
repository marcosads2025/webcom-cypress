describe('Requisito 1 - Registro de Usuário', () => {
  
  // Generate unique email using timestamp
  const generateUniqueEmail = () => {
    const timestamp = Date.now()
    return `marcos.teste${timestamp}@example.com`
  }

  beforeEach(() => {
    cy.visit('/')
  })

  it('CT01 - Cadastrar usuário novo com dados válidos', () => {
    const uniqueEmail = generateUniqueEmail()
    const nome = 'Marcos Silva'
    const senha = 'Senha123!'

    // Navigate to signup page
    cy.contains('Signup / Login').click()
    
    // Fill signup form
    cy.get('[data-qa="signup-name"]').type(nome)
    cy.get('[data-qa="signup-email"]').type(uniqueEmail)
    cy.get('[data-qa="signup-button"]').click()

    // Verify registration form is displayed
    cy.get('h2').should('contain', 'Enter Account Information')

    // Fill registration details
    cy.get('input[type="radio"][value="Mr"]').check()
    cy.get('[data-qa="password"]').type(senha)
    cy.get('[data-qa="days"]').select('1')
    cy.get('[data-qa="months"]').select('January')
    cy.get('[data-qa="years"]').select('2000')
    cy.get('[data-qa="first_name"]').type('Marcos')
    cy.get('[data-qa="last_name"]').type('Silva')
    cy.get('[data-qa="company"]').type('UNIPÊ')
    cy.get('[data-qa="address"]').type('Rua Teste, 123')
    cy.get('[data-qa="address2"]').type('Apto 456')
    cy.get('[data-qa="country"]').select('United States')
    cy.get('[data-qa="state"]').type('California')
    cy.get('[data-qa="city"]').type('Los Angeles')
    cy.get('[data-qa="zipcode"]').type('90001')
    cy.get('[data-qa="mobile_number"]').type('11999999999')
    
    // Submit registration
    cy.get('[data-qa="create-account"]').click()

    // Verify account created message
    cy.get('b').should('contain', 'Account Created!')
    cy.get('[data-qa="continue-button"]').click()

    // Verify user is logged in
    cy.contains('Logged in as').should('be.visible')
  })

  it('CT04 - Excluir conta após cadastro', () => {
    const uniqueEmail = generateUniqueEmail()
    const nome = 'Marcos Silva'
    const senha = 'Senha123!'

    // First, register a new user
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

    // Now delete the account
    cy.contains('Delete Account').click()

    // Verify account deleted message
    cy.get('b').should('contain', 'Account Deleted!')
    cy.get('[data-qa="continue-button"]').click()

    // Verify user is no longer logged in
    cy.contains('Logged in as').should('not.exist')
  })
})
