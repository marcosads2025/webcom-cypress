# WebCom QA - Projeto de Teste de Software

## Informações Gerais

- **Instituição:** UNIPÊ - Centro Universitário de João Pessoa
- **Curso:** Pós em Desenvolvimento de Aplicações Web
- **Módulo:** Teste de Software para Sistemas Web
- **Professor:** Rafael Ramos
- **Aluno:** Marcos Silva
- **Site alvo:** https://automationexercise.com/
- **IDE:** IntelliJ IDEA
- **Plugin IA:** Windsurf Plugin integrado no IntelliJ IDEA

## Descrição do Projeto

Este projeto é o Projeto de Conclusão do Módulo - Parte II da Pós em Desenvolvimento de Aplicações Web. O objetivo é criar uma suíte completa de testes para o site de e-commerce WebCom (automationexercise.com), cobrindo 4 requisitos funcionais críticos.

## Estrutura do Projeto

```
webcon-qa/
├── .idea/                          # Configuração do IntelliJ IDEA
├── .github/
│   └── workflows/
│       └── cypress.yml            # Pipeline CI/CD do GitHub Actions
├── cypress/
│   ├── e2e/
│   │   ├── 01-registro.cy.js      # Testes E2E de registro (2 testes)
│   │   ├── 02-pesquisa.cy.js      # Testes E2E de pesquisa (2 testes)
│   │   ├── 03-carrinho.cy.js      # Testes E2E de carrinho (2 testes)
│   │   ├── 04-checkout.cy.js      # Testes E2E de checkout (2 testes)
│   │   └── api.cy.js              # Testes de API (2 testes)
│   ├── fixtures/
│   │   └── usuario.json           # Dados de teste
│   └── support/
│       ├── commands.js            # Comandos customizados Cypress
│       └── e2e.js                 # Configuração de suporte E2E
├── jmeter/
│   └── webcom-carga.jmx           # Script de teste de carga JMeter
├── PLANO-DE-TESTES.md             # Plano completo de testes
├── CASOS-MANUAIS.md               # 16 casos de teste manuais
├── RELATORIO-BUGS.md              # Relatório de bugs encontrados
├── cypress.config.js              # Configuração do Cypress
├── package.json                   # Dependências e scripts Node.js
└── README.md                      # Este arquivo
```

## Requisitos Funcionais Testados

1. **REQ01 - Registro de Usuário:** Cadastro, validação de e-mail duplicado, exclusão de conta
2. **REQ02 - Pesquisa e Visualização de Produtos:** Busca por produtos, visualização de detalhes
3. **REQ03 - Adição de Itens ao Carrinho:** Adicionar produtos, modificar quantidade, remover itens
4. **REQ04 - Finalização da Compra:** Checkout com login, bloqueio sem login, validação de pagamento

## Pré-requisitos

- **Node.js:** v18 LTS ou superior
- **npm:** v9 ou superior (vem com Node.js)
- **IntelliJ IDEA:** Ultimate ou Community Edition
- **Windsurf Plugin:** Instalado no IntelliJ IDEA
- **Google Chrome:** Navegador para execução dos testes
- **JMeter:** 5.6+ (opcional, para testes de carga)
- **Git:** Para controle de versão

## Como Executar no IntelliJ IDEA

### Passo 1: Abrir o Projeto no IntelliJ IDEA

1. Abra o IntelliJ IDEA
2. Selecione `File` > `Open`
3. Navegue até a pasta `C:\Projetos\webcon`
4. Clique em `Open`
5. O IntelliJ IDEA detectará automaticamente que é um projeto Node.js

### Passo 2: Abrir o Terminal Integrado

1. No IntelliJ IDEA, pressione `Alt + F12` ou
2. Vá em `View` > `Tool Windows` > `Terminal`
3. O terminal integrado abrirá na parte inferior da tela

### Passo 3: Instalar Dependências

No terminal do IntelliJ IDEA, execute:

```bash
npm install
```

Este comando instalará o Cypress e todas as dependências necessárias.

### Passo 4: Executar os Testes

#### Opção A: Executar no modo interativo (recomendado para desenvolvimento)

```bash
npm run test:open
```

Isso abrirá o Cypress Test Runner, onde você pode:
- Ver todos os testes
- Executar testes individualmente
- Ver o navegador em tempo real
- Usar o Time Travel para debugar

