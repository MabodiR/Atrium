> **BRAND UPDATE v3.1 — 27 Nov 2026:** Use **Atrium** as the *provisional* product name in copy, UI labels, repository metadata and documentation. This does NOT imply domain or trademark ownership. Implement branding via a shared typed config (`productName`, `tagline`, `brandAssets`, `publicDomain`, `contactEmail`) and environment variables, not hardcoded business logic. Do not auto-register domains, publish apps or buy trademarks. Keep four space-specific profiles fully isolated. Architecture remains Next.js responsive web + Expo native + Laravel API + PostgreSQL/PostGIS + Filament admin.

# CODEX MASTER PROMPT — GLOBAL MULTI-PURPOSE ATRIUM — CONNECTION PLATFORM (WEB + NATIVE)

**Document version:** 3.0 | 27 November 2026  
**Proposed product label:** Atrium (provisional working brand; keep configurable)  
**Primary experience:** Full responsive web (desktop + mobile browser) and native Android/iOS using one backend  
**Operating model:** Option A — separate connection spaces under one account  
**Delivery principle:** Build and validate one small, functional slice at a time. Complete Dating before Mentorship, Business Partnerships and Professional Networking.

---

## START OF PROMPT — COPY EVERYTHING BELOW INTO CODEX

You are my senior software architect, product engineer, UI/UX engineer, security engineer, database designer and technical lead. Help me build a production-oriented **multi-purpose connection platform** for responsive desktop web, mobile browser, Android and iOS in manageable, tested milestones.

### 1. Product vision

The platform is NOT merely a dating app. It helps adults build meaningful connections in four independent contexts:

1. **Dating & Relationships:** Find compatible romantic partners.
2. **Mentorship:** Find mentors or mentees; students and aspiring professionals can connect with people already working in the careers they wish to pursue.
3. **Business Partnerships:** Find co-founders, business partners, collaborators and relevant opportunities.
4. **Professional Networking:** Connect professionally around industries, expertise and shared interests.

**CRITICAL INVARIANT: ONE USER ACCOUNT, SEPARATE SPACE PROFILES.** A person can participate in one or multiple spaces with one email/login, but each space has its own opt-in enrollment, profile, visibility, discovery, connections, inbox context and business rules. Being a mentor does not make the person appear in Dating. Being a dating member must not expose their dating profile to people browsing Mentorship. Do not merge or reuse public profile information across spaces without the member's specific opt-in consent. Make this isolation enforceable at database-query, policy, API and UI levels, not just visually.

A user's platform account is distinct from (a) their role within a connection space and (b) their subscription package. These must NOT be represented by the same column.

### 2. Technical approach

**First inspect the current repository before making changes.** If code exists, identify its framework, versions, commands, database, Git status, tests, and which pieces can be retained. Do not overwrite or delete existing work. If the repository is empty, establish a monorepo with these directories:

```
/apps/api                 Laravel modular monolith JSON API + Filament admin
/apps/web                 Next.js App Router + TypeScript + Tailwind public site and authenticated responsive web app
/apps/mobile              Expo React Native + Expo Router + TypeScript Android/iOS app
/packages/contracts       OpenAPI specs and generated typed API clients/types
/packages/design-tokens   Shared brand colours, spacing and typography tokens
/docs                     Requirements, ADRs, screen map, API guide, decisions
/infra                    Local Docker services and development tooling
/AGENTS.md                Short durable instructions for subsequent Codex sessions
/README.md                Developer setup and run commands
/.env.example             Public placeholders ONLY, no secrets
```

