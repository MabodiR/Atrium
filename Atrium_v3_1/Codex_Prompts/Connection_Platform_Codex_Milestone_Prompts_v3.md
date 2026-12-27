> **BRAND UPDATE v3.1 — 27 Nov 2026:** Use **Atrium** as the *provisional* product name in copy, UI labels, repository metadata and documentation. This does NOT imply domain or trademark ownership. Implement branding via a shared typed config (`productName`, `tagline`, `brandAssets`, `publicDomain`, `contactEmail`) and environment variables, not hardcoded business logic. Do not auto-register domains, publish apps or buy trademarks. Keep four space-specific profiles fully isolated. Architecture remains Next.js responsive web + Expo native + Laravel API + PostgreSQL/PostGIS + Filament admin.

# CONNECTION PLATFORM — CODEX MILESTONE PROMPTS v3.0

**Updated:** 27 November 2026  
**Use with:** `Connection_Platform_Codex_Master_Prompt_v3.md`  
**Product architecture:** Laravel API + PostgreSQL/PostGIS + Next.js responsive web/mobile web + Expo native Android/iOS + Filament. Four isolated spaces; finish Dating first.

## Usage rules for every milestone

Paste the **Master Prompt** once in the repository context and begin with M0 below. Advance only after inspecting tests and approving the prior milestone. Every milestone must deliver one working vertical slice **across desktop web, mobile web, Android/iOS** where applicable, with backend policy tests; no fake backend logic. The global defaults are secure, consent-based, privacy-preserving and 18+ only. Keep all non-Dating spaces behind disabled feature flags until their own complete release. Report **built / how to run / tests actually executed / blockers / risks / files changed / next milestone**. Do not use MySQL, Expo-only web, or direct database access from the clients.

## M0 — Foundation (START HERE)

> Inspect the existing repository, installed tooling, project files, tests and Git status. Set up a modular monorepo with `apps/api` (Laravel API + Filament), `apps/web` (Next.js App Router, React, TypeScript, Tailwind; responsive desktop/mobile browser), `apps/mobile` (Expo, React Native, TypeScript; Android/iOS), `packages/contracts` (OpenAPI-generated types/client), `packages/design-tokens`, `infra` and `/docs`. Use PostgreSQL + PostGIS, with a local reproducible environment; add Redis/Mailpit when required. Implement a working Next.js index `/` with four purpose cards and web/mobile layout; implement mobile welcome/shell and API health endpoint. Seed connection spaces with Dating enabled and others coming soon. Create `AGENTS.md`, architecture ADR, route map, sample `.env.example`, CI lint/test/typecheck/build smoke, and instructions for macOS/Windows where feasible. Verify each app boots, test DB connectivity, capture real command outputs, do not implement auth or matching yet. STOP.

## M1 — Identity, secure web and native authentication

> Implement shared adult (18+) registration/login, contact verification, forgotten-password/reset, session revocation and consent. **Web** uses responsive Next.js forms with Laravel Sanctum-compatible secure HttpOnly cookie + CSRF and same-origin API strategy; no bearer credentials in localStorage. **Native** uses revocable API tokens in SecureStore, protected Expo Router navigation and logout. Add country/locale/timezone preferences with no unsupported claims. Provide loading/error/focus/accessible states and account-enumeration protections. Test browser cookie/CSRF, native token expiry/revocation, password reset and rate limits. Update screen map and API contract. STOP.

## M2 — Multi-step onboarding, user spaces and separate profiles

> Implement resumable onboarding on Next.js mobile web/desktop and Expo native: eligibility -> verification -> select one or more connection spaces -> optional professional sector/profession/specialisation -> active-space profile -> Dating photos/interests/intentions -> visibility/consent -> review and publish. Persist ONE account with separate per-space profile IDs, privacy, media, settings and memberships. Implement space switcher, country/locale-ready user preferences and server-side scoped policies; under-construction spaces are hidden from public discovery. Add integration tests proving no cross-space profile enumeration or leakage. STOP.

## M3 — Dating profile and Explore on all clients

> Implement complete published Dating profile management, photo validation/moderation-ready storage, interests and dating intentions, preferences, city/general-region display, age and distance filters, professional broad-sector filter, searchable/eligible discovery and detailed profile. Implement `/app/dating/explore` plus related authenticated Next.js pages with responsive cards and mobile web 320px navigation, and equivalent Expo screens. Use PostgreSQL/PostGIS for indexed optional distance checks, keep exact coordinates secret and paginate. Add empty/loading/offline/error states, filters gated by server entitlements, SEO noindex/private caching, unit and E2E tests. STOP.

## M4 — Dating Likes, Matches and Connect