#### Opção B: Executar todos os testes no modo headless

```bash
npm test
```

Isso executará todos os testes sem interface gráfica, ideal para CI/CD.

#### Opção C: Executar apenas no Chrome

```bash
npm run test:chrome
```

#### Opção D: Executar com interface gráfica (headed mode)

```bash
npm run test:headed
```

### Passo 5: Visualizar Resultados

Após a execução dos testes:
- Screenshots de falhas serão salvos em `cypress/screenshots/`
- Vídeos de execução serão salvos em `cypress/videos/`
- Relatórios HTML podem ser gerados configurando o Cypress

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm test` | Executa todos os testes em modo headless |
| `npm run test:open` | Abre o Cypress Test Runner interativo |
| `npm run test:chrome` | Executa testes apenas no Chrome |
| `npm run test:headed` | Executa testes com interface gráfica |
| `npm run test:debug` | Abre o Cypress em modo debug |

## Executar Testes de Carga com JMeter

1. Abra o Apache JMeter
2. Selecione `File` > `Open`
3. Navegue até `jmeter/webcom-carga.jmx`
4. Clique em `Open`
5. Clique no botão verde (Start) para executar o teste
6. O teste simulará 50 usuários simultâneos acessando o site

## Configuração do GitHub Actions

O pipeline CI/CD está configurado em `.github/workflows/cypress.yml`. Ele será executado automaticamente:
- Em todo push para as branches `main` ou `master`
- Em todo Pull Request para as branches `main` ou `master`

O pipeline:
1. Instala o Node.js v18
2. Instala as dependências com `npm ci`
3. Executa os testes Cypress no Chrome
4. Faz upload de screenshots e vídeos em caso de falha

## Comandos Customizados Cypress

O projeto inclui comandos customizados em `cypress/support/commands.js`:

- `cy.registrarUsuario(nome, email, senha)` - Registra um novo usuário
- `cy.login(email, senha)` - Faz login de um usuário
- `cy.adicionarAoCarrinho(produtoNome)` - Adiciona produto ao carrinho
- `cy.deletarConta()` - Exclui a conta do usuário
- `cy.pesquisarProduto(termo)` - Pesquisa um produto
- `cy.prosseguirCheckout()` - Prossegue para o checkout
- `cy.realizarPedido(dadosCartao)` - Realiza o pedido com dados do cartão

## Dados de Teste

Os dados de estão configurados em `cypress/fixtures/usuario.json`:

- `usuarioValido` - Dados de usuário válido para cadastro
- `cartaoValido` - Dados de cartão de crédito válido
- `cartaoInvalido` - Dados de cartão de crédito inválido

## Casos de Teste Manuais

Os 16 casos de teste manuais estão documentados em `CASOS-MANUAIS.md`, organizados por requisito:
- 4 casos para Registro de Usuário (CT01-CT04)
- 4 casos para Pesquisa de Produtos (CT05-CT08)
- 4 casos para Carrinho de Compras (CT09-CT12)
- 4 casos para Finalização da Compra (CT13-CT16)

## Relatório de Bugs

Bugs encontrados durante a execução dos testes devem ser documentados em `RELATORIO-BUGS.md`, seguindo o template fornecido.

## Troubleshooting

### Erro: "cy.command is not a function"

Verifique se `cypress/support/e2e.js` está importando os comandos:
```javascript
import './commands'
```

### Erro: "Element not found"

O site automationexercise.com pode ter mudado. Use o Cypress Selector Playground para identificar novos seletores.

### Erro: "Site not responding"

Verifique se o site https://automationexercise.com/ está acessível no navegador.

### Timeout nos testes

Aumente os timeouts em `cypress.config.js`:
```javascript
defaultCommandTimeout: 10000,
pageLoadTimeout: 30000,
```

## Suporte e Contato

- **Professor:** Rafael Ramos
- **Aluno:** Marcos Silva
- **Instituição:** UNIPÊ - Centro Universitário de João Pessoa

## Licença

Este projeto foi desenvolvido para fins acadêmicos como requisito do Módulo - Parte II da Pós em Desenvolvimento de Aplicações Web.

---
**Data de criação:** 07 de Dezembro de 2026
**Versão:** 1.0