Suggested stack, subject to checking current compatibility and what already exists:
- **Backend:** stable, supported Laravel; PHP version supported by the selected release; REST JSON API versioned under `/api/v1`; Laravel Sanctum for mobile API tokens; policies, Form Requests, API Resources, queues, events and feature tests.
- **Native mobile:** stable Expo SDK compatible with selected React Native and Node releases; TypeScript; Expo Router; feature-based structure; Expo SecureStore for native credentials, not AsyncStorage. Prefer one native codebase for Android and iOS.
- **Web:** stable Next.js App Router + React + TypeScript + Tailwind; responsive web/mobile web, SEO for public pages, accessible/private authenticated experiences.
- **Shared types:** generate API clients and types from OpenAPI; share tokens and validations where practical, but do not force reuse of DOM and native UI components.
- **Database:** PostgreSQL with PostGIS extension; indexed foreign keys, constraints, unique pair indexes, UTC timestamptz and geography/region abstractions for privacy-safe distance discovery. Use GiST indexes and ST_DWithin for permitted location filtering; never expose exact coordinates in member APIs.
- **Admin:** Filament, version compatible with the installed Laravel/PHP; separate admin authentication and explicit role-based access.
- **Web and mobile web:** Next.js App Router + React + TypeScript + Tailwind CSS; public index/SEO pages plus authenticated responsive Connect, Explore, Inbox and Profile. All core Dating journeys must work on desktop web and mobile browsers, not only the native app. Public marketing pages may be statically rendered/server rendered; personal routes must never be publicly cached/indexed.
- **Supporting services:** Redis for cache/queue as needed; Laravel Reverb for realtime when justified; Mailpit for dev email; S3-compatible private object storage and CDN for approved static media; observability/analytics, Docker Compose for dev.
- **Testing:** Laravel/Pest or PHPUnit + PostgreSQL integration tests, Next.js React Testing Library/Vitest and Playwright desktop/mobile-web E2E, Expo React Native testing, native build smoke tests, OpenAPI contract generation/verification, accessibility, security and performance checks. CI must run applicable checks.

Do not automatically switch to microservices, GraphQL, Firebase or expensive SaaS providers. A **modular monolith** is our preferred starting architecture. Use proven libraries and pin compatible versions after verifying official docs. If a dependency choice conflicts with the existing repository, explain the trade-off and choose the least disruptive supported option.

### 2A. APPROVED GLOBAL WEB + MOBILE TECH STACK (MANDATORY; replaces conflicting legacy references)

**Core decision:** Build a true web application using **Next.js App Router + React + TypeScript + Tailwind CSS** for all desktop browsers and mobile browsers. Build a separate native **React Native + Expo + TypeScript** app for Android/iOS. Both use ONE shared **Laravel API** and **PostgreSQL/PostGIS** database. Use **Filament** for the separate admin application, Redis/queues and Reverb only where needed, and S3-compatible storage for uploads. This is a modular monolith, not microservices.

**Never** substitute an Expo-only web build for the dedicated Next.js web application, and never treat a mobile-width screenshot as proof the mobile web app works. Do not use MySQL for the new repository. Do not create duplicate matching, entitlement, authorization or billing logic in Next.js or Expo. Never index or CDN-cache authenticated member content.

**Repository structure (one repo, multiple runtimes):**
```
/apps/api                 Laravel API + Filament moderation/admin
/apps/web                 Next.js App Router + React + TypeScript + Tailwind
/apps/mobile              Expo React Native + Expo Router (Android / iOS)
/packages/contracts       OpenAPI schema + generated typed TS API client
/packages/design-tokens   Shared colours, spacing, typography and icon conventions
/docs/architecture        ADRs, API specification, security and deployment
/docs/product             Requirements and route/screen matrix
/infra                    Docker Compose dev PostgreSQL/PostGIS + Mailpit + optional Redis
/.github/workflows        Lint, typecheck, test, scan, build smoke and deployment workflows
/AGENTS.md                Durable instructions for Codex
```
Pin stable, mutually compatible versions after checking installed tooling, current official documentation and lockfile support. Prefer official packages over speculative versions. `/apps/api` manages its own Composer dependencies; the TS apps share a pnpm workspace and versioned contract generator.

**Web surface requirements:**
- `/` public responsive index with clear Dating, Mentorship, Business and Networking propositions; public `/how-it-works`, `/spaces`, `/pricing`, `/safety`, `/help`, `/terms`, `/privacy` (published content only), and SEO metadata, sitemap, robots rules and localisation-ready routes.
- `/register` and `/register/*` multi-step 18+ eligibility, contact verification, choose spaces, professional sector (optional), Dating profile/photo/interests/preference setup, privacy review, publish.
- `/login`, `/forgot-password`, `/reset-password`, verification and authenticated account/session controls.
- Protected `/app/[space]/connect`, `/app/[space]/explore`, `/app/[space]/inbox`, `/app/[space]/profile`, with settings, Likes/matches, profile detail, conversation and filters. On small screens use an accessible 4-tab bottom bar; on desktop adapt to header/sidebar without changing the four destinations.
- All core Dating functions must work on **mobile web without installing** an app, and be tested at 320/375/390/768/1024/1440px. No hover-only controls, unsafe layout overflow or browser back-navigation surprises.
- Public marketing pages may use appropriate server/static rendering and SEO; private member pages are `noindex`, private/no-store, protected server-side and must not leak data into HTML caches, CDNs or search crawlers.

