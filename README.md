# MicrosaaS Orçamentos (MVP)

Monorepo com:
- Backend: Java 21 + Spring Boot 3 (REST)
- Frontend: Angular 17 (standalone) + Tailwind
- DB: PostgreSQL 15

## Rodar localmente

1) Subir Postgres

```bash
docker compose up -d
```

2) Backend

```bash
cd backend
export $(cat ../.env.example | grep -v '^#' | xargs)
mvn spring-boot:run
```

Swagger UI: `http://localhost:8080/swagger-ui.html`

3) Frontend

```bash
cd frontend
npm install
npm start
```

Obs: por enquanto o frontend usa `http://localhost:8080` como base da API (constante em `AuthService`). Para produção (subdomínios diferentes), ajuste essa URL.

## Auth e Segurança

- Cookies:
  - `access_token` (JWT curto, HttpOnly)
  - `refresh_token` (opaco, HttpOnly, rotacionado)
  - `XSRF-TOKEN` (não HttpOnly) + header `X-XSRF-TOKEN`
- CORS com credentials (Opção B: `app.*` e `api.*`): configure `ALLOWED_ORIGINS`.
- Multi-tenant: Hibernate Filter por `user_id` (habilitado automaticamente em services).

## Variáveis de ambiente

Use `.env.example` como referência.
