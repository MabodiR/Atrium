# M0 verification — 28 November 2026

Status: foundation implemented; database integration is now verified; web visual/interaction checks are verified; native simulator checks remain pending. Do not begin M1 automatically.

## Verified

| Command/check | Result |
| --- | --- |
| Composer Laravel/Filament installation | Laravel 12.74.0 and Filament 4.17.0 installed; composer.lock created as a source artifact |
| npm dependency installation | Installed; package-lock.json created |
| npm run contracts | Generated OpenAPI TypeScript definitions successfully |
| npm run typecheck | Web and native TypeScript passed |
| npm run lint | Web and native ESLint passed, no warnings in final run |
| npm test | 3 typed-client transport/cache/error tests passed |
| npm run build | Next.js 16.4.6 production build passed; /, /login, /register prerendered |
| npx expo export --platform ios --platform android | Both native Hermes bundles exported successfully (970 iOS / 966 Android modules in latest QA rerun) |
| npx expo install --check | Compatible according to installed SDK map; network endpoint unavailable, so validation was offline |
| composer validate --no-check-publish | Valid Composer metadata |
| vendor/bin/pint --test | Passed; formatter also applied to source |
| php artisan test --filter='FoundationTest|ExampleTest' | 5 passed, 8 assertions; process/API/admin checks without database integration |
| HTTP GET /api/v1/health | 200 with {"status":"ok","version":"0.1.0"} |
| HTTP GET web /, /login, /register | All 200 on built local Next.js server |

The first sandboxed Next.js build could not bind an internal worker port. The approved unsandboxed build succeeded. This was an environment permission issue, not an application compile error.

## Docker retry and database verification

Docker's engine became available on retry and returned `OK` from its local socket health check. The image pull initially failed because `docker-credential-desktop` was not on PATH. Adding Docker Desktop's official binary directory resolved that. Container startup then exposed a Docker Desktop host-sharing restriction on the XAMPP folder.

Removed the SQL bind mount and added `scripts/setup-db.sh`, which starts the service and streams `infra/init.sql` into psql over stdin. Initialization creates the disposable test database only if absent, and enables PostGIS in both databases. No host file-sharing settings were changed and no existing volume was deleted.

- `sh scripts/setup-db.sh`: passed; `connection-platform-db-1` healthy, development/test databases initialized.
- `php artisan migrate --seed`: passed; all four migrations applied and four-space catalog seeded.
- `php artisan test`: **8 passed, 20 assertions**, including PostGIS availability, idempotent seeding, only Dating enabled, separate private profiles and database rejection of duplicate memberships.
- `vendor/bin/pint --test`: passed.
- Development-database `/api/v1/spaces` request through Laravel HTTP kernel: HTTP 200, four catalog rows, only Dating enabled.

The prior connection-refused failures are resolved. These checks use PostgreSQL/PostGIS; no SQLite fallback was used.

## Web acceptance checks

User authorized Playwright after the connected browser host remained unavailable. The latest Playwright browser download rejected macOS 13, and system Chrome page setup timed out. Pinned Playwright 1.56.1 and installed compatible isolated Chromium 141 / macOS-13 WebKit engines under ignored `.local-tools/playwright`.

The first Chromium audit found serious text contrast failures in `.caption`, `.section-heading > p` and both footer spans. Shared slate was darkened from #64748B to #5F6F85, card status/privacy text was enlarged to 14px and a reduced-motion rule disables smooth scrolling. A before screenshot is retained under artifacts/qa/before/.

The subsequent full run passed 19 of 20 checks. The WebKit keyboard case initially failed because plain Tab skips links with macOS defaults. The test now uses Apple's documented Option-Tab convention on macOS WebKit; the targeted keyboard rerun passed in both engines (2/2). The final complete suite then passed **20/20 in 39.9 seconds**. No system keyboard settings were changed. Source: https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac .

Coverage: 320/375/390/768/1024/1440px landing layouts without horizontal overflow; four cards; no browser page/console errors; axe WCAG A/AA automated checks; keyboard skip link and entry round trips; 320px login/register; mobile touch links and browser back. Desktop 1440px and phone 320/390px screenshots were visually inspected. Passing automated axe checks does not assert full WCAG or screen-reader certification.

- Final npm run test:web: 20 passed, zero failures, Chromium and compatible WebKit.
- Screenshot evidence: artifacts/qa/screenshots/ (Chromium and WebKit, six widths plus entry pages).
- Reproducible suite: tests/web/m0.spec.ts and playwright.config.ts; run npm run test:web after npm run build.
- npm run contracts, typecheck, lint, npm test (3/3), production build and API tests (8/8, 20 assertions) passed after the source fixes.
- GitHub CI now includes the browser suite; the workflow has not run remotely.

## Dependency audit finding

Installing QA tools surfaced 17 npm audit findings (12 moderate, 5 high), primarily in the Expo SDK 54 dependency tree (URI decoding/query-string, glob/minimatch, Metro PostCSS and image parsing). A non-forced npm audit fix was attempted; the 17 findings remain. No forced SDK/router major upgrade or incompatible override was applied during this QA task. Track a compatible dependency/SDK remediation before any public release; do not describe the dependency audit as clean.

## Blocked and unverified

- The connected browser host is unavailable, but user-authorized Playwright checks now cover Chromium and compatible WebKit. This Mac uses a frozen WebKit build; current iPhone Safari and manual screen-reader testing are not verified.
- Native follow-up installed the Android SDK, Android 15 Intel emulator and matching Expo Go client after explicit licence approval. Android booted and rendered Atrium's welcome screen. Xcode 15.2 was found in Downloads, and its iOS 17.2 runtime was downloaded; runtime registration was still pending when the run was interrupted. No complete native navigation report was confirmed, so simulator acceptance remains pending. See native-setup.md.
- The project is being initialized for its first GitHub source push. The earlier local test results above are historical verification evidence; this publication step does not certify a new test run or deployment.

## Finish M0 acceptance

For a new local setup, start Docker Desktop and run from the project folder:

```sh
sh scripts/setup-db.sh
cd apps/api
php artisan migrate --seed
php artisan test
```

Use only the disposable `connection_platform_test` database for tests. Web layout and entry navigation are now tested. Complete the simulator installations described in native-setup.md, then launch native welcome/tabs on both platforms. Record actual results before accepting M0 and authorizing M1.

## Flow boundaries

Public browser page → Next.js rendering → four static purpose cards: built, HTTP-verified and checked in Chromium/WebKit with screenshots. API process → health JSON: verified. API catalog → PostgreSQL → catalog JSON: verified by integration tests. Native route tree → Metro → iOS/Android bundles: verified; installed app interaction pending. No member-data boundary is exposed in M0.