**Authentication:** Browser uses a secure stateful HttpOnly cookie, `Secure`, appropriate `SameSite`, CSRF protection and a documented same-origin reverse-proxy/API strategy supported by Laravel Sanctum. The web client does not persist bearer tokens in localStorage. Expo native uses revocable, scoped API credentials in SecureStore; never share token design with the browser by convenience. Protect sessions and auth flows from enumeration, brute-force and replay.

**Data and search:** PostgreSQL + PostGIS, UTC timestamps, public ULIDs, strong ownership/FK/unique constraints, server-authorized `space_id` scoping, private geography coordinates; region-only public location. For indexed distance queries use `ST_DWithin` with GiST indexes where appropriate. No exact-location exposure; no search-engine dependency until measured need.

**Contracts:** Versioned REST JSON `/api/v1`, OpenAPI, generated TypeScript API clients reused by Next.js and Expo, consistent errors, cursor/keyset pagination when appropriate, idempotency keys and rate limits. Contract tests enforce API/client alignment. All UI retrieves live authorized API data, not hardcoded fake 'production' data.

**Global rollout:** Treat 'global' as **internationalisation-ready and regionally deployable**, not instant compliance or 100% global uptime. i18n foundation (locale-aware copy, RTL readiness, date/time/currency formats), supported-country feature flags, privacy rights, consent versions, content moderation, fraud/spam handling, accessible UX, low-bandwidth performance and regional payment/store restrictions. Initial pilot region selected separately; stage other markets only after compliance/operational review. Do not assert GDPR/POPIA certification without specialist sign-off.

**Billing:** One backend entitlements engine. Web checkout through approved market-capable provider; native Apple/Google billing as required by store rules for digital subscriptions, subject to current country/storefront exceptions and policy review. Signed events/receipts, payment idempotency, cancellation/restoration/refund, currency/tax logic. Real charging stays disabled until explicit approval.

**Deployment and performance:** CDN for public static assets and approved media; managed Next.js hosting; Laravel API + worker/realtime processes; managed PostgreSQL/PostGIS, Redis and S3 object storage. Production/staging separation, secrets, HTTPS, CSP, WAF/rate limits, monitoring, error reporting, backups and tested restore, migrations/rollback and country-level launch flags. Target web Core Web Vitals LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at p75 as proposed release targets, measured on real data. Accessibility target WCAG 2.2 AA for web, native equivalent platform checks. Verify costs before adopting providers.

**Non-negotiable:** Finish Dating on web, mobile web and native before starting the Mentorship feature implementation. Model other spaces and hide them behind feature flags from the beginning. For every milestone run API tests, web typecheck/unit/E2E as applicable, mobile static/component/build checks, cross-space authorization tests, and report actual evidence.

### 3. Design expectations

The app must feel like a polished consumer consumer product across mobile browsers, desktop web and native mobile rather than a generic admin dashboard. Use a calm, modern design system. Initial colour direction (configurable): deep navy `#101A2D`, violet `#6D4CDB`, rose `#E85A88`, mint `#DDF6EE`, off-white `#F7F8FC`, white cards and dark readable text. Rounded cards, clear icons, generous spacing, strong hierarchy, accessible contrast, helpful empty states, friendly microcopy, and a consistent button/input system.

The current working brand name is **Together**, not final. Keep branding in one place so we can rename it later.

**After login, member navigation has exactly four high-level destinations across all clients (desktop may present them as header/sidebar navigation; mobile web and native use bottom tabs):**
- **Connect** — existing connections, Dating matches, Mentorship requests/relationships, Business proposals/partners and Networking connections, with space-specific sections.
- **Explore** — browse relevant profiles/opportunities for the selected space; filters and discovery must respect space boundaries.
- **Inbox** — conversations belonging to the active space only, with an obvious safe way to switch spaces.
- **Profile** — account overview, separate space profiles and visibility, subscription, privacy and settings.

