FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@12.29.0 --activate
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json .npmrc ./
COPY packages/tsconfig/package.json packages/tsconfig/
COPY packages/types/package.json packages/types/
COPY apps/api/package.json apps/api/

RUN pnpm install --frozen-lockfile --filter @esgantall/api...

COPY packages/tsconfig packages/tsconfig
COPY packages/types packages/types
COPY apps/api apps/api

RUN pnpm --filter @esgantall/types build && pnpm --filter @esgantall/api build

ENV NODE_ENV=production
ENV PORT=4000
EXPOSE 4000
CMD ["node", "apps/api/dist/main.js"]
