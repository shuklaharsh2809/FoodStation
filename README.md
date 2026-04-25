# Food Delivery Platform

TypeScript monorepo for a food delivery system with customer mobile, delivery partner mobile, restaurant web, admin web, and a NestJS API.

## Apps

- `apps/api` - NestJS REST API at `/api/v1`
- `apps/customer` - Expo React Native customer app
- `apps/delivery` - Expo React Native delivery partner app
- `apps/restaurant-web` - Next.js restaurant dashboard
- `apps/admin-web` - Next.js admin dashboard

## Packages

- `packages/db` - Prisma schema and generated client
- `packages/config` - shared TypeScript and env configuration
- `packages/types` - shared domain and API types
- `packages/ui` - shared React UI primitives

## Local Development

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm db:generate
pnpm db:migrate
pnpm dev
```

Useful commands:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Future Apps

- Marketing website
- Support console
- Operations dashboard
- Analytics dashboard
- Kitchen display app
