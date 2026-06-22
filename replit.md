# Zebvix Exchange

A full institutional-grade cryptocurrency exchange platform built with a contract-first, monorepo architecture. Covers spot trading, futures, margin, P2P, OTC, earn, staking, copy trading, AI trading, launchpad, VIP, institutional services, a real-time matching engine, a blockchain gateway, and a complete mobile backend.

---

## Quick Start

```bash
# Start both services (via Replit workflows)
#   API Server   → pnpm --filter @workspace/api-server run dev   (port 8080)
#   Frontend     → pnpm --filter @workspace/zebvix run dev       (port 19809)

# After any schema change
pnpm --filter @workspace/db run push

# After any OpenAPI spec change
pnpm --filter @workspace/api-spec run codegen

# Full typecheck
pnpm run typecheck

# Seed database (coins, pairs, tickers, exchange settings, admin + demo users)
pnpm --filter @workspace/scripts run seed
```

## Demo Credentials

| Role  | Email                | Password     |
|-------|----------------------|--------------|
| Admin | admin@zebvix.com     | Admin@123456 |
| User  | demo@zebvix.com      | Demo@123456  |

---

## Stack

| Layer        | Technology                                               |
|--------------|----------------------------------------------------------|
| Frontend     | React 19, Vite, Tailwind CSS, Wouter, TanStack Query     |
| API          | Express 5, WebSocket gateway (ws), esbuild (CJS bundle)  |
| Database     | PostgreSQL, Drizzle ORM                                  |
| Validation   | Zod (zod/v4), drizzle-zod                               |
| Auth         | JWT + refresh tokens, HTTP-only cookies, speakeasy (2FA) |
| Email        | nodemailer                                               |
| Codegen      | Orval (OpenAPI → React Query hooks + Zod schemas)        |
| Runtime      | Node.js 24, TypeScript 5.9, pnpm workspaces              |

---

## Monorepo Structure

```
artifacts-monorepo/
├── artifacts/
│   ├── api-server/          @workspace/api-server    Express API + WS gateway
│   └── zebvix/              @workspace/zebvix         React + Vite frontend
├── lib/
│   ├── db/                  @workspace/db             Drizzle schemas + migrations
│   ├── api-spec/            @workspace/api-spec       OpenAPI YAML + Orval codegen
│   ├── api-client-react/    @workspace/api-client-react  Generated React Query hooks
│   └── api-zod/             @workspace/api-zod        Generated Zod schemas
├── scripts/                 @workspace/scripts        Seed + utility scripts
├── pnpm-workspace.yaml      Catalog pins, workspace discovery
├── tsconfig.base.json       Shared strict TS defaults
└── tsconfig.json            Root TS solution (lib composites only)
```

---

## API Server — Route Map

All routes are prefixed `/api`. The API server binds to `PORT` env var (default 8080).

### Core

| Prefix              | File                      | Description                                           |
|---------------------|---------------------------|-------------------------------------------------------|
| `GET /healthz`      | `health.ts`               | Health check                                         |
| `/v1/auth`          | `auth.ts`                 | Login, register, 2FA, forgot/reset password, email verify, refresh token |
| `/v1/user`          | `user.ts`                 | Profile, avatar, security settings, sessions, sub-accounts, API keys |
| `/v1/market`        | `market.ts`               | Tickers, trading pairs, coins, candles, order book, public trades |
| `/v1/order`         | `order.ts`                | Place order (limit/market/stop), cancel, list open/history |
| `/v1/orderbook`     | `orderbook.ts`            | Live order book snapshots + deltas                   |
| `/v1/trade`         | `trade.ts`                | User trade history                                   |
| `/v1/wallet`        | `wallet.ts`               | Spot/funding balances, deposit address, withdraw, internal transfer, ledger |
| `/v1/kyc`           | `kyc.ts`                  | KYC submission, status, document upload              |
| `/v1/ws`            | `ws.ts`                   | WebSocket upgrade endpoint                            |

### Blockchain Gateway

| Prefix                  | File                          | Description                                      |
|-------------------------|-------------------------------|--------------------------------------------------|
| `/v1/networks`          | `networks.ts`                 | Supported blockchain networks                   |
| `/v1/coins`             | `coins-blockchain.ts`         | Coin info, networks per coin                    |
| `/v1/deposit`           | `deposit-blockchain.ts`       | Generate deposit address, track deposits        |
| `/v1/withdraw`          | `withdraw-blockchain.ts`      | Submit, confirm, status for withdrawals         |
| `/v1/address`           | `address-book.ts`             | User saved withdrawal addresses                 |
| `/v1/listing`           | `listing.ts`                  | Coin listing request submission                 |

