# Zebvix Exchange

A full-featured institutional-grade crypto exchange platform with spot trading, futures, P2P, earn, copy trading, admin panel, blockchain gateway, and a real-time matching engine.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/zebvix run dev` — run the frontend (port 19809)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/scripts run seed` — seed the database with demo data
- Required env: `DATABASE_URL` — Postgres connection string

## Demo Credentials

- **Admin**: admin@zebvix.com / Admin@123456
- **Demo user**: demo@zebvix.com / Demo@123456

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS + Wouter + TanStack Query
- API: Express 5 + WebSocket gateway (ws)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Auth: JWT + cookie-parser + speakeasy (2FA)
- Email: nodemailer

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — Drizzle DB schemas (users, markets, orders, wallets, settings, trading, finance, risk, blockchain, advanced-trading)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod validation schemas
- `artifacts/api-server/src/routes/` — all Express route handlers (80+ routes)
- `artifacts/api-server/src/engine/` — real-time matching engine, market engine, risk engine
- `artifacts/api-server/src/blockchain/` — blockchain gateway with BTC, ETH, SOL, generic adapters
- `artifacts/api-server/src/ws/` — WebSocket gateway for real-time data
- `artifacts/zebvix/src/pages/` — all frontend pages (landing, trading, admin, user dashboard)
- `scripts/src/seed.ts` — database seed script

## Architecture decisions

- Contract-first OpenAPI: spec gates codegen which gates frontend types
- Real matching engine with order book, risk engine, GTD expiry scheduler
- Blockchain gateway pattern with per-chain adapters (Bitcoin, EVM, Solana, generic)
- WebSocket gateway attached to HTTP server for real-time market data + order updates
- JWT auth with refresh tokens, stored in HTTP-only cookies

## Product

- **Landing page**: ticker bar, hero, markets overview
- **Spot trading**: order book, chart, market/limit/stop orders
- **Futures**: leverage trading interface
- **Earn**: staking, flexible savings
- **P2P**: peer-to-peer trading
- **Copy trading**: follow top traders
- **Wallet**: deposit, withdraw, transaction history
- **KYC**: identity verification flow
- **Admin panel**: users, orders, markets, blockchain, compliance, finance, monitoring

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change before touching frontend
- Run `pnpm --filter @workspace/db run push` after any schema change before running the server
- Seed creates coins, trading pairs, tickers, exchange settings, admin user, and demo user
- The matching engine auto-starts on server boot — it loads open orders from DB

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
