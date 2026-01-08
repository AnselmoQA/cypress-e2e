# 🧪 Projeto de Automação E2E com Cypress

## 📌 Visão Geral

Este projeto tem como objetivo demonstrar a criação de uma **automação de testes End-to-End (E2E)** utilizando **Cypress** com **JavaScript**, aplicando o padrão **Page Object Model (POM)**.

O sistema testado é o **Serverest**, uma aplicação pública utilizada para estudos e práticas de QA:
🔗 [https://front.serverest.dev/login](https://front.serverest.dev/login)

O foco principal é validar o **fluxo positivo de login**, seguindo boas práticas de automação e organização de código.

---

## 🎯 Objetivos do Projeto

* Automatizar testes E2E de forma organizada e escalável
* Aplicar o padrão **Page Object Model**
* Utilizar seletores estáveis (`data-testid`)
* Servir como **projeto de portfólio para QA Júnior / Pleno**
* Facilitar manutenção e evolução dos testes

---

## 🛠️ Tecnologias Utilizadas

* **Node.js**
* **JavaScript (ES6+)**
* **Cypress**
* **Page Object Model (POM)**
* **Git / GitHub**

---

## 📂 Estrutura do Projeto

```
cypress-e2e-serverest/
│
├── cypress/
│   ├── e2e/
│   │   └── login.cy.js
│   │
│   ├── pages/
│   │   └── LoginPage.js
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
├── package.json
├── requirements.txt
└── .gitignore
```

---

## 📋 Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

* **Node.js** versão 18 ou superior
* **NPM** versão 9 ou superior
* Navegador **Google Chrome** (recomendado)

As dependências estão documentadas em `requirements.txt`.

---

## 📦 Instalação do Projeto

1️⃣ Clonar o repositório

```bash
git clone https://github.com/seu-usuario/cypress-e2e-serverest.git
```

2️⃣ Acessar a pasta do projeto

```bash
cd cypress-e2e-serverest
```

3️⃣ Instalar as dependências

```bash
npm install
```

---

## ▶️ Executando os Testes

### 🔹 Modo Interativo (GUI)

```bash
npx cypress open
```

### 🔹 Modo Headless (CI / Terminal)

```bash
npx cypress run
```

---

## 🧪 Cenário Automatizado

### ✅ Login – Fluxo Positivo

**Dado** que o usuário acessa a página de login
**Quando** informa e-mail e senha válidos
**Então** o sistema deve autenticar e redirecionar para a página inicial

Credenciais utilizadas no ambiente de teste:

* **E-mail:** [teste@qa.com](mailto:teste@qa.com)
* **Senha:** 123456

---

## 🧱 Padrões e Boas Práticas Aplicadas

* Page Object Model (POM)
* Separação de responsabilidades
* Uso de `baseUrl` no Cypress
* Seletores estáveis (`data-testid`)
* Testes independentes
* Código limpo e legível

---

## 🚀 Próximas Evoluções

* 🔹 Implementar testes negativos de login
* 🔹 Adicionar BDD com Cucumber
* 🔹 Criar massa de dados com Fixtures
* 🔹 Gerar relatórios de execução
* 🔹 Configurar CI com GitHub Actions

---

## 👨‍💻 Autor

**Anselmo Nunes de Oliveira**
QA Engineer

📫 LinkedIn / GitHub: *(adicione seus links aqui)*

---

## 📄 Licença

Este projeto é de uso educacional e livre para estudos.
