FROM node:22-alpine AS builder

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-workspace.yaml ./
COPY doctor-web/package.json doctor-web/package.json
COPY packages/contracts/package.json packages/contracts/package.json

RUN pnpm install

COPY . .

RUN pnpm --filter @hospital/contracts build && pnpm --filter doctor-web build

FROM node:22-alpine AS runner

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

WORKDIR /app

COPY --from=builder /app/doctor-web/.next/standalone ./
COPY --from=builder /app/doctor-web/.next/static ./doctor-web/.next/static
COPY --from=builder /app/doctor-web/public ./doctor-web/public

EXPOSE 3000

CMD ["node", "doctor-web/server.js"]