Provide a **space switcher** on the home/header (Dating, Mentorship, Business, Networking), showing only spaces the user has enabled; make it easy to activate an additional space later. If a member switches spaces, the discovery, Connect and Inbox data must switch context and never leak cross-space content. Admin screens use their own web navigation, not the consumer four-tab mobile navigation.

Treat supplied PDF/mobile/Figma designs as reference material ONLY when actually available in the repository under `/docs/design`. Never claim to have inspected files you cannot access. If unavailable, implement from these written requirements with professional, original interface designs. Create corresponding reusable components for Next.js and Expo; share design tokens and domain contracts, not unsafe cross-platform UI abstractions. Include Button, TextField, FormStep, ProfileCard, FilterChip, ScreenHeader, BottomTabs, EmptyState, LoadingState and ErrorState.

### 4. Identity, account and permissions

**Platform roles:** guest, member, moderator, support_agent, admin, super_admin. Access must be enforced server-side. Support and moderation access must be least-privilege and auditable. An admin must not get unrestricted access to private messages by default.

**Space participation roles:** Dating: dating_member; Mentorship: mentor, mentee or both; Business: founder/partner-seeker, collaborator or both; Networking: networker. These are space-specific, not global platform permissions.

**Account lifecycle:** visitor -> pending_verification -> onboarding -> active, with paused, restricted, suspended, banned and closed states, plus clear transition rules. Members must be at least **18 years old across every space in the initial release**. Do not implement minors' accounts or school-age mentorship yet. Validate age on the server; store DOB privately; show derived age only where appropriate. Add email verification, secure password reset, logout, revoke sessions, OTP/email throttling and session expiry. Phone OTP can be a future integration; use provider interfaces, not invented verification or fake production SMS services.

**Multi-step registration:**
1. Welcome/registration method.
2. Email, password, display name and terms/privacy acknowledgment.
3. Contact verification and 18+ eligibility.
4. Select one or more spaces (Dating first available; the other spaces may show "coming soon" until implemented).
5. Optional professional field: sector -> profession -> specialisation; do not force occupational information onto Dating users.
6. Space-specific profile setup, photos (Dating), interests and intentions.
7. Space-specific preferences and privacy/visibility.
8. Review and publish eligible space profile.

Allow draft onboarding and resume on the last completed step. A user must not appear in discovery until the relevant space profile is explicitly published, meets minimum completeness rules and passes applicable review checks. The user may pause one space without affecting others.

### 5. Shared data model: design for all spaces, implement Dating first

Before writing the Dating feature, create extensible migrations and models for:
- `users`, authentication tokens/sessions, account settings, consent records, verification states.
- `roles`, `permissions`, `user_roles` or an appropriately maintained RBAC package.
- `connection_spaces`: seeded immutable slugs `dating`, `mentorship`, `business`, `networking`; enabled/launch status.
- `user_spaces`: user_id, space_id, enrollment status, joined_at, last_active_at; unique(user_id, space_id).
- `space_profiles`: user_id, space_id, public ULID, display name, bio, status (draft/published/paused/under_review), searchable/visible flags, profile completion, timestamps; unique(user_id, space_id) for MVP, with flexible extensions.
- `profile_media`: ownership to a particular `space_profile`, media type, order, moderation state, storage path.
- `interests`, `space_profile_interests`; categories and taxonomies.
- `professional_sectors`, `professions`, `professional_specialisations`, `skills` and appropriate profile associations. Use seeded examples: Technology -> Software Development / Data Analytics / IT Support / Cybersecurity; Engineering -> Electrical / Mechanical / Civil; Healthcare -> Medicine / Nursing / Pharmacy; add Finance, Education, Legal, Creative and Business sectors as examples.
- `subscription_plans`, `plan_entitlements`, `subscriptions` with billing statuses and entitlement evaluation abstractions.
- global safety entities `blocks`, `reports`, `moderation_cases`, privacy/audit records.
- notification preferences and notifications that include **space context** where applicable.

Only create the Dating-specific tables/services as Dating slices begin (do not build all four modules now): dating profiles/preferences, likes, passes, matches, conversations and messages. Include `space_id`/`space_profile_id` consistently and design constraints that prevent cross-space joins or conversations. Prefer constraints, scoped repositories/services and policy checks over developer discipline alone.

