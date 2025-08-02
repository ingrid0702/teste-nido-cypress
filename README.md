# 🛒 Automação de Testes E-commerce Cypress

## 📋 Objetivo

Este projeto de automação de testes foi desenvolvido para validar a experiência completa de compra em um e-commerce, garantindo que todos os fluxos críticos funcionem corretamente. A automação cobre desde a busca de produtos até a finalização da compra, incluindo criação de conta de usuário e gerenciamento do carrinho de compras.

### 🎯 Principais Funcionalidades Testadas

- **Busca de Produtos**: Validação da funcionalidade de busca na barra superior
- **Navegação de Produtos**: Acesso e visualização de produtos específicos
- **Gerenciamento de Carrinho**: Adição, remoção e alteração de quantidades
- **Criação de Conta**: Registro de novos usuários com dados válidos
- **Checkout Completo**: Preenchimento de dados pessoais e finalização de compra
- **Validações de Sucesso**: Confirmação de pedidos e números de rastreamento

## 🚀 Instruções para Execução

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Navegador Chrome (recomendado)

### Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd cypress-nido
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

### Execução dos Testes

#### Executar todos os testes
```bash
npm run cypress:run
```

#### Executar testes em modo interativo
```bash
npm run cypress:open
```

#### Executar cenários específicos por tag
```bash
# Apenas testes críticos (smoke)
npm run cypress:run -- --env grepTags="@smoke"

# Apenas testes de regressão
npm run cypress:run -- --env grepTags="@regression"

# Testes críticos e de regressão
npm run cypress:run -- --env grepTags="@smoke @regression"
```

#### Executar um cenário específico
```bash
npm run cypress:run -- --spec "cypress/e2e/EcommerceShopping.feature"
```

## 📊 Cenários de Teste

### 🟢 Cenários Críticos (@smoke)

#### 1. Finalizar compra com sucesso usando busca de produto
**Objetivo**: Validar o fluxo completo de compra desde a busca até a finalização
- ✅ Criação de conta de usuário
- ✅ Busca por produto "shirt"
- ✅ Adição ao carrinho
- ✅ Checkout com dados pessoais
- ✅ Finalização da compra
- ✅ Validação de sucesso e número do pedido

### 🔵 Cenários de Regressão (@regression)

#### 2. Adicionar múltiplos produtos ao carrinho
**Objetivo**: Validar a funcionalidade de adicionar múltiplos produtos
- ✅ Busca e adição de "shirt"
- ✅ Busca e adição de "pants"
- ✅ Validação de 2 produtos no carrinho
- ✅ Cálculo correto do valor total

#### 3. Remover produto do carrinho
**Objetivo**: Validar a remoção de produtos do carrinho
- ✅ Adição de produto ao carrinho
- ✅ Remoção do produto
- ✅ Validação de carrinho vazio
- ✅ Mensagem de confirmação

#### 4. Alterar quantidade de produtos no carrinho
**Objetivo**: Validar a alteração de quantidades
- ✅ Adição de produto ao carrinho
- ✅ Alteração da quantidade para "3"
- ✅ Validação da quantidade atualizada
- ✅ Recalculação correta do valor total

#### 5. Criar conta de usuário com dados válidos
**Objetivo**: Validar o processo de criação de conta
- ✅ Navegação para página de criação
- ✅ Criação de conta com dados válidos
- ✅ Validação de sucesso na criação
- ✅ Verificação de informações da conta
- ✅ Validação de login automático

#### 6. Adicionar comentário ao produto
**Objetivo**: Validar a funcionalidade de comentários
- ✅ Criação de conta de usuário
- ✅ Busca e adição de produto
- ✅ Adição de comentário
- ✅ Validação de sucesso do comentário

## 🏗️ Arquitetura do Projeto

```
cypress-nido/
├── cypress/
│   ├── e2e/
│   │   └── EcommerceShopping.feature    # Cenários de teste
│   ├── fixtures/
│   │   └── example.json                 # Dados de teste
│   ├── screenshots/                     # Screenshots de falhas
│   ├── videos/                          # Gravações dos testes
│   └── support/
│       ├── commands.js                  # Comandos customizados
│       ├── e2e.js                       # Configuração do Cypress
│       ├── elements/                     # Seletores de elementos
│       │   ├── AccountElements.js
│       │   ├── CartElements.js
│       │   ├── CategoryElements.js
│       │   ├── CheckoutElements.js
│       │   ├── HomeElements.js
│       │   ├── ProductElements.js
│       │   └── SearchElements.js
│       ├── pageobjects/                 # Page Objects
│       │   ├── AccountPage.js
│       │   ├── CartPage.js
│       │   ├── CategoryPage.js
│       │   ├── CheckoutPage.js
│       │   ├── HomePage.js
│       │   ├── ProductPage.js
│       │   └── SearchPage.js
│       └── steps/                       # Step Definitions
│           └── EcommerceShoppingStep.js
├── cypress.config.ts                    # Configuração do Cypress
├── package.json                         # Dependências do projeto
└── tsconfig.json                        # Configuração TypeScript
```

## 🛠️ Tecnologias Utilizadas

### Core Framework
- **Cypress**: Framework de automação de testes E2E
- **JavaScript**: Linguagem principal de desenvolvimento
- **TypeScript**: Para configurações e tipagem

### Padrões de Desenvolvimento
- **Page Object Model (POM)**: Organização dos seletores e métodos
- **Cucumber/Gherkin**: BDD para escrita dos cenários
- **Step Definitions**: Implementação dos passos dos testes

### Ferramentas e Bibliotecas
- **@badeball/cypress-cucumber-preprocessor**: Integração Cucumber com Cypress
- **cypress-cucumber-preprocessor**: Processamento de arquivos .feature
- **randomuser.me API**: Geração de dados aleatórios para testes

## 📈 Relatórios e Evidências

### Screenshots
- Capturas automáticas em caso de falha
- Localização: `cypress/screenshots/`

### Vídeos
- Gravações completas dos testes
- Localização: `cypress/videos/`

## 🔧 Configurações

### cypress.config.ts
```typescript
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    downloadsFolder: 'cypress/downloads'
  },
})
```

### package.json Scripts
```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run",
    "test:smoke": "cypress run --env grepTags=\"@smoke\"",
    "test:regression": "cypress run --env grepTags=\"@regression\""
  }
}
```
