# Atrium — M0 foundation

Local development foundation for one account with four private connection spaces. Atrium is a provisional brand. Original specifications and the illustrative prototype are preserved in `Atrium_v3_1/`; the older v3 pack is archival input.

## Requirements

- Node 22.22.2 (`nvm use`; Node 22 is already installed on this Mac), npm 10+
- PHP 8.3 with pdo_pgsql, intl, mbstring, DOM, zip; Composer 2
- Docker Desktop running (or compatible Docker Engine/Compose)
- iOS simulator/Xcode on macOS or Android Studio/emulator for actual native testing

XAMPP MySQL is not used. Do not serve the repository root through Apache: it contains private server files. Use the Next.js and Laravel servers below. This milestone has no public deployment.

## First setup (macOS/Linux)

```sh
nvm use
npm ci
cd apps/api
composer install
cp .env.example .env
php artisan key:generate
cd ../..
sh scripts/setup-db.sh
cd apps/api
php artisan migrate --seed
```

The database binds only to `127.0.0.1:54329`. Credentials in the example are local-only. `connection_platform_test` is disposable and must never contain real data. The setup script starts PostGIS and sends idempotent initialization SQL over stdin, creating the test database only if absent. It also finds the installed Docker Desktop credential helper on macOS. No host folder sharing is required. Do not delete a database volume to resolve setup problems.

## Run (separate terminals from this folder)

```sh
npm run dev:web
# http://localhost:3000
```

```sh
cd apps/api
php artisan serve --host=127.0.0.1 --port=8000
# http://127.0.0.1:8000/api/v1/health
```

```sh
npm run dev:mobile
# Press i for installed iOS simulator or a for Android emulator.
```

Native welcome/screens are local previews; they do not require API access yet. Physical-device API configuration and secure authentication are M1. Mobile web is provided by Next.js, not Expo web or a WebView wrapper.

## Windows

Install Node 22, PHP 8.3/Composer and Docker Desktop with WSL2. Use PowerShell from this folder. Replace `cp .env.example .env` with `Copy-Item .env.example .env`. Run the same npm/Composer/artisan commands. For the database setup step in PowerShell, use:

```powershell
docker compose -f infra/compose.yaml up -d --wait
Get-Content -Raw infra/init.sql | docker compose -f infra/compose.yaml exec -T db psql -v ON_ERROR_STOP=1 -U connection_local -d connection_platform
```

Alternatively run `sh scripts/setup-db.sh` from WSL2 or Git Bash. Android can run locally; iOS requires macOS or a later approved build service. WSL2 is an alternative for all server commands.

## Checks

```sh
npm run contracts
npm run typecheck
npm run lint
npm test
npm run build
npm run test:web
cd apps/api
vendor/bin/pint --test
php artisan test
```

API integration tests run on PostgreSQL/PostGIS and refresh **only** `connection_platform_test`. `php artisan test --filter=FoundationTest` runs process health/admin-denial checks without a database. Native bundle smoke: `cd apps/mobile` then `npx expo export --platform ios --platform android` (not a signed native build).

## Structure

- `apps/api`: Laravel 12 + Filament 4, versioned public health/space catalog, schema and seeders
- `apps/web`: Next.js App Router + React + TypeScript + Tailwind, public landing and truthful auth entry shells
- `apps/mobile`: Expo SDK 54 + Expo Router, welcome and Connect/Explore/Inbox/Profile preview tabs
- `packages/contracts`: OpenAPI specification and generated TypeScript definitions
- `packages/design-tokens`: shared brand, colors and four-space presentation metadata
- `infra`: PostgreSQL 17/PostGIS 3.5 local Compose services
- `docs`: architecture, roadmap, schema, routes and validation evidence

The public landing is intentionally static. The database-backed space catalog is an API foundation, not yet a member UI flow. `enabled=true` for Dating means first development space, not launch approval. Other spaces are coming later; there are no discovery, matching, member or billing endpoints.

See `docs/verification.md` for checks actually executed and limitations. Next: **M1 secure identity**, only when requested.

## Browser acceptance checks

The local QA uses Playwright 1.56.1 for macOS 13 compatibility. Install its engines once from the project root:

```sh
PLAYWRIGHT_BROWSERS_PATH=.local-tools/playwright npx playwright install chromium webkit
npm run build
npm run test:web
```

The test runner starts/stops its own production web server unless one is already running on port 3000. It covers six viewport widths, accessibility checks, console errors, keyboard/skip-link navigation, account entry pages, mobile touch navigation and browser back. On macOS WebKit, link navigation uses Option-Tab per Safari's default convention. Screenshots and the HTML report are written under `artifacts/qa/` (ignored). WebKit on macOS 13 is a frozen engine, not current iPhone Safari coverage.

For Windows PowerShell, set `$env:PLAYWRIGHT_BROWSERS_PATH=".local-tools/playwright"` before installing the engines. Linux CI installs its browser system dependencies automatically.

Native simulator setup and remaining user steps are documented in `docs/native-setup.md`.
