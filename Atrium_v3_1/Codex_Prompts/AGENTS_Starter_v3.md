> **BRAND UPDATE v3.1 — 27 Nov 2026:** Use **Atrium** as the *provisional* product name in copy, UI labels, repository metadata and documentation. This does NOT imply domain or trademark ownership. Implement branding via a shared typed config (`productName`, `tagline`, `brandAssets`, `publicDomain`, `contactEmail`) and environment variables, not hardcoded business logic. Do not auto-register domains, publish apps or buy trademarks. Keep four space-specific profiles fully isolated. Architecture remains Next.js responsive web + Expo native + Laravel API + PostgreSQL/PostGIS + Filament admin.

# AGENTS.md — Starter instructions for Connection Platform Codex sessions

- Read `docs/architecture/ADR-001.md`, the Product/BRS/SRS, and `docs/roadmap.md` before coding.
- Build only the requested milestone and stop. Dating must be complete across web/mobile web/native before Mentorship.
- Source of truth: Laravel modular API; PostgreSQL + PostGIS. Never MySQL in the new project.
- Clients: Next.js App Router/React/TypeScript/Tailwind for responsive web; Expo/React Native/TypeScript for Android+iOS.
- Shared: OpenAPI-generated clients/types and design tokens. Never copy server business rules into a UI.
- One account; independent space profiles, discovery, connect, inbox, conversation, consent and visibility; global block; strict server authorization.
- Browser: secure HttpOnly cookie/CSRF, no localStorage bearer. Native: revocable credentials in SecureStore.
- 18+ MVP; privacy-by-default; no fake verifications, hidden payments, real charge or legal-compliance claims.
- Core member navigation: Connect, Explore, Inbox, Profile plus explicit active space switcher; four spaces Dating, Mentorship, Business, Networking.
- All relevant features work in desktop web, mobile web and native. Test narrow responsive layouts and accessible keyboard/touch/screen-reader flows.
- At completion run tests/linters/typecheck/build as available, provide exact commands/results and limitations, update docs, and stop.
