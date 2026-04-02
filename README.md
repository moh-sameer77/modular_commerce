# Modular Commerce

Stage 1 foundation for a reusable, multilingual, mobile-first commerce platform focused on Jordan as the first market.

## Stack

- `pnpm` + `Turborepo`
- `Next.js` for storefront and admin
- `NestJS` for the API
- `Prisma` + `PostgreSQL`
- `Redis` + `BullMQ`
- shared design system and config packages

## Apps

- `apps/web-storefront`: customer storefront
- `apps/web-admin`: admin portal
- `apps/api`: modular monolith backend

## Packages

- `packages/ui`: reusable UI components
- `packages/config`: store config, theme tokens, env schemas
- `packages/i18n`: English and Arabic copy
- `packages/shared-utils`: formatting and shared helpers
- `packages/types`: shared domain-leaning types

## Local development

1. Copy `.env.example` to `.env`.
2. Run `docker compose up -d`.
3. Run `pnpm install`.
4. Run `pnpm db:generate`.
5. Run `pnpm dev`.

Detailed architecture notes live in `docs/architecture.md`.