### Advanced Trading

| Prefix              | File               | Description                                       |
|---------------------|--------------------|---------------------------------------------------|
| `/v1/futures`       | `futures.ts`       | Perpetual futures — positions, funding, leverage  |
| `/v1/margin`        | `margin.ts`        | Margin accounts, borrow, repay                   |
| `/v1/earn`          | `earn.ts`          | Flexible earn products, subscribe/redeem         |
| `/v1/staking`       | `staking.ts`       | Staking products, stake/unstake                  |
| `/v1/copy`          | `copy-trading.ts`  | Follow/unfollow master traders, copy stats       |
| `/v1/ai`            | `ai-trading.ts`    | AI strategy subscriptions                        |
| `/v1/launchpad`     | `launchpad.ts`     | Project listings, commit, claim allocation       |
| `/v1/p2p`           | `p2p.ts`           | P2P ads, create/accept/cancel orders             |
| `/v1/otc`           | `otc.ts`           | OTC desk quotes and order management             |
| `/v1/vip`           | `vip.ts`           | VIP levels, user rank, benefits, leaderboard     |
| `/v1/institution`   | `institution.ts`   | Institutional accounts, sub-accounts, API access |
| `/v1/alerts`        | `alerts.ts`        | Price alert creation, list, delete               |
| `/v1/portfolio`     | `portfolio.ts`     | Portfolio analytics and statistics               |
| `/v1/leaderboard`   | `leaderboard.ts`   | Trader leaderboard by PnL/volume                 |
| `/v1/insights`      | `insights.ts`      | Market insights and analytics                    |

### Admin Panel

| Prefix                        | File                          | Description                                  |
|-------------------------------|-------------------------------|----------------------------------------------|
| `/v1/admin`                   | `admin.ts`                    | Users, orders, dashboard stats               |
| `/v1/admin/market`            | `admin-market.ts`             | Manage trading pairs, coins, tickers         |
| `/v1/admin/wallets`           | `admin-wallets.ts`            | Wallet balances, manual adjustments          |
| `/v1/admin/cms`               | `admin-cms.ts`                | CMS content blocks                           |
| `/v1/admin/monitoring`        | `admin-monitoring.ts`         | System metrics, alerts                       |
| `/v1/admin/engine`            | `admin-engine.ts`             | Matching engine start/stop/config            |
| `/v1/admin/feature-flags`     | `admin-feature-flags.ts`      | Feature toggles                              |
| `/v1/admin/settings-history`  | `admin-settings-history.ts`   | Audit log for settings changes               |
| `/v1/admin/finance`           | `admin-finance.ts`            | Exchange P&L, fee revenue                    |
| `/v1/admin/treasury`          | `admin-treasury.ts`           | Hot/cold wallet treasury management         |
| `/v1/admin/deposits`          | `admin-deposits.ts`           | Deposit request review                       |
| `/v1/admin/withdrawals`       | `admin-withdrawals.ts`        | Withdrawal approval queue                    |
| `/v1/admin/vip`               | `admin-vip.ts`                | VIP level config, user upgrades              |
| `/v1/admin/notifications`     | `admin-notifications.ts`      | Push notification dispatch                   |
| `/v1/admin/risk`              | `admin-risk.ts`               | Risk rules, position limits                  |
| `/v1/admin/surveillance`      | `admin-surveillance.ts`       | Market surveillance, wash-trade detection    |
| `/v1/admin/compliance`        | `admin-compliance.ts`         | KYC/AML case management                      |
| `/v1/admin/health`            | `admin-health.ts`             | Node health, chain health                    |
| `/v1/admin/system`            | `admin-system.ts`             | Exchange settings, SMTP, schedules           |
| `/v1/admin/advanced`          | `admin-advanced.ts`           | Earn/staking/launchpad/P2P/OTC/copy admin    |
| `/v1/admin/blockchain`        | `admin-blockchain.ts`         | Blockchain network config                    |
| `/v1/admin/node`              | `admin-nodes.ts`              | RPC node management                          |
| `/v1/admin/coin`              | `admin-coins-blockchain.ts`   | Coin network config, gas, listings           |

### Mobile API

