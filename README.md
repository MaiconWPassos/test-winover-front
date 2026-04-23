# winover-front

Monólito **Astro 6** (SSR com **Node**) + ilhas **React 19**: vitrine pública, autenticação de fornecedor, painel de estoque, carrinho e APIs REST internas. Banco **SQLite** via **Prisma 6** (o `Dockerfile` fixa `prisma@6.19.3` no runtime de migrações).

---

## Stack

| Camada | Tecnologia |
|--------|------------|
| Framework | [Astro 6](https://astro.build/) (`output: 'server'`) |
| UI dinâmica | [React 19](https://react.dev/) (`@astrojs/react`, `client:load` nas ilhas) |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com/) + `@tailwindcss/vite` |
| Componentes | [shadcn/ui](https://ui.shadcn.com/) + [Radix](https://www.radix-ui.com/) + `class-variance-authority` |
| Validação | [Zod 4](https://zod.dev/) |
| Formulários | `react-hook-form` + `@hookform/resolvers` |
| Estado (auth) | [Zustand](https://zustand-demo.pmnd.rs/) |
| Estado (carrinho) | Zustand + `persist` → `localStorage` |
| Dados remotos (vitrine) | [TanStack Query](https://tanstack.com/query) |
| HTTP (dashboard) | `fetch` nos repositórios; `axios` opcional em `src/lib/http/axiosClient.ts` |
| ORM / DB | [Prisma 6](https://www.prisma.io/) + SQLite |
| Auth | Cookie **HttpOnly** `winover_session` (HMAC + payload JSON), `bcryptjs` nas senhas |
| Testes | [Vitest 3](https://vitest.dev/) + Testing Library + jsdom |
| Deploy local | Docker Compose + imagem Node 22 |

**Node:** `>=22.12.0` (`package.json` → `engines`).

---

## Arquitetura (visão geral)

```mermaid
flowchart TB
  subgraph browser [Browser]
    P1["Páginas Astro + React"]
  end
  subgraph astro [Servidor Astro SSR]
    MW["middleware.ts\n(sessão em locals)"]
    PG["Páginas .astro"]
    API["Rotas /api/*"]
  end
  subgraph server [Somente servidor]
    PR["src/server/prisma.ts"]
    REPO["Repositórios / services\n(company, products, catalog)"]
  end
  DB[(SQLite)]
  P1 --> MW --> PG
  P1 --> API
  MW --> PG
  API --> REPO --> PR --> DB
  PG --> REPO
```

- **`src/pages`** — rotas HTTP (`.astro` + `api/**/*.ts`). O adapter `@astrojs/node` emite o servidor em `dist/server/entry.mjs`.
- **`src/features/*`** — domínio e UI por contexto (**auth**, **dashboard**, **storefront**, **cart**). **Sem** Prisma aqui: o cliente fala com **`/api/*`** ou com formulários que redirecionam (ex.: login).
- **`src/server/*`** — Prisma, queries e “commands” usados **apenas** pelas rotas de API e por imports em páginas `.astro` no servidor (ex.: `dashboard.astro` → `company.repository`).
- **`src/components`** — UI compartilhada (auth, layout, `ui/` shadcn).
- **`src/middleware.ts`** — lê o cookie, preenche `Astro.locals.session`; protege `/dashboard` e redireciona quem já tem sessão fora de `/auth`.

---

## Rotas principais

| Caminho | Descrição |
|---------|-----------|
| `/` | Vitrine (React Query + filtros + carrinho) |
| `/auth` | Login (POST urlencoded → `/api/auth/login` → 302 `/dashboard`) e cadastro |
| `/dashboard` | Painel fornecedor (SSR exige sessão + empresa no DB) |
| `/cart` | Carrinho (preços atualizados ao abrir via `GET /api/public/products?ids=…`) |
| `POST /api/auth/login` | JSON (API) ou `application/x-www-form-urlencoded` (browser) |
| `GET /api/auth/logout` | Limpa cookie + 302 `/auth` |
| `POST /api/auth/register` | Cadastro + cookie de sessão |
| `GET/POST /api/products` | Lista / cria produtos (autenticado) |
| `PATCH /api/products/:id` | Atualiza produto (autenticado) |
| `GET /api/public/products` | Catálogo público (query: `q`, `minPrice`, `maxPrice`, `ids`) |

---

## Estrutura de pastas (resumo)

```
src/
  pages/           # Rotas Astro + API (file-based routing)
  middleware.ts    # Sessão e redirects /dashboard ↔ /auth
  features/
    auth/          # Schemas, store, companyAuth (fetch)
    dashboard/     # Estoque: hooks, componentes, productRepository (fetch)
    storefront/    # Vitrine: Query, componentes, repositório catálogo
    cart/          # Regras puras, Zustand, página Carrinho
  server/          # prisma.ts, company, products, storefront (DB)
  components/      # Auth UI, layout, ui (shadcn)
  lib/             # utils, axiosClient
prisma/
  schema.prisma
  migrations/
  seed.mjs
tests/
  global-setup.ts  # prisma db push em vitest.db
  integration/     # Prisma + serviços server
vitest.config.ts   # maxWorkers: 1 (SQLite partilhado)
```

---

## Variáveis de ambiente

| Variável | Uso |
|----------|-----|
| `DATABASE_URL` | SQLite (`file:./prisma/dev.db` em dev típico; Docker: `file:/app/data/database.db`) |
| `AUTH_SECRET` | Mínimo **32** caracteres em produção; assinatura do cookie de sessão |

Em **dev**, se `AUTH_SECRET` faltar, o código de token usa um fallback só para desenvolvimento (ver `src/server/session/sessionToken.ts`).

---

## Como rodar

### Docker (recomendado para ambiente completo)

```bash
docker compose up --build
```

- URL: **http://localhost:4321**
- SQLite persistente no volume `sqlite_data` → `DATABASE_URL=file:/app/data/database.db`
- Entrypoint: `prisma migrate deploy`, `prisma db seed`, arranque do servidor Node.

### Desenvolvimento local (sem Docker)

```bash
yarn install
# Defina DATABASE_URL no .env (ex.: file:./prisma/dev.db)
yarn db:migrate   # ou db:deploy
yarn db:seed
yarn dev
```

Scripts úteis: `yarn db:generate`, `yarn db:migrate`, `yarn db:deploy`, `yarn db:seed`, `yarn build`, `yarn test` / `yarn test:run`.

---

## Conta de demonstração (seed)

- **E-mail:** test@winover.com.br 
- **Senha:** admin123  
- **Empresa:** Empresa Winover (CNPJ fictício no `prisma/seed.mjs`)

---

## Testes

- **Vitest** com `jsdom` por defeito; ficheiros em `tests/integration/**`, `src/server/**/*.test.ts`, etc. usam ambiente **node**.
- **`maxWorkers: 1`** — evita corrida no mesmo `prisma/vitest.db` entre ficheiros de integração.
- **`tests/global-setup.ts`** — apaga/recria o SQLite de teste e corre `prisma db push`.

---

## Problemas comuns

### Porta 4321 em uso

Altere o mapeamento em `docker-compose.yml` ou libere a porta.

### Docker no Windows

Confirme que o Docker Desktop (ou o daemon) está a correr antes de `docker compose up`.

### `prisma generate` com `EPERM` / rename no Windows

Antivirus ou outro processo a segurar `query_engine-windows.dll.node`. Feche editores que usem a pasta, exclua `node_modules/.prisma` se necessário e volte a correr `yarn db:generate`, ou execute o terminal como administrador só se for inevitável.

### Login redireciona e volta a `/auth`

O fluxo de login usa **POST urlencoded** + **302** para gravar o cookie antes do GET ao dashboard. Se ainda falhar: confirme **mesma origem** (ex.: não misturar `localhost` com `127.0.0.1`), `AUTH_SECRET` consistente e cookies permitidos no browser.

### Sessão / cookie

- Cookie **HttpOnly**, `SameSite=Lax`, `Path=/`; em produção o servidor acrescenta `Secure`.
- Logout: link **`GET /api/auth/logout`** (navegação completa) para limpar cookie e ir a `/auth`.

### Prisma 6 vs avisos da extensão / CLI Prisma 7

Este repositório está em **Prisma 6** (`package.json` e `Dockerfile`). A mensagem *“datasource property `url` is no longer supported in schema files”* aplica-se ao **Prisma 7**. Se a extensão do VS Code usar Prisma 7 contra um schema 6, pode haver falsos positivos até alinhar versões ou migrar o projeto.

### Astro + Prisma no bundle SSR

`astro.config.mjs` marca `@prisma/client` como **`ssr.external`** para evitar erros de empacotamento no Vite.

### Vitest lento

`maxWorkers: 1` serializa ficheiros de teste por segurança do SQLite partilhado; é troca intencional por estabilidade.

---

## Build de produção

```bash
yarn build
yarn start   # node ./dist/server/entry.mjs
```

Imagem Docker: multi-stage em `Dockerfile`; runtime instala `prisma@6.19.3` só para comandos de migração no entrypoint.

---

## Documentação externa

- [Astro](https://docs.astro.build/)
- [Prisma](https://www.prisma.io/docs)
- [Vitest](https://vitest.dev/config/)