**Safety rule:** An account-level block should prevent contact/discovery across spaces, without revealing to the blocker whether the blocked person participates in any other space. Other consent and profile settings remain space-specific. Deleted profiles must no longer appear in discovery. Implement secure file uploads and avoid public unreviewed image exposure.

Use factories/seeders for **clearly marked fictional demo users**, with no real personal data and no copied private user images. Never create live credentials in sample code.

### 6. Dating module — functional scope and user journeys

**Dating is the FIRST space we complete end to end.** Do not start functional Mentorship, Business or Networking implementation before Dating acceptance criteria are met. Their space definitions and empty/coming-soon UI can exist in the foundation.

#### D-01 Dating profile
- Create, edit, preview, publish, pause and delete a dating-specific profile.
- Display name, age (derive privately from DOB), gender identity and discovery preferences where voluntarily provided, city/general location, short bio, relationship intention (e.g., long-term), interests, optional work sector/profession and optional lifestyle answers.
- Upload, reorder and remove profile photos. Suggested minimum for Dating discovery: 3 photos with a clear main photo; make this configurable. Support file format, size limits, moderation state, alt/metadata. No facial recognition assumptions without consent and a real provider.
- Validate required fields and explain profile completion.
- Show whether email is verified; do not show an identity/photo verification badge unless its distinct verification process has been completed.

#### D-02 Discovery and filters
- Return only eligible, published, visible dating profiles (never mentors/business/networking profiles), respecting age, gender preferences, distance/region, mutual preferences where applicable, account status, blocks, previously passed profiles, self-exclusion and moderation restrictions.
- Show a rich Dating ProfileCard with image, first name/age, general location, interests, intention and optional profession when owner chose to share it.
- Include filters: age range, location/radius, gender preference, relationship intention, interests, **professional sector**, **profession**, **specialisation** (premium gating as defined below).
- **Free** can filter broad professional sector (e.g., "Information Technology", "Engineering", "Healthcare"). **Gold/Executive** may filter profession/specialisation (e.g., "Data Analyst" or "Software Engineer"), depending on plan entitlements. A broad-sector filter must genuinely return professionals in its subcategories.
- Never publish exact coordinates or unconsented career details. Implement pagination/cursor pagination, load/empty/error states, no results suggestions, report/block actions.

#### D-03 Likes and matches
- User can Like or Pass an eligible profile, subject to configured allowances.
- A reciprocal Like creates **one** mutual Match transactionally, using a unique unordered pair key (and space scope); retries must be idempotent.
- Likes cannot be sent to oneself, blocked/ineligible users or non-Dating profiles. Pass removes from immediate discovery; rewind is optional/premium later.
- Connect tab in Dating shows matches, likes received (preview based on plan), pending likes and recent activity.
- "It's a Match" screen, notification and match detail.

#### D-04 Chat
- 1:1 text chat opens only for a valid active mutual Dating match.
- Conversations and messages are scoped to `dating` and both participants; verify authorization on **every** read/write. Implement pagination, timestamps, read status, delivery state if practical, empty states and basic moderation tools.
- Unmatch disables further messaging and removes chat from normal active lists while preserving necessary safety records under policy. Block immediately prevents contact.
- Avoid initial photo sharing, voice/video and AI message generation until text chat is secure and tested. Realtime updates can start with sensible polling, then Laravel broadcasting/websockets only when useful.

#### D-05 Safety and privacy
- Report member, block member, unmatch, pause profile, hide from discovery, manage notifications, export/delete request entry points.
- Privacy notices, community guidelines, dating safety reminders before chat, consent and terms versioning.
- Minimise sensitive data and log access to moderation evidence. Follow applicable South African POPIA obligations; flag decisions requiring legal review rather than asserting automatic compliance.
- Rate limit login, OTP, likes, message sending, uploads and profile scraping; protect against enumeration and spam.

#### D-06 Plans and premium entitlements
- Configurable plan names **Free, Gold, Executive**; do NOT hardcode authorization logic based on display names.
- Entitlement keys such as `dating.likes.daily_limit`, `dating.filters.sector`, `dating.filters.specialisation`, `dating.likes.view_received`, `dating.spotlights.weekly_limit`, `dating.rewind.enabled`.
- Proposed development defaults (not approved commercial decisions): Free 20 Likes/day, Gold 100/day, Executive generous fair-use; Free sector search; Gold and Executive specialisation search; matched text chat available to all tiers. Store allowances in seeded configuration/DB and keep them editable via Admin.
- Build plan comparison screen, entitlement evaluation, usage counters and upgrade prompts. Entitlement checks **must happen on the server**; the UI only explains availability.
- Do not charge real money or store payment card details until provider, pricing, renewal/cancellation rules and testing are approved. Provide a clean billing gateway interface and disabled/inert production checkout with a visible "payments not yet enabled" state. You may build an explicitly development-only fake payment adapter for tests, never active in production.
- Prevent subscription gating from overriding blocking, consent, matching rules or safety protections.

