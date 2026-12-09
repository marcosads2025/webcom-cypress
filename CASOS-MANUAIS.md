# CASOS DE TESTE MANUAIS - WEBCOM

## Informações Gerais

- **Instituição:** UNIPÊ - Centro Universitário de João Pessoa
- **Curso:** Pós em Desenvolvimento de Aplicações Web
- **Módulo:** Teste de Software para Sistemas Web
- **Professor:** Rafael Ramos
- **Aluno:** Marcos Silva
- **Site alvo:** https://automationexercise.com/
- **Total de casos:** 16 (4 por requisito)

---

## Requisito 1 - Registro de Usuário

### CT01 - Cadastrar usuário novo com dados válidos

| Campo | Valor |
|-------|-------|
| **ID** | CT01 |
| **Título** | Cadastrar usuário novo com dados válidos |
| **Requisito** | REQ01 - Registro de Usuário |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/
- Usuário não possui conta cadastrada

**Passos:**
1. Clicar no botão "Signup / Login" no menu superior
2. Preencher o campo "Name" com "Marcos Silva"
3. Preencher o campo "Email" com um e-mail único (ex: marcos.teste12345@example.com)
4. Clicar no botão "Signup"
5. Preencher o campo "Password" com "Senha123!"
6. Selecionar o título "Mr."
7. Preencher "Date of birth" (dia, mês, ano)
8. Marcar checkbox "Sign up for our newsletter!"
9. Preencher "First name" com "Marcos"
10. Preencher "Last name" com "Silva"
11. Preencher "Company" com "UNIPÊ"
12. Preencher "Address" com "Rua Teste, 123"
13. Preencher "Address2" com "Apto 456"
14. Selecionar "Country" como "United States"
15. Preencher "State" com "California"
16. Preencher "City" com "Los Angeles"
17. Preencher "Zipcode" com "90001"
18. Preencher "Mobile Number" com "11999999999"
19. Clicar no botão "Create Account"

**Resultado Esperado:**
- Exibir mensagem "Account Created!"
- Redirecionar para página "Account Created!"
- Exibir botão "Continue"

---

### CT02 - Tentar cadastrar com e-mail já existente

| Campo | Valor |
|-------|-------|
| **ID** | CT02 |
| **Título** | Tentar cadastrar com e-mail já existente |
| **Requisito** | REQ01 - Registro de Usuário |
| **Prioridade** | Alta |
| **Tipo** | Funcional Negativo |

**Pré-condição:**
- Usuário já possui conta cadastrada com e-mail "marcos.existente@example.com"

**Passos:**
1. Clicar no botão "Signup / Login" no menu superior
2. Preencher o campo "Name" com "Marcos Silva"
3. Preencher o campo "Email" com "marcos.existente@example.com" (e-mail já cadastrado)
4. Clicar no botão "Signup"

**Resultado Esperado:**
- Exibir mensagem "Email Address already exist!"
- NÃO criar conta duplicada
- Permanecer na página de login/cadastro

---

### CT03 - Cadastrar com campo obrigatório vazio

| Campo | Valor |
|-------|-------|
| **ID** | CT03 |
| **Título** | Cadastrar com campo obrigatório vazio |
| **Requisito** | REQ01 - Registro de Usuário |
| **Prioridade** | Alta |
| **Tipo** | Funcional Negativo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/

**Passos:**
1. Clicar no botão "Signup / Login" no menu superior
2. Preencher o campo "Name" com "Marcos Silva"
3. DEIXAR o campo "Email" em branco
4. Clicar no botão "Signup"

**Resultado Esperado:**
- Bloquear o cadastro
- Exibir mensagem de erro indicando campo obrigatório
- NÃO criar a conta

---

### CT04 - Excluir conta após cadastro

| Campo | Valor |
|-------|-------|
| **ID** | CT04 |
| **Título** | Excluir conta após cadastro |
| **Requisito** | REQ01 - Registro de Usuário |
| **Prioridade** | Média |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário está logado com conta cadastrada

