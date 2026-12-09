describe('API Tests - WebCom', () => {
  
  const baseUrl = 'https://automationexercise.com'
  
  it('API01 - Verificar API de produtos - GET /api/productsList', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/api/productsList`,
      headers: {
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
      // API returns responseCode and message
      expect(response.body).to.have.property('responseCode')
      expect(response.body.responseCode).to.eq(200)
    })
  })

  it('API02 - Verificar API de busca de produtos - POST /api/searchProduct', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/api/searchProduct`,
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        search_product: 'T-Shirt'
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
      // API returns responseCode and message
      expect(response.body).to.have.property('responseCode')
      expect(response.body.responseCode).to.eq(200)
    })
  })
})