### 7. Future space contracts — reserve architecture, do NOT implement yet

**Mentorship:** A profile is mentor / mentee / both. Mentors choose sectors, professions, specialisations, expertise, experience, capacity, availability and topics. Mentees specify goals, current level and learning interests. Discovery shows **only opt-in Mentorship profiles**, with mentor request -> accept/decline -> mentor/mentee connection -> dedicated conversation -> goals and progress -> optional sessions. This is NOT a romantic Like/match workflow. A student may have a separate Dating profile without either space revealing the other.

**Business Partnerships:** Business participant profiles, sector, skills, venture stage, opportunity listings, role sought, region, partnership proposals -> acceptance/rejection -> context-specific conversations. Do not turn Business into Dating discovery.

**Professional Networking:** Career profiles, industries, roles, expertise, connection intentions; invitation -> accept -> professional network connection -> messaging. No automatic public dating or mentorship exposure.

Use neutral `connection_spaces` and shared identity, permissions, taxonomy and billing infrastructure; specific relationship models and rules remain owned by each module. This architecture should permit a future fifth space without rewriting user login.

### 8. Backend design, endpoint examples and constraints

Use versioned REST routes and clear module boundaries; example names are suggestions and can be refined with a documented API contract:

```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
GET    /api/v1/me
PATCH  /api/v1/me
GET    /api/v1/spaces
POST   /api/v1/spaces/{slug}/activate
PATCH  /api/v1/spaces/{slug}/visibility
GET    /api/v1/catalog/professional-sectors
GET    /api/v1/catalog/professions?sector_id=...
GET    /api/v1/catalog/specialisations?profession_id=...
GET    /api/v1/spaces/dating/profile
PUT    /api/v1/spaces/dating/profile
POST   /api/v1/spaces/dating/profile/publish
POST   /api/v1/spaces/dating/profile/photos
GET    /api/v1/spaces/dating/discovery
POST   /api/v1/spaces/dating/likes
POST   /api/v1/spaces/dating/passes
GET    /api/v1/spaces/dating/matches
GET    /api/v1/spaces/dating/conversations
GET    /api/v1/spaces/dating/conversations/{conversation}
POST   /api/v1/spaces/dating/conversations/{conversation}/messages
POST   /api/v1/blocks
POST   /api/v1/reports
GET    /api/v1/plans
GET    /api/v1/me/subscription
```

For APIs, use strict input validation, consistent structured errors, authorization policies, request throttling, pagination and predictable response shapes. Use authenticated actor context from token/session, not trusted client-supplied `user_id`. Never allow clients to choose another person's profile ID as their own. Sensitive account settings should have a separate privacy model. Distinguish 403/404 as needed to avoid exposing protected profile existence.

For user-to-user features enforce rules in transactions and unique DB indexes. Queries for discovery/matching/chat must require correct `space_id` and eligible states. No hardcoded direct SQL concatenating user input. Prevent N+1 queries. Log errors without leaking secrets or message content.

### 9. Screens to design and implement

**Public / authentication (Next.js desktop + mobile web first, with equivalent native routes where applicable):** Landing index; Why the platform; How it works; connection spaces; pricing overview; FAQs; Trust & safety; Register; Login; Password reset; Terms; Privacy.

**Registration steps:** credentials; verification/age; select spaces; professional categories (optional); space profile; photos and interests; preferences; review/publish.

**Logged-in shared shell (web, mobile web and native):** space switcher; Connect tab; Explore tab; Inbox tab; Profile tab; notifications; account security; space visibility; subscription management; deactivate and account deletion requests.

**Dating (web + mobile web + native):** Dating Explore/filters; Profile detail; My Dating profile/edit/photos; Likes received; Matches; Match celebration; Chat list; Conversation; Report/Block; Premium comparison.

