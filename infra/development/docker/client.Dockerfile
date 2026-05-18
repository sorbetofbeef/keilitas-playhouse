# ==========================================
# Stage 1: Install
# ==========================================
# FROM oven/bun:alpine AS installer
# WORKDIR /install
#
# RUN mkdir -p ./src
#
# COPY client/vite.config.ts client/package.json client/bun.lock ./
# RUN bun install
#
# COPY client/drizzle/ ./drizzle
# COPY client/drizzle.config.ts ./
# COPY client/src/db ./src/db/
# RUN bunx --bun drizzle-kit migrate
#
# =========================================
# Stage 2: Build
# =========================================
FROM oven/bun:alpine AS builder
WORKDIR /build

COPY client/package.json client/bun.lock ./
RUN bun install --frozen-lockfile

COPY client ./
RUN bun run build
# =========================================
# Stage 3: Deployment
# =========================================
FROM oven/bun:alpine AS deploy
WORKDIR /app

RUN adduser -D bunrunner

USER bunrunner

# TanStack Start outputs to the .output directory
COPY --from=builder --chown=bunrunner:bunrunner /build/.output /app/.output
COPY --from=builder --chown=bunrunner:bunrunner /build/package.json /app/package.json
# COPY --from=installer --chown=bunrunner:bunrunner /install/drizzle/ /install/drizzle.config.ts ./

ENV NODE_ENV="production"
ENV PORT=3000
ENV HOST=0.0.0.0
ENV DEBUG="true"
ENV LOG_LEVEL="debug"
ENV VITE_API_URL="http://localhost:3000"

EXPOSE 3000

# Start using the Nitro-generated entry point
CMD ["bun", "./.output/server/index.mjs"]
