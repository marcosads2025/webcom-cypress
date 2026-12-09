# GUIA PASSO A PASSO - COMO EXECUTAR O PROJETO WEBCOM QA

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:
- **Node.js** v18 LTS ou superior - [Download](https://nodejs.org/)
- **IntelliJ IDEA** (Community ou Ultimate) - [Download](https://www.jetbrains.com/idea/download/)
- **Windsurf Plugin** instalado no IntelliJ IDEA
- **Google Chrome** navegador
- **Git** - [Download](https://git-scm.com/)

---

## PASSO 1 - Abrir o Projeto no IntelliJ IDEA

1. Abra o **IntelliJ IDEA**
2. No menu superior, clique em **File** > **Open**
3. Navegue até a pasta: `C:\Projetos\webcon`
4. Selecione a pasta e clique em **Open**
5. Aguarde o IntelliJ IDEA indexar o projeto (pode levar alguns segundos)
6. O projeto será reconhecido automaticamente como um projeto Node.js

---

## PASSO 2 - Abrir o Terminal Integrado

1. No IntelliJ IDEA, pressione **Alt + F12**
   - OU clique em **View** > **Tool Windows** > **Terminal**
2. O terminal integrado abrirá na parte inferior da tela
3. Verifique se você está no diretório correto: `C:\Projetos\webcon`

---

## PASSO 3 - Instalar as Dependências

No terminal do IntelliJ IDEA, execute:

```bash
npm install
```

**O que acontece:**
- O npm lerá o arquivo `package.json`
- Baixará o Cypress 13.6.0 e todas as dependências
- Criará a pasta `node_modules` (pode levar 2-5 minutos)
- Criará o arquivo `package-lock.json`

**Verificação:**
- Após terminar, você verá uma mensagem de sucesso
- A pasta `node_modules` aparecerá no explorador de arquivos do IntelliJ

---

## PASSO 4 - Executar os Testes (Modo Interativo)

### Opção A: Abrir o Cypress Test Runner (Recomendado para Desenvolvimento)

No terminal, execute:

```bash
npm run test:open
```

**O que acontece:**
- O Cypress Test Runner abrirá em uma janela separada
- Você verá todos os arquivos de teste listados
- Clique em qualquer teste para executá-lo
- O navegador Chrome abrirá mostrando a execução em tempo real

**Como usar:**
1. Clique em `01-registro.cy.js` para ver os testes de registro
2. Clique no botão de play ao lado de cada teste
3. Observe a execução passo a passo no navegador
4. Use o painel esquerdo para ver os comandos executados

### Opção B: Executar Todos os Testes (Modo Headless)

No terminal, execute:

```bash
npm test
```

**O que acontece:**
- Todos os testes executam sem interface gráfica
- O resultado aparece no terminal
- Screenshots de falhas são salvos em `cypress/screenshots/`
- Vídeos são salvos em `cypress/videos/`

### Opção C: Executar Apenas no Chrome

No terminal, execute:

```bash
npm run test:chrome
```

### Opção D: Executar com Interface Gráfica (Headed)

No terminal, execute:

```bash
npm run test:headed
```

---

## PASSO 5 - Entender a Estrutura dos Testes

### Testes E2E (End-to-End)

Os testes estão organizados por requisito:

- **01-registro.cy.js** - Testa cadastro e exclusão de usuário
  - CT01: Cadastrar usuário novo
  - CT04: Excluir conta após cadastro

- **02-pesquisa.cy.js** - Testa busca e visualização de produtos
  - CT05: Pesquisar produto existente
  - CT07: Abrir detalhes de produto

- **03-carrinho.cy.js** - Testa carrinho de compras
  - CT09: Adicionar produto ao carrinho
  - CT12: Remover produto do carrinho

- **04-checkout.cy.js** - Testa finalização de compra
  - CT13: Finalizar compra com usuário logado
  - CT14: Tentar finalizar sem login

### Testes de API

- **api.cy.js** - Testa endpoints da API
  - API01: Listar produtos
  - API02: Buscar produto

---

## PASSO 6 - Executar Testes de Carga com JMeter

1. Abra o **Apache JMeter** (se não tiver, baixe em [jmeter.apache.org](https://jmeter.apache.org/))
2. No JMeter, clique em **File** > **Open**
3. Navegue até: `C:\Projetos\webcon\jmeter\webcom-carga.jmx`
4. Clique em **Open**
5. Clique no botão verde (**Start**) na barra superior
6. Observe os resultados na aba "View Results Tree"
7. Após terminar, clique no botão vermelho (**Stop**)

**Configuração do teste:**
- 50 usuários simultâneos
- 5 iterações por usuário
- Ramp-up de 10 segundos
- Testa: Home page, Products page, Search API

---

## PASSO 7 - Configurar e Executar o GitHub Actions (Opcional)

### 7.1 Fazer Push para o GitHub

1. Abra o terminal do IntelliJ IDEA
2. Execute os comandos:

```bash
git init
git add .
git commit -m "Projeto WebCom QA inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/webcon-qa.git
git push -u origin main
```

**Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub**

### 7.2 Ativar o GitHub Actions

1. Acesse [github.com](https://github.com)
2. Vá até o repositório que você criou
3. Clique na aba **Actions**
4. O workflow `Cypress E2E Tests` será executado automaticamente
5. Clique no workflow para ver os logs de execução

---

## PASSO 8 - Documentar Bugs Encontrados

Se encontrar bugs durante a execução:

1. Abra o arquivo `RELATORIO-BUGS.md` no IntelliJ IDEA
2. Use o template fornecido para documentar cada bug
3. Inclua:
   - ID do bug (BUG-01, BUG-02, etc.)
   - Título descritivo
   - Severidade (Crítico, Alto, Médio, Baixo)
   - Caso de teste relacionado
   - Passos para reproduzir
   - Resultado esperado vs atual
   - Evidências (screenshots)

---

## PASSO 9 - Executar os Testes Manuais

1. Abra o arquivo `CASOS-MANUAIS.md` no IntelliJ IDEA
2. Siga os passos de cada caso de teste manualmente no navegador
3. Marque quais casos passaram e quais falharam
4. Documente os resultados no `RELATORIO-BUGS.md`

---

## Solução de Problemas

### Problema: "npm: command not found"

**Solução:**
- Verifique se o Node.js está instalado: `node --version`
- Se não estiver, baixe e instale em [nodejs.org](https://nodejs.org/)
- Reinicie o IntelliJ IDEA após a instalação

### Problema: "Cannot find module 'cypress'"

**Solução:**
- Execute `npm install` novamente
- Verifique se a pasta `node_modules` existe
- Delete `node_modules` e `package-lock.json`, depois execute `npm install` novamente

### Problema: "Element not found" nos testes

**Solução:**
- O site automationexercise.com pode ter mudado
- Abra o Cypress com `npm run test:open`
- Use o **Selector Playground** (ícone de mira) para identificar novos seletores
- Atualize os seletores nos arquivos `.cy.js`

### Problema: Timeout nos testes

**Solução:**
- Abra `cypress.config.js`
- Aumente os valores:
  ```javascript
  defaultCommandTimeout: 15000,  // era 10000
  pageLoadTimeout: 60000,        // era 30000
  ```

### Problema: Site fora do ar

**Solução:**
- Verifique se https://automationexercise.com/ abre no navegador
- Se estiver fora do ar, documente no RELATORIO-BUGS.md
- Tente novamente mais tarde

---

## Resumo dos Comandos

| Comando | Descrição |
|---------|-----------|
| `npm install` | Instala dependências |
| `npm run test:open` | Abre Cypress Test Runner |
| `npm test` | Executa todos os testes (headless) |
| `npm run test:chrome` | Executa no Chrome |
| `npm run test:headed` | Executa com interface gráfica |
| `npm run test:debug` | Executa em modo debug |

---

## Próximos Passos Após Execução

1. **Verificar resultados:** Veja quais testes passaram e quais falharam
2. **Documentar bugs:** Atualize `RELATORIO-BUGS.md` com bugs encontrados
3. **Ajustar testes:** Corrija testes que falharam devido a seletores
4. **Executar novamente:** Rode `npm test` para verificar correções
5. **Preparar entrega:** Revise todos os arquivos .md e o README

---

## Suporte

- **Professor:** Rafael Ramos
- **Aluno:** Marcos Silva
- **Instituição:** UNIPÊ - Centro Universitário de João Pessoa

---
**Data de criação:** 07 de Dezembro de 2026
**Versão:** 1.0