**Passos:**
1. Clicar no botão "Delete Account" no menu superior (ou na área de usuário)
2. Confirmar a exclusão se solicitado

**Resultado Esperado:**
- Exibir mensagem "Account Deleted!"
- Redirecionar para página inicial ou página de exclusão confirmada
- Usuário não conseguir mais fazer login com essa conta

---

## Requisito 2 - Pesquisa e Visualização de Produtos

### CT05 - Pesquisar por produto existente "T-Shirt"

| Campo | Valor |
|-------|-------|
| **ID** | CT05 |
| **Título** | Pesquisar por produto existente "T-Shirt" |
| **Requisito** | REQ02 - Pesquisa e Visualização de Produtos |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/

**Passos:**
1. Localizar a barra de pesquisa no topo da página
2. Digitar "T-Shirt" no campo de busca
3. Clicar no botão de busca (ícone de lupa) ou pressionar Enter

**Resultado Esperado:**
- Exibir lista de produtos contendo "T-Shirt" no nome
- Cada produto deve mostrar: nome, preço e imagem
- A quantidade de resultados deve ser maior que zero

---

### CT06 - Pesquisar por produto inexistente "XYZ123"

| Campo | Valor |
|-------|-------|
| **ID** | CT06 |
| **Título** | Pesquisar por produto inexistente "XYZ123" |
| **Requisito** | REQ02 - Pesquisa e Visualização de Produtos |
| **Prioridade** | Média |
| **Tipo** | Funcional Negativo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/

**Passos:**
1. Localizar a barra de pesquisa no topo da página
2. Digitar "XYZ123" no campo de busca
3. Clicar no botão de busca (ícone de lupa) ou pressionar Enter

**Resultado Esperado:**
- Exibir mensagem "No products found" ou similar
- OU exibir lista vazia de produtos
- NÃO exibir nenhum produto

---

### CT07 - Abrir detalhes de um produto

| Campo | Valor |
|-------|-------|
| **ID** | CT07 |
| **Título** | Abrir detalhes de um produto |
| **Requisito** | REQ02 - Pesquisa e Visualização de Produtos |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário está na página de produtos ou na home

**Passos:**
1. Clicar na imagem ou nome de um produto qualquer (ex: "Blue Top")
2. Aguardar carregamento da página de detalhes

**Resultado Esperado:**
- Exibir página de detalhes do produto
- Mostrar nome do produto
- Mostrar preço do produto
- Mostrar categoria
- Mostrar disponibilidade (In Stock/Out of Stock)
- Mostrar condição (New)
- Mostrar descrição do produto
- Exibir botão "Add to cart"

---

### CT08 - Pesquisar com campo vazio

| Campo | Valor |
|-------|-------|
| **ID** | CT08 |
| **Título** | Pesquisar com campo vazio |
| **Requisito** | REQ02 - Pesquisa e Visualização de Produtos |
| **Prioridade** | Baixa |
| **Tipo** | Funcional Negativo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/

**Passos:**
1. Localizar a barra de pesquisa no topo da página
2. DEIXAR o campo de busca em branco

**Resultado Esperado:**
- Manter na página atual (home ou produtos)
- OU exibir todos os produtos
- NÃO gerar erro de sistema

---

## Requisito 3 - Adição de Itens ao Carrinho de Compras

### CT09 - Adicionar 1 produto ao carrinho

| Campo | Valor |
|-------|-------|
| **ID** | CT09 |
| **Título** | Adicionar 1 produto ao carrinho |
| **Requisito** | REQ03 - Adição de Itens ao Carrinho |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/
- Carrinho está vazio

**Passos:**
1. Clicar em um produto para ver detalhes (ex: "Blue Top")
2. Na página de detalhes, clicar no botão "Add to cart"
3. Clicar no botão "View Cart" no modal que aparece

