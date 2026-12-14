<div align="center">

<a href="../../README.md">
  <img src="../../docs/assets/architecture-cicd-pipeline.svg" alt="KENENISA OS GitHub Actions CI/CD Quality Gate Pipeline" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Workflow](https://img.shields.io/badge/Workflow-ci.yml-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](./ci.yml)
[![Docker Stack](https://img.shields.io/badge/Docker-Multi_Stage-2496ED?style=for-the-badge&logo=docker&logoColor=white)](../../docker/README.md)

</div>

# 🚀 CI / CD Automation Architecture (`.github/workflows`)

Multi-stage **GitHub Actions** pipeline enforcing zero-warning compilation, live PostgreSQL integration verification, and layer-cached Docker container builds.

---

## ⚙️ Pipeline Stages ([`ci.yml`](./ci.yml))

| Job | Runner &amp; Dependencies | Execution Gate | Purpose |
| :--- | :--- | :--- | :--- |
| **`lint`** | `ubuntu-latest` (`Node 20`) | Always runs | `npm ci` → `db:generate` → `npm run typecheck` → `eslint . --max-warnings 0` → `npm run build` |
| **`test-api`** | `postgres:16-alpine` service | `needs: lint` | `npx prisma migrate deploy` → runs `@kenenisa-os/api` Vitest + Supertest integration suite |
| **`build`** | Docker Buildx + GHA Cache | `needs: [lint, test-api]` on `main` push | Builds &amp; pushes multi-tagged `kenenisa-os-api` and `kenenisa-os-web` Docker images |

---

## 🔐 Secrets & Build Args

- **`DOCKERHUB_USERNAME` / `DOCKERHUB_TOKEN`**: Required only when pushing images to Docker Hub (`docker/build-push-action@v6` still builds cleanly when omitted).
- **`VITE_API_URL`**: Passed as a Docker `--build-arg` into [`apps/web/Dockerfile`](../../apps/web/Dockerfile) (defaults cleanly to `http://localhost:3000`).