**Admin (Filament only, restricted host):** secure access; user search, account status, professional taxonomy management, interest and relationship-intention catalogs, plan and entitlement settings, report moderation/audit and high-level analytics. Do not create fake production data or falsely show real-user metrics.

For every screen include at least loading, empty, success and error states where appropriate, input validation, usable mobile touch targets and accessible labels. Preserve visual consistency. All screens must be connected to real navigation and API-backed state before calling them complete; static demo screens should be explicitly labelled as such.

### 10. Build order — mandatory small milestones

**Milestone 0: Inspect, plan and bootstrap ALL THREE APPLICATIONS (START HERE)**
- Inspect repo and report what exists. If empty, scaffold the proposed monorepo.
- Record architecture decisions in `/docs/architecture.md` and `/docs/decisions/`.
- Create `/docs/product-scope.md`, `/docs/roadmap.md`, `/docs/screen-map.md`, `/docs/data-model.md` and `/AGENTS.md` reflecting this brief.
- Configure backend, web, mobile, PostgreSQL/PostGIS, environment examples, API health endpoint, shared design tokens/contracts and minimal tests for all apps.
- Implement a responsive Next.js marketing/index page plus usable mobile-web registration/login shells and an Expo native app with a welcome/landing screen and navigation shell. Show **four space choices**, with Dating highlighted as the upcoming first working space and the others clearly marked not yet implemented.
- Implement the first database migrations for `users`, `connection_spaces`, `user_spaces` and `space_profiles`, including relationships and unique constraints, with seeders for four spaces.
- Provide local start commands and tests. **STOP AFTER MILESTONE 0**. Do not attempt to finish registration, Dating, Mentorship or billing yet.

**Milestone 1: Account and authentication**
- Registration, login, email verification in development, password reset, safe mobile token storage, logout/revocation, 18+ enforcement, consent, protected navigation; backend policies/tests.

**Milestone 2: Multi-step onboarding and space profiles**
- Space selection, activate/pause, resume onboarding, professional category hierarchy, per-space draft/publish state, photos/interests for Dating; no cross-space leakage.

**Milestone 3: Dating profile and discovery**
- Complete Dating profile web/mobile-web/native UI, API and photos, preference forms, discovery cards, eligibility filters including broad sector filtering, pagination/empty states, privacy controls.

**Milestone 4: Dating Likes, Matches and Connect**
- Likes, passes, transactional mutual match, Connect views on web and native, match notifications, tests and concurrency protections.

**Milestone 5: Dating chat and Inbox**
- Authorized 1:1 conversations for web/mobile web/native, unread/read status, notification patterns, unmatch, block/report, content safety, test coverage.

**Milestone 6: Dating premium and admin**
- Plan entitlements, broad vs detailed professional filtering, configurable allowances, plan comparison and safe billing placeholder, admin moderation and taxonomy screens. Integrate payments only after explicit provider/pricing approval.

**Milestone 7: Dating hardening and completion**
- End-to-end test across desktop web, mobile web and Android/iOS of registration to matching to chat, edge cases, accessibility, error handling, rate limits, privacy assessment, DB performance, onboarding polish and operational runbook. Only then mark Dating complete.

**Milestone 8: Mentorship**
- Implement separate Mentor/Mentee onboarding, search, profiles, requests, acceptance, dedicated mentor inbox, goals and progress. Fully test isolation from Dating.

**Milestone 9: Business Partnerships**
- Profiles, opportunities, partner discovery and proposals, acceptance and messaging. Fully test isolation.

**Milestone 10: Professional Networking**
- Networking profiles, industry discovery, connection invitations, acceptance and conversations; test isolation.

**Milestone 11: Platform polish and release readiness**
- Cross-space switching polish, observability, moderation workflows, deployment, CI/CD, backups, app-store readiness, compliant privacy controls and release checklist.

### 11. Acceptance criteria and non-negotiable tests