| Prefix                     | File                        | Description                                    |
|----------------------------|-----------------------------|------------------------------------------------|
| `/v1/mobile/auth`          | `mobile.ts`                 | JWT login, token refresh, QR login flow        |
| `/v1/mobile/user`          | `mobile.ts`                 | Mobile user profile get/update                 |
| `/v1/mobile/dashboard`     | `mobile.ts`                 | Aggregated home screen data                    |
| `/v1/mobile/market`        | `mobile.ts`                 | Tickers, trending, gainers, losers, favorites  |
| `/v1/mobile/wallet`        | `mobile.ts`                 | Balances, transactions, deposit QR             |
| `/v1/mobile/referral`      | `mobile.ts`                 | Referral code + deep-link QR                   |
| `/v1/mobile/settings`      | `mobile.ts`                 | Theme, language, biometrics, notification prefs|
| `/v1/mobile/device`        | `mobile-device.ts`          | Register, heartbeat, trust, logout, push token |
| `/v1/mobile/version`       | `mobile-version.ts`         | Version check (ok/optional/force/maintenance)  |
| `/v1/mobile/notification`  | `mobile-notification.ts`    | Push history, register push token, broadcast   |
| `/v1/admin/mobile`         | `admin-mobile.ts`           | Mobile dashboard, device list, push logs, analytics |

---

## Database Schema — 95 Tables

### `lib/db/src/schema/users.ts`
`usersTable` · `refreshTokensTable` · `sessionsTable` · `loginHistoryTable` · `passwordHistoryTable` · `passwordResetTokensTable` · `emailVerificationTokensTable` · `emailOtpTable` · `mobileOtpTable` · `apiKeysTable` · `securityEventsTable` · `auditLogsTable` · `notificationsTable` · `notificationSettingsTable` · `subAccountsTable` · `devicesTable`

### `lib/db/src/schema/markets.ts`
`coinsTable` · `tradingPairsTable` · `tickersTable` · `publicTradesTable` · `candlesTable`

### `lib/db/src/schema/orders.ts`
`ordersTable` · `tradesTable`

### `lib/db/src/schema/wallets.ts`
`walletsTable` · `ledgerTable` · `walletTransactionsTable` · `depositRequestsTable` · `withdrawalRequestsTable` · `internalTransfersTable` · `walletAddressesTable` · `addressBookTable`

### `lib/db/src/schema/settings.ts`
`exchangeSettingsTable` · `exchangeStatisticsTable` · `featureFlagsTable` · `settingsHistoryTable` · `marketSettingsTable` · `smtpSettingsTable` · `tradingSchedulesTable` · `backupHistoryTable`

### `lib/db/src/schema/trading.ts`
`orderEventsTable` · `tradeExecutionsTable` · `marketStatisticsTable` · `feeTiersTable` · `userFeeConfigTable` · `matchingLogsTable` · `riskLogsTable` · `orderBookSnapshotsTable` · `orderBookDeltasTable`

### `lib/db/src/schema/finance.ts`
`exchangeFinanceTable` · `treasuryWalletsTable` · `treasuryTransactionsTable` · `performanceMetricsTable` · `portfolioStatisticsTable` · `userFeeOverridesTable`

### `lib/db/src/schema/risk.ts`
`systemAlertsTable` · `systemHealthTable`

### `lib/db/src/schema/blockchain.ts`
`blockchainNetworksTable` · `blockchainNodesTable` · `blockchainLogsTable` · `blockchainTreasuryWalletsTable` · `coinNetworksTable` · `coinDetailsTable` · `blockConfirmationsTable` · `rpcLogsTable` · `gasSettingsTable` · `listingRequestsTable`

### `lib/db/src/schema/advanced-trading.ts`
`futuresPositionsTable` · `fundingRatesTable` · `marginAccountsTable` · `borrowHistoryTable` · `repaymentHistoryTable` · `earnProductsTable` · `earnSubscriptionsTable` · `stakingProductsTable` · `stakingPositionsTable` · `p2pAdsTable` · `p2pOrdersTable` · `otcOrdersTable` · `masterTradersTable` · `copySubscriptionsTable` · `aiStrategiesTable` · `aiSubscriptionsTable` · `launchpadProjectsTable` · `launchpadSubscriptionsTable` · `userVipTable` · `vipLevelsTable` · `priceAlertsTable` · `institutionAccountsTable` · `complianceCasesTable` · `marketSurveillanceTable` · `kycTable`