**Resultado Esperado:**
- Produto aparece no carrinho
- Nome do produto está correto
- Preço do produto está correto
- Quantidade é 1
- Imagem do produto é exibida

---

### CT10 - Adicionar 2 produtos diferentes

| Campo | Valor |
|-------|-------|
| **ID** | CT10 |
| **Título** | Adicionar 2 produtos diferentes |
| **Requisito** | REQ03 - Adição de Itens ao Carrinho |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário acessa https://automationexercise.com/

**Passos:**
1. Adicionar o produto "Blue Top" ao carrinho
2. Voltar para a página de produtos
3. Adicionar o produto "Men Tshirt" ao carrinho
4. Clicar em "Cart" no menu superior para visualizar o carrinho

**Resultado Esperado:**
- Ambos os produtos aparecem no carrinho
- "Blue Top" com quantidade 1
- "Men Tshirt" com quantidade 1
- Total é a soma dos preços dos dois produtos
- Cada produto mostra seu preço individual correto

---

### CT11 - Aumentar quantidade para 3 unidades

| Campo | Valor |
|-------|-------|
| **ID** | CT11 |
| **Título** | Aumentar quantidade para 3 unidades |
| **Requisito** | REQ03 - Adição de Itens ao Carrinho |
| **Prioridade** | Média |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário tem um produto no carrinho (ex: "Blue Top" com preço Rs. 500)

**Passos:**
1. Acessar o carrinho
2. No campo de quantidade do produto, alterar de 1 para 3
3. Clicar no botão de atualizar (se houver) ou aguardar atualização automática

**Resultado Esperado:**
- Quantidade atualizada para 3
- Total do item é 3x o preço unitário (ex: Rs. 1500 se preço é Rs. 500)
- Total do carrinho é atualizado corretamente

---

### CT12 - Remover produto do carrinho

| Campo | Valor |
|-------|-------|
| **ID** | CT12 |
| **Título** | Remover produto do carrinho |
| **Requisito** | REQ03 - Adição de Itens ao Carrinho |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário tem pelo menos 1 produto no carrinho

**Passos:**
1. Acessar o carrinho
2. Clicar no ícone "X" ou botão "Delete" ao lado do produto
3. Confirmar remoção se solicitado

**Resultado Esperado:**
- Produto é removido do carrinho
- Carrinho fica vazio
- Exibir mensagem "Cart is empty!" ou similar
- Total do carrinho é Rs. 0

---

## Requisito 4 - Finalização da Compra

### CT13 - Finalizar compra com usuário logado e cartão válido

| Campo | Valor |
|-------|-------|
| **ID** | CT13 |
| **Título** | Finalizar compra com usuário logado e cartão válido |
| **Requisito** | REQ04 - Finalização da Compra |
| **Prioridade** | Alta |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário está logado
- Usuário tem produtos no carrinho

**Passos:**
1. Acessar o carrinho
2. Clicar no botão "Proceed to Checkout"
3. Verificar endereço de entrega e faturamento
4. Clicar em "Place Order"
5. Preencher "Name on Card" com "Marcos Silva"
6. Preencher "Card Number" com "4111111111111111"
7. Preencher "CVC" com "123"
8. Preencher "Expiration" com "12/2030"
9. Clicar em "Pay and Confirm Order"

**Resultado Esperado:**
- Exibir mensagem "Order Placed!"
- Exibir página de confirmação do pedido
- Mostrar número do pedido gerado

---

### CT14 - Tentar finalizar sem estar logado

| Campo | Valor |
|-------|-------|
| **ID** | CT14 |
| **Título** | Tentar finalizar sem estar logado |
| **Requisito** | REQ04 - Finalização da Compra |
| **Prioridade** | Alta |
| **Tipo** | Funcional Negativo |

**Pré-condição:**
- Usuário NÃO está logado
- Usuário tem produtos no carrinho

**Passos:**
1. Acessar o carrinho
2. Clicar no botão "Proceed to Checkout"

