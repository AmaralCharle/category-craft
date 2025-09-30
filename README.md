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

Aplicação  para demonstrar conceitos de Domain-Driven Design, eventos de domínio e boas práticas em React/JavaScript.

### Pré-requisitos

- Node.js e npm — recomendação: instalar com nvm.



Instale com nvm: https://github.com/nvm-sh/nvm#installing-and-updating

siga os passos:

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


