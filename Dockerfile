# Next.js 14 production image for the px.kg marketplace frontend.
# Multi-stage: install deps → build (bakes NEXT_PUBLIC_* from .env.production) → runtime.
# ─── deps ────────────────────────────────────────────────────
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package*.json ./
# Full install (incl. devDeps: sharp is needed by the prebuild icon generator).
RUN npm ci

# ─── build ───────────────────────────────────────────────────
FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# `next build` loads .env.production automatically → NEXT_PUBLIC_* baked in.
RUN npm run build

# ─── runtime ─────────────────────────────────────────────────
FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/next.config.mjs ./next.config.mjs
EXPOSE 3000
# next start binds 0.0.0.0:3000 by default
CMD ["npm", "start"]