> Build Like, Pass, one-sided Likes, idempotent atomic mutual Match, unique pair constraints and Dating Connect list. Expose versioned API and generated client contracts. Build polished responsive web/mobile web and Expo flows, match celebration, pending Likes, match list, privacy/notification settings. Test retries/concurrency, uniqueness, blocked profiles, suspensions, rate limits, cross-space attacks and accessible touch/keyboard interactions. STOP.

## M5 — Dating Inbox, safety and realtime foundation

> Implement authorized text chats only for live reciprocal Dating matches, message pagination, read/unread, typing/notifications when Reverb is introduced, resilient reconnect, and Inbox interfaces for desktop web, mobile browser and Expo native. Implement report, block, unmatch, harassment/rate-limit safeguards and global-block policy. Never allow chat after block/unmatch, any cross-space message access, or shared-cache of private data. Use queues for notifications and private media. Test API policies, browser and native UI, realtime auth and reconnect; document moderation actions. STOP.

## M6 — Plans, professional filter entitlements and Filament operations

> Implement Free/Gold/Executive as configurable backend entitlements with per-space/region feature keys and quotas; Free allows broad sector filtering, paid plans may unlock profession/specialisation. Show comparison and upgrade prompts in Next.js and Expo; API must deny unavailable filters. Add Filament taxonomy management, user/support controls and restricted moderation case queue with audit logs. Provide web/native payment provider adapters and disabled checkout shells only; **do not charge users** until explicit provider, pricing, native billing/store policy and regional sign-offs. Test signed-event/receipt interfaces and entitlement reconciliation in fake test adapters only. STOP.

## M7 — Dating launch candidate and acceptance

> Complete and test Dating end to end across desktop web, **mobile web browsers**, Android and iOS: signup -> profile/publish -> Explore -> Like -> Match -> Connect -> Inbox/chat -> safety/settings, plus plan feature gates. Audit all placeholders, accessibility (WCAG 2.2 AA target), mobile safe area, latency/Core Web Vitals, image loading, API p95, cross-space security, backups, monitoring, country/locale handling, app-store policy and security scans. Produce honest go/no-go report with executable test evidence and remaining dependencies. Do not mark globally production-ready or charge money without regional compliance/payment approval. STOP.

## M8 — Mentorship complete (web and native)

> Only after Dating acceptance, activate Mentorship behind a feature flag. Build mentor/mentee/both onboarding, distinct mentor expertise and profile, capacity, sector/profession/specialisation discovery, goal-oriented requests, acceptance/decline, mentorship-specific inbox/conversations, availability and milestone progression. Keep Dating likes and profiles entirely separate. Implement full responsive Next.js pages and Expo native screens with tests for capacity, authorisation, cancellation, anti-harassment, i18n and cross-space isolation. STOP.

## M9 — Business Partnerships complete (web and native)

> Build Business profiles, venture stage, industries, partner search, opportunities, partnership proposals and accept/decline, Business Connect and Inbox across web/mobile web/Expo. Define proposal life cycle and abuse rules; do not borrow Dating matching logic. Test visibility and authorization in the Business space, all accepted/denied flows and global blocks. Enable by market via feature flag only after acceptance. STOP.

## M10 — Professional Networking complete (web and native)

> Build networking professional profiles, industry/profession filters, discovery, invitations, accepts/declines, contacts and networking chat across responsive Next.js and Expo native. Keep distinct from Dating and Mentorship. Test self/duplicate connections, private-profile handling, rate limits, global blocks and cross-space correlation/privacy. STOP.

## M11 — Region-by-region global readiness

> Implement localisation infrastructure and real approved translations, locale/date/currency/timezone formatting, RTL-readiness, consent versioning, supported-country configuration, privacy export/delete, market-specific billing adapters/receipt validation where explicitly authorised, low-bandwidth optimisation, HTTPS/CSP/WAF, monitoring and backup/restore drills. Prepare store listings and policy reviews, Playwright web/mobile-web E2E, native signed builds and staged production. Produce a regional readiness matrix, privacy/legal and moderation sign-off checklist, pilot rollout/rollback plan and cost estimate. Do not claim worldwide compliance or certification without evidence. STOP.

## Repair prompt (any milestone)

> Stop feature work, reproduce the failing test/build/runtime issue, diagnose the smallest root cause, fix it, add regression coverage, rerun affected checks on API/web/native as relevant, report exact evidence and resume the same milestone only.

## Web/mobile quality prompt (any milestone)

> Audit the current milestone on desktop web, Android Chrome mobile web, iOS Safari mobile web (or explicit simulated/browser coverage), Android Expo and iOS Expo. Validate responsive 320/375/390/768/1024/1440px layout, keyboard/focus/touch, route and back navigation, safe areas, dark-mode readiness, latency, cache privacy, error/empty/loading/offline states and API-contract consistency. Fix discovered defects only and report any tests not executable.
