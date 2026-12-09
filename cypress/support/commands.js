// Custom commands for WebCom testing

// Command to register a new user
Cypress.Commands.add('registrarUsuario', (nome, email, senha) => {
  cy.visit('/signup')
  cy.get('[data-qa="signup-name"]').clear().type(nome)
  cy.get('[data-qa="signup-email"]').clear().type(email)
  cy.get('[data-qa="signup-button"]').click()
  
  // Fill registration form
  cy.get('input[type="radio"][value="Mr"]').check()
  cy.get('[data-qa="password"]').type(senha)
  cy.get('[data-qa="days"]').select('1')
  cy.get('[data-qa="months"]').select('January')
  cy.get('[data-qa="years"]').select('2000')
  cy.get('[data-qa="first_name"]').type(nome.split(' ')[0])
  cy.get('[data-qa="last_name"]').type(nome.split(' ')[1] || 'Silva')
  cy.get('[data-qa="company"]').type('UNIPÊ')
  cy.get('[data-qa="address"]').type('Rua Teste, 123')
  cy.get('[data-qa="address2"]').type('Apto 456')
  cy.get('[data-qa="country"]').select('United States')
  cy.get('[data-qa="state"]').type('California')
  cy.get('[data-qa="city"]').type('Los Angeles')
  cy.get('[data-qa="zipcode"]').type('90001')
  cy.get('[data-qa="mobile_number"]').type('11999999999')
  cy.get('[data-qa="create-account"]').click()
})

// Command to login
Cypress.Commands.add('login', (email, senha) => {
  cy.visit('/login')
  cy.get('[data-qa="login-email"]').clear().type(email)
  cy.get('[data-qa="login-password"]').clear().type(senha)
  cy.get('[data-qa="login-button"]').click()
})

// Command to add product to cart
Cypress.Commands.add('adicionarAoCarrinho', (produtoNome) => {
  cy.contains(produtoNome).click()
  cy.get('[data-qa="add-to-cart"]').click()
  cy.get('[data-qa="continue-shopping"]', { timeout: 5000 }).click()
})

// Command to delete account
Cypress.Commands.add('deletarConta', () => {
  cy.get('[data-qa="delete-account"]').click()
})

// Command to search product
Cypress.Commands.add('pesquisarProduto', (termo) => {
  cy.get('[data-qa="search-product"]').clear().type(termo)
  cy.get('[data-qa="search-button"]').click()
})

// Command to proceed to checkout
Cypress.Commands.add('prosseguirCheckout', () => {
  cy.get('[data-qa="proceed-to-checkout"]').click()
})

// Command to place order
Cypress.Commands.add('realizarPedido', (dadosCartao) => {
  cy.get('[data-qa="place-order"]').click()
  cy.get('[data-qa="name-on-card"]').type(dadosCartao.nome)
  cy.get('[data-qa="card-number"]').type(dadosCartao.numero)
  cy.get('[data-qa="cvc"]').type(dadosCartao.cvc)
  cy.get('[data-qa="expiry-month"]').type(dadosCartao.mes)
  cy.get('[data-qa="expiry-year"]').type(dadosCartao.ano)
  cy.get('[data-qa="pay-and-confirm-order"]').click()
})
