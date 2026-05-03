FROM oven/bun:alpine AS builder
WORKDIR /build
COPY client/package.json client/bun.lock ./
RUN bun install

# =========================================
# Stage 2: Run the TanStack Start Server
# =========================================
FROM oven/bun:alpine AS deploy
WORKDIR /app
# Best practice: Run as non-root user
RUN adduser -D bunrunner
USER bunrunner

# TanStack Start outputs to the .output directory
COPY --from=builder --chown=bunrunner:bunrunner /build ./

ENV NODE_ENV=development
ENV PORT=3000
ENV HOST=0.0.0.0
EXPOSE 3000

# Start using the Nitro-generated entry point
CMD ["bun", "run", "dev"]
