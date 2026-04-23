#!/bin/sh
set -e
export DATABASE_URL="${DATABASE_URL:-file:/app/data/database.db}"
case "$DATABASE_URL" in
  file:*)
    _path="${DATABASE_URL#file:}"
    mkdir -p "$(dirname "$_path")"
    ;;
esac
npx prisma migrate deploy

# Dados demo (utilizador test@winover.com.br) — idempotente (upsert empresa + catálogo).
echo "[docker-entrypoint] A executar seed..."
node prisma/seed.mjs

exec node ./dist/server/entry.mjs
