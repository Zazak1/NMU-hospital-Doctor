# NMU Hospital Doctor

医生端独立仓库，包含：

- `doctor-web`：基于 Next.js 的医生管理后台
- `packages/contracts`：共享类型与 OpenAPI 契约

## Local Development

```bash
pnpm install
pnpm dev
```

默认通过 `DOCTOR_WEB_API_BASE_URL` 访问 API，未设置时使用 `http://localhost:3001/api`。

## Docker

```bash
docker build -f doctor-web/Dockerfile .
```
