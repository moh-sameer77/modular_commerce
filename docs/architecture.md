# Architecture Notes

## Principles

- modular monolith on the backend
- clean architecture boundaries per domain module
- reusable frontend sections and layout primitives
- configuration-driven branding, forms, and payment behavior
- multilingual and direction-aware UI from the foundation layer

## Monorepo layout

```text
/apps
  /api
  /web-admin
  /web-storefront
/packages
  /ui
  /config
  /i18n
  /shared-utils
  /types
  /eslint-config
  /tsconfig
```

## Current scope

This foundation commit focuses on:

- monorepo setup
- reusable shared packages
- elegant mobile-first storefront and admin shell
- locale-aware routing with `en` and `ar`
- backend module skeletons and payment abstraction foundation
- Dockerized local infrastructure for core services

## Next milestones

1. Auth and store configuration persistence
2. Category and product vertical slice
3. Guest cart and checkout with COD
4. MEPS adapter wiring and payment callback flow
5. Dynamic form management and runtime rendering
