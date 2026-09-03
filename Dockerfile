ARG REGISTRY=dhi.io
FROM ${REGISTRY}/bun:1.3.14-alpine3.22-dev@sha256:2972261144b252dd9c41f7e6bceb3dd08371c5c37ad9180c341077724f08bceb AS builder

WORKDIR /app

COPY package.json bun.lock ./

FROM builder AS prod-deps
RUN --mount=type=cache,id=bun,target=/root/.bun/install/cache \
    bun install --production --frozen-lockfile

FROM builder AS build-deps
RUN --mount=type=cache,id=bun,target=/root/.bun/install/cache \
    bun install --frozen-lockfile

FROM build-deps AS build
COPY . .
RUN bun run build

FROM ${REGISTRY}/bun:1.3.14-alpine3.22@sha256:1ee89037ca11fff0e3eb4537b8000aec467fe07004b4c1b9e1b1e21ff03ac834 AS runtime
WORKDIR /app
COPY --from=prod-deps /app/node_modules /app/node_modules
COPY --from=build /app/dist /app/dist

ARG APP_VERSION=latest

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

LABEL version=$APP_VERSION
LABEL description="Astro based personal website"

EXPOSE $PORT
CMD ["bun", "run", "./dist/server/entry.mjs"]
