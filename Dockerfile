ARG REGISTRY=dhi.io
FROM ${REGISTRY}/bun:1.3.14-alpine3.22-dev@sha256:d364f4eb6d20f8e906bdb9d12726995f8335878f46e0c1c69c910df9d92df5d8 AS builder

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

FROM ${REGISTRY}/bun:1.3.14-alpine3.22@sha256:b169efde3cf30151d66f3d7988cad69b4d08833cc4cfaeca7da6bda2bd0a89b3 AS runtime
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
