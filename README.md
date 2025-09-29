# Projeto DDD Educacional

## Como rodar (clonar e executar)

Pré-requisitos:
- Node 20 (use `nvm use` para ativar a versão indicada em `.nvmrc`)

Passos:
```bash
git clone <URL_DO_REPO>
cd <PASTA_DO_PROJETO>
nvm use || echo "(Se não usa nvm, garanta Node 20)"
npm ci

# Demo de domínio (Node, sem front):
npm run demo

# App web (opcional):
npm run dev
```

## Domain demo

Roda um pequeno script Node que exercita serialização de `Category` e eventos de domínio:

```bash
npm run demo
```

## Project info

Aplicação educacional para demonstrar conceitos de Domain-Driven Design, eventos de domínio e boas práticas em React/JavaScript.

## How can I edit this code?

There are several ways of editing your application.

### Pré-requisitos

- Node.js e npm — recomendação: instalar com nvm.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will be reflected in your repository.

Instale com nvm: https://github.com/nvm-sh/nvm#installing-and-updating

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Editar arquivos diretamente no GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Usar GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Como executar em produção

Você pode fazer o build e servir os arquivos estáticos com qualquer servidor de sua preferência.

## Domínio personalizado

Configure o domínio diretamente no provedor e aponte para sua hospedagem/CDN.
