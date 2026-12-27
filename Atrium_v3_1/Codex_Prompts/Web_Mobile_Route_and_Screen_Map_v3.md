> **BRAND UPDATE v3.1 — 27 Nov 2026:** Use **Atrium** as the *provisional* product name in copy, UI labels, repository metadata and documentation. This does NOT imply domain or trademark ownership. Implement branding via a shared typed config (`productName`, `tagline`, `brandAssets`, `publicDomain`, `contactEmail`) and environment variables, not hardcoded business logic. Do not auto-register domains, publish apps or buy trademarks. Keep four space-specific profiles fully isolated. Architecture remains Next.js responsive web + Expo native + Laravel API + PostgreSQL/PostGIS + Filament admin.

# Responsive Web and Native Screen/Route Contract v3

Each authenticated route must be space-scoped, server-authorised and never indexed. Navigation keeps four destinations: **Connect, Explore, Inbox, Profile**. On desktop use a header/sidebar; on mobile web and native use accessible bottom tabs. Routes are proposals and can be adapted without changing their function.

| Screen | Next.js route | Expo route idea | Phase |
|---|---|---|---|
| Landing / index | `/` | welcome screen | M0 |
| About four spaces | `/spaces` | choose-space intro | M0 |
| Login | `/login` | `/(auth)/login` | M1 |
| Register | `/register` | `/(auth)/register` | M1 |
| Contact verify | `/register/verify` | `/(auth)/verify` | M1 |
| Onboarding selection | `/onboarding/spaces` | `/(onboarding)/spaces` | M2 |
| Profession hierarchy | `/onboarding/profession` | `/(onboarding)/profession` | M2 |
| Dating photos, interests, review | `/onboarding/dating/*` | `/(onboarding)/dating/*` | M2 |
| Switch space | `/app` | `/(tabs)/switch` | M2 |
| Dating Connect | `/app/dating/connect` | `/dating/connect` | M4 |
| Dating Explore | `/app/dating/explore` | `/dating/explore` | M3 |
| Dating Inbox | `/app/dating/inbox` | `/dating/inbox` | M5 |
| Dating Profile | `/app/dating/profile` | `/dating/profile` | M3 |
| Dating profile detail | `/app/dating/people/[id]` | `/dating/people/[id]` | M3 |
| Dating filters | `/app/dating/filters` | `/dating/filters` | M3/M6 |
| Dating chat | `/app/dating/inbox/[id]` | `/dating/inbox/[id]` | M5 |
| Packages / billing | `/account/plans` | `/account/plans` | M6 |
| Privacy / security | `/account/settings` | `/account/settings` | M1/M2 |
| Mentorship four tabs + requests | `/app/mentorship/*` | `/mentorship/*` | M8 |
| Business four tabs + proposals | `/app/business/*` | `/business/*` | M9 |
| Networking four tabs + invites | `/app/networking/*` | `/networking/*` | M10 |
| Admin moderation / analytics | separate Filament admin host | not exposed | M6+ |

States required on every core screen: initial, loading, empty, validation failure, offline/retry, forbidden, rate limit, success. Always show active-space identity. Web screenshots and mobile mockups are reference, not implementation or proof of functionality.
