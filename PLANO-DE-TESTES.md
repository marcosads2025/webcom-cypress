# PLANO DE TESTES - WEBCOM

## Informações Gerais

- **Instituição:** UNIPÊ - Centro Universitário de João Pessoa
- **Curso:** Pós em Desenvolvimento de Aplicações Web
- **Módulo:** Teste de Software para Sistemas Web
- **Professor:** Rafael Ramos
- **Aluno:** Marcos Silva
- **Data de entrega:** Dezembro de 2026
- **Site alvo:** https://automationexercise.com/

## 1. Objetivo do Plano

Este plano de testes tem como objetivo estabelecer uma estratégia abrangente para validar a funcionalidade do site de e-commerce WebCom (automationexercise.com), garantindo que os requisitos funcionais críticos operem conforme esperado. O plano aborda testes manuais exploratórios, automação de testes E2E com Cypress, testes de API, testes de carga com JMeter e integração contínua via GitHub Actions.

## 2. Escopo

### 2.1 O que SERÁ testado

**Funcionalidades em escopo:**
- Requisito 1 - Registro de Usuário: cadastro, validação de e-mail duplicado, exclusão de conta
- Requisito 2 - Pesquisa e Visualização de Produtos: busca por produtos existentes e inexistentes, visualização de detalhes
- Requisito 3 - Adição de Itens ao Carrinho: adicionar produtos, modificar quantidade, remover itens, cálculo de total
- Requisito 4 - Finalização da Compra: checkout com login, bloqueio sem login, validação de pagamento
- Funcionalidade adicional: Login e Logout de usuários

**Tipos de teste:**
- Testes funcionais manuais (16 casos)
- Testes E2E automatizados com Cypress (8 casos)
- Testes de API automatizados com Cypress (2 casos)
- Testes de carga com JMeter
- Integração contínua com GitHub Actions

### 2.2 O que NÃO SERÁ testado

**Fora do escopo:**
- Testes de segurança invasivos (penetration testing)
- Testes de aplicativo mobile nativo
- Testes de acessibilidade profunda (WCAG compliance completo)
- Testes de compatibilidade cross-browser extensivos (foco em Chrome)
- Testes de localização/internacionalização
- Testes de performance detalhados além do teste de carga básico
- Testes de usabilidade com usuários reais

## 3. Estratégia de Testes

### 3.1 Abordagem

A estratégia de testes combina testes manuais exploratórios para descoberta inicial de comportamentos, seguidos por automação de casos críticos para regressão contínua. Testes de API validam a camada de serviços, enquanto testes de carga avaliam comportamento sob stress.

### 3.2 Garantia de Cobertura

- **Cobertura funcional:** 100% dos 4 requisitos especificados
- **Cobertura de automação:** 50% dos casos manuais (8 de 16) automatizados como E2E
- **Cobertura de API:** 2 testes de API para validar endpoints críticos
- **Cobertura de carga:** Simulação de 50 usuários simultâneos por 5 minutos

### 3.3 Tempo Estimado

- Testes manuais: ~2 horas para execução completa
- Testes automatizados E2E: ~15 minutos
- Testes de API: ~2 minutos
- Testes de carga: ~5 minutos
- Total de execução completa: ~25 minutos

### 3.4 Contingências

- **Site fora do ar:** Documentar incidente, reagendar execução
- **Lentidão do site:** Aumentar timeouts nos testes automatizados
- **Mudança de seletores:** Atualizar seletores nos testes automatizados
- **Falha intermitente:** Implementar retries nos testes Cypress

## 4. Cronograma

### Dia 1 - Segunda-feira
- **Manhã:** Exploratório inicial do site automationexercise.com
- **Tarde:** Escrita dos casos de teste manuais CT01 a CT04 (Requisito 1)
- **Entregável:** Rascunho dos 4 primeiros casos de teste

### Dia 2 - Terça-feira
- **Manhã:** Escrita dos casos de teste manuais CT05 a CT08 (Requisito 2)
- **Tarde:** Escrita dos casos de teste manuais CT09 a CT12 (Requisito 3)
- **Entregável:** Rascunho dos casos CT05 a CT12

### Dia 3 - Quarta-feira
- **Manhã:** Escrita dos casos de teste manuais CT13 a CT16 (Requisito 4)
- **Revisão:** Revisão completa dos 16 casos de teste manuais
- **Tarde:** Configuração do ambiente Cypress e escrita dos testes 01-registro.cy.js
- **Entregável:** CASOS-MANUAIS.md finalizado + 2 testes E2E de registro

### Dia 4 - Quinta-feira
- **Manhã:** Escrita dos testes E2E 02-pesquisa.cy.js e 03-carrinho.cy.js
- **Tarde:** Escrita dos testes E2E 04-checkout.cy.js e api.cy.js
- **Entregável:** 8 testes E2E + 2 testes de API completos

### Dia 5 - Sexta-feira
- **Manhã:** Execução manual dos 16 casos de teste
- **Tarde:** Documentação de bugs encontrados no RELATORIO-BUGS.md
- **Entregável:** RELATORIO-BUGS.md com bugs documentados

