# MicrosaaS Orçamentos (MVP)

Monorepo com:

- Backend: Java 21 + Spring Boot 3 (REST)
- Frontend: Angular 17 (standalone) + Tailwind
- DB: PostgreSQL 15

## Rodar localmente

1. Subir Postgres

```bash
docker compose up -d
```

2. Backend

```bash
cd backend
set -a && source ../.env && set +a
mvn spring-boot:run
```

Swagger UI: `http://localhost:8080/swagger-ui.html`

3. Frontend

```bash
cd frontend
npm install
npm start
```

Obs: por enquanto o frontend usa `http://localhost:8080` como base da API (constante em `AuthService`). Para produção (subdomínios diferentes), ajuste essa URL.

## Jornada (telas 1-17)

Para usar as imagens numeradas como referência na UI, coloque os arquivos em:

- `frontend/src/assets/jornada/01.png` ... `frontend/src/assets/jornada/17.png`

E abra `http://localhost:4200/jornada/1` (precisa estar logado).

## Auth e Segurança

- Cookies:
  - `access_token` (JWT curto, HttpOnly)
  - `refresh_token` (opaco, HttpOnly, rotacionado)
  - `XSRF-TOKEN` (não HttpOnly) + header `X-XSRF-TOKEN`
- CORS com credentials (Opção B: `app.*` e `api.*`): configure `ALLOWED_ORIGINS`.
- Multi-tenant: Hibernate Filter por `user_id` (habilitado automaticamente em services).

## Variáveis de ambiente

Use `.env.example` como referência.
