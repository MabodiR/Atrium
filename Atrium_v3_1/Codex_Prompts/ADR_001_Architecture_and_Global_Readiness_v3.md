> **BRAND UPDATE v3.1 — 27 Nov 2026:** Use **Atrium** as the *provisional* product name in copy, UI labels, repository metadata and documentation. This does NOT imply domain or trademark ownership. Implement branding via a shared typed config (`productName`, `tagline`, `brandAssets`, `publicDomain`, `contactEmail`) and environment variables, not hardcoded business logic. Do not auto-register domains, publish apps or buy trademarks. Keep four space-specific profiles fully isolated. Architecture remains Next.js responsive web + Expo native + Laravel API + PostgreSQL/PostGIS + Filament admin.

# ADR-001 — Global-ready multi-client connection platform

Status: Approved for development planning (not production compliance approval)  
Date: 2026-11-27  
Scope: Dating, Mentorship, Business Partnerships, Professional Networking

## Decision

A single Laravel modular monolith is the authoritative business backend, using PostgreSQL with PostGIS, Filament for administration, and Redis/queues plus Laravel Reverb only where demanded. Consumers use **Next.js App Router** for desktop and mobile web and **Expo React Native** for Android/iOS; OpenAPI-generated TypeScript API clients and design tokens are shared. All clients are independently deployable and use a single server-authorised space-scoped API. User account is shared, but profiles/discovery/connect/inbox/visibility are isolated by space.

## Why not Expo web as the only website?

Expo supports web, but for this product we prioritise dedicated browser SEO, internationalised marketing, fast public server-rendered pages and responsive desktop workflows. Next.js serves web while Expo is optimized for native. We accept two view-layer codebases and share types/tokens and API, not business rules or fragile UI component abstractions.

## Why PostgreSQL + PostGIS?

Strong relational consistency and integrity constraints for one-account/multiple-space state; PostGIS allows indexed optional radius search with `ST_DWithin` while private exact locations remain on the server. MySQL remains technically viable but is not our selected baseline.

## Authentication boundary

Web sessions use secure HttpOnly/SameSite cookies, explicit CSRF handling and a documented same-origin proxy / supported Sanctum architecture. Native uses revocable API credentials in secure OS storage. No browser localStorage access tokens. Every API request checks membership/role, active space, published/approved profile eligibility, block and entitlements.

## Release strategy

M0 shared foundation; M1 auth; M2 onboarding; M3–M7 complete Dating across web/mobile web/native; M8 Mentorship; M9 Business; M10 Networking; M11 staged country expansion. Initially 18+ only, no unsupported market/financial promises. Admin pages are not a separate consumer space.

## Global availability boundaries

Prepare internationalisation, date/time/currency support, moderation and accessibility from the start, but enable countries only after legal, support, billing, consumer-rights, tax and store checks. Prefer an initial managed region and add geographic replicas/partitioning only after monitoring, compliance and costs justify them.

## Operational controls

CI with API/contract/unit/web E2E/native smoke, vulnerability audit, backups with restore drills, HTTPS, CDN for public assets, explicitly no shared caching for private profile/session data, event logs scrubbed of message contents and precise location, rate limits, request IDs, alerting and per-country rollout flags.

## Decision owner / unresolved items

Product owner to approve product name, pilot market(s), exact plan prices and quotas, age/verification policies, region-specific payment channels, data residency choices and compliance sign-offs. Provider selection is not implied by this ADR.

## Primary references

- Next.js App Router: https://nextjs.org/docs/app
- Next.js production checklist: https://nextjs.org/docs/app/guides/production-checklist
- Expo: https://docs.expo.dev/
- Laravel Sanctum: https://laravel.com/docs/sanctum
- Laravel Reverb: https://laravel.com/docs/reverb
- PostGIS: https://postgis.net/docs/ST_DWithin.html
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- OWASP ASVS: https://owasp.org/projects/ASVS/
- Apple review: https://developer.apple.com/app-store/review/guidelines/
- Google Play payments: https://support.google.com/googleplay/android-developer/answer/9858738
