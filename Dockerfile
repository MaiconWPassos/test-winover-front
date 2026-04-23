# Build
FROM node:22-bookworm-slim AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY prisma ./prisma
COPY . .

ENV DATABASE_URL="file:./prisma/build.db"
RUN npx prisma generate
RUN npm run build

# Run (SSR + SQLite em volume)
FROM node:22-bookworm-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev \
  && npm install prisma@6.19.3 --no-save

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
# `npm ci` instala @prisma/client mas não gera o engine/cliente em node_modules/.prisma
RUN DATABASE_URL="file:./prisma/build.db" npx prisma generate

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
  && chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 4321
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