### Dia 6 - Sábado
- **Manhã:** Configuração do pipeline GitHub Actions (.github/workflows/cypress.yml)
- **Tarde:** Criação do script de teste de carga JMeter (webcom-carga.jmx)
- **Entregável:** Pipeline CI/CD configurado + script JMeter

### Dia 7 - Domingo
- **Manhã:** Execução completa da suíte de testes automatizados
- **Tarde:** Reteste de bugs corrigidos, finalização do README.md
- **Entregável:** Parecer final, README.md completo, projeto pronto para entrega

## 5. Recursos

### 5.1 Ferramentas

- **Automação E2E:** Cypress 13.x
- **Linguagem:** JavaScript/Node.js
- **CI/CD:** GitHub Actions
- **Teste de carga:** Apache JMeter 5.6+
- **IDE:** IntelliJ IDEA Ultimate
- **Plugin IA:** Windsurf Plugin integrado no IntelliJ IDEA
- **Navegador:** Google Chrome (principal)

### 5.2 Infraestrutura

- **Ambiente de execução:** Windows 11
- **Node.js:** v18 LTS ou superior
- **Git:** Controle de versão
- **GitHub:** Hospedagem do repositório e CI/CD

### 5.3 Equipe

- **QA/Desenvolvedor:** Marcos Silva
- **Professor orientador:** Rafael Ramos

## 6. Critérios de Entrada e Saída

### 6.1 Critérios de Entrada

- Site automationexercise.com acessível e operacional
- Ambiente Node.js configurado na máquina local
- IntelliJ IDEA instalado com plugin Windsurf
- Acesso ao GitHub para configuração do pipeline
- JMeter instalado para execução de testes de carga

### 6.2 Critérios de Saída (Aceite)

- **Testes manuais:** 90% dos 16 casos executados com sucesso
- **Testes automatizados:** 100% dos 10 testes (8 E2E + 2 API) passando
- **Pipeline CI/CD:** GitHub Actions executando com sucesso
- **Teste de carga:** JMeter executado sem erros críticos
- **Documentação:** Todos os arquivos .md completos e revisados
- **Bugs críticos:** Nenhum bug crítico aberto sem workaround

## 7. Riscos e Contingências

### 7.1 Riscos Identificados

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Site fora do ar durante testes | Baixa | Alto | Documentar incidente, reagendar |
| Mudança de seletores CSS | Média | Médio | Usar seletores data-qa estáveis |
| Lentidão do site afetando testes | Média | Médio | Aumentar timeouts nos testes |
| Falha na execução do GitHub Actions | Baixa | Médio | Verificar logs, ajustar configuração |
| Incompatibilidade de versões | Baixa | Baixo | Fixar versões no package.json |

### 7.2 Planos de Contingência

**Se o site estiver fora do ar:**
- Documentar o horário e duração da indisponibilidade
- Verificar status em https://status.automationexercise.com/ (se disponível)
- Reagendar execução dos testes
- Comunicar ao professor sobre o atraso

**Se seletores mudarem:**
- Usar o Cypress Selector Playground para identificar novos seletores
- Priorizar seletores [data-qa="..."] que são mais estáveis
- Atualizar os testes afetados
- Documentar a mudança no README

**Se o GitHub Actions falhar:**
- Verificar os logs de execução no Actions tab
- Validar configuração do arquivo cypress.yml
- Testar localmente com `cypress run` para isolar o problema
- Verificar permissões do repositório

**Se houver bugs críticos encontrados:**
- Documentar imediatamente no RELATORIO-BUGS.md
- Classificar severidade (Crítico, Alto, Médio, Baixo)
- Incluir evidências (prints, logs)
- Propor workaround se possível

## 8. Entregáveis

1. **PLANO-DE-TESTES.md** - Este documento
2. **CASOS-MANUAIS.md** - 16 casos de teste manuais detalhados
3. **RELATORIO-BUGS.md** - Documentação de bugs encontrados
4. **cypress/e2e/** - 8 testes E2E automatizados
5. **cypress/e2e/api.cy.js** - 2 testes de API automatizados
6. **cypress/support/commands.js** - Comandos customizados Cypress
7. **cypress/fixtures/usuario.json** - Dados de teste
8. **jmeter/webcom-carga.jmx** - Script de teste de carga
9. **.github/workflows/cypress.yml** - Pipeline CI/CD
10. **README.md** - Instruções de execução no IntelliJ IDEA
11. **package.json** - Dependências e scripts do projeto
12. **cypress.config.js** - Configuração do Cypress

## 9. Aprovação

Este plano de testes foi elaborado por Marcos Silva como requisito para conclusão do Módulo - Parte II da Pós em Desenvolvimento de Aplicações Web do Centro Universitário de João Pessoa - UNIPÊ, sob orientação do Professor Rafael Ramos.

---
**Data de criação:** 07 de Dezembro de 2026
**Versão:** 1.0
