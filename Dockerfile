FROM ghcr.io/pnpm/pnpm:12 AS development-deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile



FROM ghcr.io/pnpm/pnpm:12 AS production-deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod



FROM development-deps AS builder
ENV NODE_ENV=production

WORKDIR /app
COPY . .
RUN pnpm build



FROM node:24

ARG UID=1001
ARG GID=1001
ARG USERNAME=spellary


LABEL org.opencontainers.image.source="https://github.com/sfseeger/spellary"
LABEL org.opencontainers.image.description="A open-source virtual tabletop with DnD support"
LABEL org.opencontainers.image.license="GPL-3.0-or-later"
LABEL org.opencontainers.image.authors="@SFSeeger, @berrakkilic"



ENV NODE_ENV=production

RUN groupadd -g $GID $USERNAME && \
    useradd -m -u $UID -g $GID $USERNAME

WORKDIR /app
COPY --from=builder --chown=$UID:$GID /app/build ./build
COPY --from=production-deps --chown=$UID:$GID /app/node_modules ./node_modules
COPY --from=builder --chown=$UID:$GID /app/package.json ./package.json
COPY --from=builder --chown=$UID:$GID /app/drizzle ./drizzle


USER $USERNAME

EXPOSE 3000
ENV PORT=3000
ENV HOST=0.0.0.0

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/api/health/running || exit 1

CMD ["node", "/app/build/index.js"]