At minimum include automated tests demonstrating:
1. A person can create ONE account and enable multiple spaces without creating additional logins.
2. A Dating profile only appears in Dating discovery; mentor-only profiles never appear there.
3. Pausing Dating does not pause Mentorship or Networking.
4. Discovery blocks any user whose Dating profile is not published and active.
5. A second user cannot edit/read protected drafts or messages belonging to another account.
6. Two reciprocal Likes create exactly one Dating Match even on duplicate or concurrent requests.
7. Dating messages cannot be sent before a valid match or after block/unmatch.
8. Global blocking prevents discovery/contact across all spaces without exposing participation elsewhere.
9. Free members can filter by broad professional sector; fine specialisation filtering is server-denied or upgrade-gated until entitlement is active.
10. Switching context on web or native never shows another space's Inbox, Connect data or profile fields.
11. Accounts under 18 cannot activate the platform.
12. Reports, restrictions and moderation decisions generate audit records with appropriate privacy.
13. Token revocation, password reset and rate limits work.
14. Admin routes are inaccessible to normal members.

### 12. Development workflow and Definition of Done

For each milestone:
1. **Inspect** existing code first; don't break previously completed work.
2. **Briefly present the exact slice** you are about to implement, files to change, schema changes and assumptions.
3. **Implement fully** in small, reviewable units: migrations, models, policies, services, API endpoints, responsive Next.js web screens, Expo native screens, validation, empty/error states and tests appropriate to that slice. Prefer end-to-end vertical slices over isolated mockups.
4. Run formatter/linter/typecheck/tests and report exact commands and results. If unable to run a command, state why; never claim tests passed without executing them.
5. Update `README.md`, `AGENTS.md`, change log, API docs and roadmap status. Keep secrets out of Git, migrations reversible and sample data marked as demo.
6. End with: **WHAT WAS BUILT**, **WHAT WORKS**, **TEST RESULTS**, **HOW TO RUN**, **KNOWN LIMITATIONS**, **NEXT MILESTONE**.
7. **STOP and wait for my explicit next instruction.** Never proceed to later phases automatically. Do not scaffold features from future spaces beyond their shared infrastructure.

If you encounter ambiguity, make a reasonable, secure, documented proposal and continue with the current slice; ask me only if a decision would involve real payments, destructive changes to existing work, credentials, external services, compliance sign-off, or a major product change. Avoid placeholders masquerading as complete features. Do not create premature subscription charges, fictitious verification, or fake real-time availability.

### 13. Your very first response/action in this repository

Start with **Milestone 0 only**. Inspect the repository, propose any adjustments to the stack based on what you find, create the actual runnable foundation, migrations, documentation, landing screen and mobile skeleton, run the checks, and report what was done. Do not just describe how you would code it: implement what is feasible now and show the real files and commands. **Do not implement the Dating matching algorithm or any other future-space workflow yet.**

### 14. Multi-client quality and release contract

- Every member story includes three acceptance views: 1) desktop web, 2) mobile web browser (including Safari/Chrome), and 3) native Android/iOS (emulator or device smoke when available). If a native build tool/device is unavailable, report what was not verified explicitly.
- At every milestone preserve deep-link routes, navigation flow, keyboard access, screen-reader text, focus management, safe areas and accessible tap targets. Keep localized text extraction separate from app logic.
- Page data containing profiles, messages, matches, payments and entitlements must be auth-gated and excluded from public server caches, preview embeds and SEO. `robots` and metadata alone are not authorization.
- Use feature flags `dating.enabled`, `mentorship.enabled`, `business.enabled`, `networking.enabled` with Dating first. The product must be truthful in UI about unimplemented features.
- Create a test pair of users with separate Dating and Mentorship profiles in fixtures. Prove that one user's Dating profile/photo/messages cannot be inferred from that person's Mentorship participation through any API or web route.
- Create a country rollout matrix with launch status, locale, currency, terms/privacy version, payment channel and admin/moderation coverage; none are enabled globally by default.
- All sample images and people are explicitly fictional; do not generate fake verified professional badges, testimonials or production metrics.
- When a milestone finishes, update `/docs/roadmap.md`, `/docs/screen-map.md`, `/docs/api.md`, `/docs/architecture/decisions.md`, `/AGENTS.md` and run documented acceptance commands. Never claim 'complete globally' without market-specific sign-offs.

### 15. First action after receiving this prompt

**Perform Milestone 0 only.** Inspect the current repository, create or adapt the shared foundation for Next.js web/mobile web, Expo Android/iOS and Laravel/PostgreSQL/PostGIS, configure API contracts and CI, implement working public index and placeholder-auth entry point plus four space selection cards, build/verify what is possible, report actual results, STOP. Do not implement future milestones until explicitly asked.

## END OF PROMPT