### `lib/db/src/schema/mobile.ts`
`mobileDevicesTable` · `appVersionsTable` · `pushNotificationLogsTable` · `qrLoginSessionsTable` · `mobileSettingsTable`

---

## Matching Engine (`artifacts/api-server/src/engine/`)

Real-time, in-process matching engine that auto-starts on server boot and loads open orders from the DB.

| File                      | Responsibility                                                     |
|---------------------------|--------------------------------------------------------------------|
| `matching-engine.ts`      | Core order matching — price-time priority, partial fills          |
| `order-book.ts`           | In-memory order book with price levels                            |
| `trade-engine.ts`         | Trade settlement, ledger writes, wallet updates                   |
| `fee-engine.ts`           | Maker/taker fee calculation using fee tiers and user overrides    |
| `risk-engine.ts`          | Pre-trade risk checks — position limits, daily limits             |
| `market-engine.ts`        | Ticker refresh, 24h stats, candle aggregation                     |
| `market-registry.ts`      | Active market config cache                                        |
| `gtd-expiry-scheduler.ts` | Scheduled cancellation of GTD orders                              |
| `event-bus.ts`            | Internal pub/sub for engine → WS fan-out                         |
| `sequence.ts`             | Monotonic order sequence generator                               |

**Order types:** limit, market, stop_limit, stop_market
**Time-in-force:** GTC, IOC, FOK, GTD, POST_ONLY

---

## Blockchain Gateway (`artifacts/api-server/src/blockchain/`)

| File / Dir        | Responsibility                                             |
|-------------------|------------------------------------------------------------|
| `gateway.ts`      | Main gateway — routes deposit/withdraw to correct adapter  |
| `registry.ts`     | Adapter registry keyed by network slug                    |
| `adapters/bitcoin.ts`  | Bitcoin — UTXO, address derivation, confirmations     |
| `adapters/evm.ts`      | EVM chains — ETH, BNB, MATIC, ERC-20 tokens          |
| `adapters/solana.ts`   | Solana — SPL tokens, program interactions             |
| `adapters/generic.ts`  | Fallback adapter for unsupported chains               |
| `utils/`          | Address validation, network helpers                        |

---

## WebSocket Gateway (`artifacts/api-server/src/ws/`)

Attached to the HTTP server at `/ws`. Authenticated connections receive real-time streams.

| Stream              | Payload                                          |
|---------------------|--------------------------------------------------|
| `ticker:<symbol>`   | Live ticker updates (price, volume, change %)   |
| `orderbook:<symbol>`| Order book depth snapshots + incremental deltas |
| `trades:<symbol>`   | Public trade stream                              |
| `orders`            | User's own order updates (fill, cancel, partial)|
| `wallet`            | User's wallet balance changes                    |

---

## Frontend Pages (`artifacts/zebvix/src/pages/`)

### Public / Auth
`landing/` · `auth/login` · `auth/register` · `auth/forgot-password` · `auth/reset-password` · `auth/verify-email`

### User Trading
`trade/` · `futures` · `margin` · `markets/` · `orders/` · `portfolio/` · `portfolio.tsx`

### Earn & DeFi
`earn` · `staking` · `copy-trading` · `ai-trading` · `launchpad` · `p2p` · `otc`

### Finance
`wallet/` · `deposit` · `withdraw` · `address-book`

### Discover
`vip` · `institution` · `alerts` · `leaderboard` · `insights` · `listing` · `referral/`

### Account
`dashboard/` · `profile/` · `security/` · `settings/` · `notifications/` · `api-keys/` · `kyc/`

### Resources
`support/` · `download/` · `not-found`

---

### Admin Pages (`artifacts/zebvix/src/pages/admin/`)

#### Overview
`dashboard` · `analytics`

#### Users & Compliance
`users` · `user-detail` · `kyc` · `compliance` · `roles` · `referrals` · `security-center`

#### Trading
`orders` · `trades` · `markets` · `coins` · `fees` · `trading-controls`

#### Finance
`wallets` · `deposits` · `withdrawals` · `finance` · `treasury` · `reports`

#### Risk & Surveillance
`risk` · `surveillance`

#### Infrastructure
`engine` · `monitoring` · `health` · `system` · `developer` · `backups` · `audit-logs` · `settings` · `settings-history` · `feature-flags`

#### Blockchain
`blockchain` · `blockchain-networks` · `blockchain-nodes` · `blockchain-deposits` · `blockchain-withdrawals` · `blockchain-treasury` · `blockchain-listings` · `blockchain-gas` · `blockchain-logs`

