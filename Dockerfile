# Stage 1: build
FROM node:20-slim AS base
ENV COREPACK_ENABLE_NETWORK_SIGN_CHECKS=0
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate
WORKDIR /app

FROM base AS build
COPY . .
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile --ignore-scripts

# Подсовываем фейковый URL, чтобы конфиг Prisma успешно прочитался при генерации
ENV DATABASE_URL="postgresql://dummy:dummy@dummy:5432/dummy"

RUN npx prisma generate

ARG NEXT_PUBLIC_DOMAIN_NAME

ENV NEXT_PUBLIC_DOMAIN_NAME=$NEXT_PUBLIC_DOMAIN_NAME

RUN pnpm run build

# Stage 2: Node production server
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"
ENV PORT=8080
# ВАЖНО: Подсказываем Node.js, где искать глобальные пакеты (чтобы работал импорт в конфиге)
ENV NODE_PATH=/usr/local/lib/node_modules

RUN apt-get update -y && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static

COPY --from=build /app/prisma ./prisma
COPY --from=build /app/prisma.config.ts ./

# ВАЖНО: Ставим Prisma глобально (-g), чтобы не ломать урезанный node_modules от Next.js
RUN npm install -g prisma@7.5.0

EXPOSE 8080

CMD ["node", "server.js"]