**Resultado Esperado:**
- Redirecionar para página de login (/login)
- Exibir mensagem solicitando login para continuar
- NÃO permitir prosseguir para checkout

---

### CT15 - Finalizar com dados de cartão inválido

| Campo | Valor |
|-------|-------|
| **ID** | CT15 |
| **Título** | Finalizar com dados de cartão inválido |
| **Requisito** | REQ04 - Finalização da Compra |
| **Prioridade** | Média |
| **Tipo** | Funcional Negativo |

**Pré-condição:**
- Usuário está logado
- Usuário tem produtos no carrinho

**Passos:**
1. Acessar o carrinho
2. Clicar no botão "Proceed to Checkout"
3. Clicar em "Place Order"
4. Preencher "Name on Card" com "Teste Invalido"
5. Preencher "Card Number" com "0000000000000000" (número inválido)
6. Preencher "CVC" com "000"
7. Preencher "Expiration" com "12/2020" (data expirada)
8. Clicar em "Pay and Confirm Order"

**Resultado Esperado:**
- Rejeitar o pagamento
- Exibir mensagem de erro de cartão inválido
- NÃO confirmar o pedido
- Permitir corrigir os dados

---

### CT16 - Verificar pedido após compra

| Campo | Valor |
|-------|-------|
| **ID** | CT16 |
| **Título** | Verificar pedido após compra |
| **Requisito** | REQ04 - Finalização da Compra |
| **Prioridade** | Média |
| **Tipo** | Funcional Positivo |

**Pré-condição:**
- Usuário realizou uma compra com sucesso
- Usuário tem o número do pedido

**Passos:**
1. Clicar em "Download Invoice" na página de confirmação (se disponível)
2. OU acessar "Order History" na área do usuário
3. Localizar o pedido pelo número

**Resultado Esperado:**
- Pedido é rastreável pelo número
- Detalhes do pedido são exibidos (produtos, valores, data)
- Status do pedido é visível

---

## Resumo dos Casos de Teste

| ID | Caso | Requisito | Prioridade | Tipo |
|----|------|-----------|------------|------|
| CT01 | Cadastrar usuário novo com dados válidos | REQ01 | Alta | Positivo |
| CT02 | Tentar cadastrar com e-mail já existente | REQ01 | Alta | Negativo |
| CT03 | Cadastrar com campo obrigatório vazio | REQ01 | Alta | Negativo |
| CT04 | Excluir conta após cadastro | REQ01 | Média | Positivo |
| CT05 | Pesquisar por produto existente "T-Shirt" | REQ02 | Alta | Positivo |
| CT06 | Pesquisar por produto inexistente "XYZ123" | REQ02 | Média | Negativo |
| CT07 | Abrir detalhes de um produto | REQ02 | Alta | Positivo |
| CT08 | Pesquisar com campo vazio | REQ02 | Baixa | Negativo |
| CT09 | Adicionar 1 produto ao carrinho | REQ03 | Alta | Positivo |
| CT10 | Adicionar 2 produtos diferentes | REQ03 | Alta | Positivo |
| CT11 | Aumentar quantidade para 3 unidades | REQ03 | Média | Positivo |
| CT12 | Remover produto do carrinho | REQ03 | Alta | Positivo |
| CT13 | Finalizar compra com usuário logado e cartão válido | REQ04 | Alta | Positivo |
| CT14 | Tentar finalizar sem estar logado | REQ04 | Alta | Negativo |
| CT15 | Finalizar com dados de cartão inválido | REQ04 | Média | Negativo |
| CT16 | Verificar pedido após compra | REQ04 | Média | Positivo |

**Total de casos:** 16
**Casos positivos:** 9
**Casos negativos:** 7
**Prioridade Alta:** 9
**Prioridade Média:** 5
**Prioridade Baixa:** 2

---
**Data de criação:** 07 de Dezembro de 2026
**Versão:** 1.0
