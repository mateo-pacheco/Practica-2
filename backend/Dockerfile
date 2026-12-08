FROM oven/bun:1.4.3

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY prisma.config.ts ./
COPY prisma ./prisma
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build bun run db:generate

COPY src ./src

EXPOSE 3100

CMD ["sh", "-c", "bunx --bun prisma migrate deploy && exec bun src/server.js"]
