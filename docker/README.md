<div align="center">

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../README.md)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](./docker-compose.yml)
[![PostgreSQL 16](https://img.shields.io/badge/PostgreSQL-16_Alpine-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://hub.docker.com/_/postgres)
[![Nginx](https://img.shields.io/badge/Nginx-SPA_Edge-009639?style=for-the-badge&logo=nginx&logoColor=white)](../apps/web/nginx.conf)

</div>

# 🐳 Containerization & Docker Stack — KENENISA OS

Multi-container Docker orchestration for local PostgreSQL development and full-stack production deployments across [`apps/api/Dockerfile`](../apps/api/Dockerfile) and [`apps/web/Dockerfile`](../apps/web/Dockerfile).

---

## 🏗️ Container Topology (`docker-compose.yml`)

| Service | Container Name | Base Image | Port | Healthcheck / Startup |
| :--- | :--- | :--- | :---: | :--- |
| **`postgres`** | `kenenisa_os_postgres` | `postgres:16-alpine` | `5432` | `pg_isready` (`5s` interval) + persistent `postgres_data` volume |
| **`api`** | `kenenisa_os_api` | `node:20-alpine` (2-stage) | `3000` | Runs `prisma migrate deploy && node dist/server.js` |
| **`web`** | `kenenisa_os_web` | `nginx:alpine` (2-stage) | `80` | Serves static Vite bundle + gzip + SPA fallback + `/health` |

---

## ⚡ Usage Modes

### 1. Local PostgreSQL Only *(Recommended with `npm run dev`)*
```bash
docker compose -f docker/docker-compose.yml up postgres -d
```

### 2. Full Production Stack Build & Boot
```bash
# Optional: inject custom API URL at Vite build time
VITE_API_URL=https://api.yourdomain.com docker compose -f docker/docker-compose.yml up --build -d
```

### 3. Container Lifecycle & Logs
```bash
docker compose -f docker/docker-compose.yml ps
docker compose -f docker/docker-compose.yml logs -f api web
docker compose -f docker/docker-compose.yml down
```

<details>
<summary><strong>🔍 Dockerfile Build & Runtime Highlights</strong></summary>

- **Native Argon2 Support (`apps/api/Dockerfile`)**: Stage 1 installs `python3`, `make`, and `g++` for `argon2` (`node-gyp`) compilation, generates Prisma Client, and compiles TypeScript; Stage 2 strips build deps with `--omit=dev` cleanly.
- **Nginx Edge Caching (`apps/web/nginx.conf`)**: Enables gzip compression, sets 1-year `Cache-Control: public, immutable` headers on hashed assets, and routes unknown SPA paths cleanly to `/index.html`.
- **CI Integration**: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) automatically builds multi-stage images for both `api` and `web` on pushes to `main`.

</details>
