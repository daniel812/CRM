# CRM Real Estate Monorepo

Proyecto full-stack con:
- **Backend**: Node.js + Express + TypeScript + PostgreSQL + Jest
- **Frontend**: Next.js + React + TypeScript + Tailwind + next-i18next
- **DevOps**: Docker Compose para `db`, `backend`, `frontend`

## Estructura

- `backend/`: API REST y capa de datos.
- `frontend/`: sitio web SSR/SSG.
- `infra/`: scripts e infraestructura adicional.

## Inicio rápido

```bash
docker compose up --build
```

Servicios:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000/api`
- PostgreSQL: `localhost:5432`