#### Content
`cms` · `media` · `support` · `notifications`

#### Advanced Trading
`earn-admin` · `copy-admin` · `ai-admin` · `launchpad-admin` · `p2p-admin` · `otc-admin` · `institution-admin` · `trading-controls` · `vip`

#### Mobile Center *(new)*
`mobile-center/` · `mobile-devices/` · `mobile-push/` · `mobile-versions/`

---

## Frontend Components

| Component                 | Path                                    |
|---------------------------|-----------------------------------------|
| `Navbar`                  | `components/layout/Navbar.tsx`          |
| `AdminLayout`             | `components/layout/AdminLayout.tsx`     |
| `DashboardLayout`         | `components/layout/DashboardLayout.tsx` |
| `UserLayout`              | `components/layout/UserLayout.tsx`      |
| `Footer`                  | `components/layout/Footer.tsx`          |
| `ProtectedRoute`          | `components/ProtectedRoute.tsx`         |
| UI primitives             | `components/ui/` (shadcn/ui)           |

---

## Architecture Decisions

| Decision | Detail |
|----------|--------|
| Contract-first API | OpenAPI spec in `lib/api-spec/openapi.yaml` is the source of truth. Never edit generated files in `api-client-react` or `api-zod` |
| Shared proxy routing | All traffic goes through Replit's shared proxy at `localhost:80`. Never call service ports (8080, 19809) directly |
| Matching engine | In-process, not a microservice — starts on boot, loads open orders from DB. State lives in memory; hot-restart clears in-flight orders (they are reloaded) |
| Blockchain gateway pattern | Each chain has an adapter registered in the registry. Adding a new chain = new adapter file + registry entry |
| JWT auth | `accessToken` (15 min) + `refreshToken` (30 days) stored as HTTP-only cookies. Mobile apps use Bearer tokens in headers |
| Password hashing | `hashPassword` / `verifyPassword` in `artifacts/api-server/src/lib/auth.ts`. **Do not add bcrypt/bcryptjs as a dependency** — use these internal helpers |
| No `console.log` in server | Use `req.log` in route handlers and the singleton `logger` for non-request code |
| DB migrations (dev) | `pnpm --filter @workspace/db run push` — applies schema diff. Always run after any schema file change before starting the server |
| Codegen | `pnpm --filter @workspace/api-spec run codegen` — must be run after any OpenAPI change before touching frontend query hooks |

---

## Key File Locations

| What | Where |
|------|-------|
| OpenAPI contract | `lib/api-spec/openapi.yaml` |
| DB schema entry | `lib/db/src/schema/index.ts` |
| All DB schemas | `lib/db/src/schema/*.ts` |
| Generated React hooks | `lib/api-client-react/src/generated/` |
| Generated Zod schemas | `lib/api-zod/src/generated/` |
| Express route entry | `artifacts/api-server/src/routes/index.ts` |
| All route handlers | `artifacts/api-server/src/routes/*.ts` |
| Matching engine | `artifacts/api-server/src/engine/` |
| Blockchain gateway | `artifacts/api-server/src/blockchain/` |
| WebSocket gateway | `artifacts/api-server/src/ws/` |
| Auth middleware | `artifacts/api-server/src/middlewares/auth.middleware.ts` |
| Auth lib (JWT + hashing) | `artifacts/api-server/src/lib/auth.ts` |
| Frontend pages | `artifacts/zebvix/src/pages/` |
| Frontend App router | `artifacts/zebvix/src/App.tsx` |
| Seed script | `scripts/src/seed.ts` |

---

## Gotchas

- **`pnpm --filter @workspace/db run push` after any schema file change** before starting/restarting the API server
- **`pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change** before touching frontend query hooks
- **Do not use `bcrypt` or `bcryptjs` in api-server routes** — use `verifyPassword` / `hashPassword` from `../lib/auth`
- **Do not call service ports directly** — always go through `localhost:80/api/...` for curl/testing
- **Do not run `pnpm dev` at the workspace root** — individual artifacts need `PORT` and `BASE_PATH` env vars wired by workflows
- The matching engine auto-starts on server boot and loads open orders from DB
- Seed creates: coins, trading pairs, tickers, exchange settings, VIP levels, earn/staking products, admin user, demo user

---

## User Preferences

_Populate as you build — explicit user instructions worth remembering across sessions._
