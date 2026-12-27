> Atrium is a provisional working name only. Legal, domain and app-store clearance are outstanding.

# Codex Prompt — Implement UI/UX Version 3.1 in phases

You are building **Atrium** (provisional working brand pending clearance), a multi-purpose connection platform using our approved **Option A: isolated connection spaces** design. Do not start from generic dating-app templates. Use the visual design package in this repository as the layout reference.

## Design sources
- `index.html`, `style.css`, `app.js`: clickable visual reference (not the implementation framework).
- `screen_inventory.json`: identifiers, intent and actions for 48 screen concepts.
- `../Design_PDFs/Atrium_v3_1_desktop_complete_layouts.pdf`: desktop designs.
- `../Design_PDFs/Atrium_v3_1_web_complete_layouts.pdf`: mobile-browser designs.
- `../Design_PDFs/Atrium_v3_1_native_complete_layouts.pdf`: Android/iOS design concepts.
- `DESIGN_IMPLEMENTATION_GUIDE_v3.md`: layout and privacy contract.

## Production stack (must follow project v3 architecture)
- Web: Next.js App Router + React + TypeScript + Tailwind CSS, responsive with accessible semantic HTML.
- Native: Expo + React Native + TypeScript, native layout/components; no WebView wrapper.
- Backend: Laravel API, separate Filament admin, PostgreSQL + PostGIS; add Redis/queues/realtime as those features are implemented.
- Authentication: secure web cookie session and supported protected mobile-token pattern; credentials must not be stored in localStorage.
- Design system: shared design tokens (colors, typography, spacing, radii), shared UX behavior and separately implemented web/native UI components.

## Core product invariant
One user account can activate several spaces: Dating, Mentorship, Business Partnerships and Professional Networking. Every space has separate published profiles, discovery indexes, interactions and inbox. The switcher changes the active space. Never expose any person's participation in another space without explicit intentional sharing. Enforce this invariant in Laravel policies and database queries, not only by hiding elements in the UI.

## Development plan — build one slice at a time
**Milestone UI-0: Design system + navigation only**
1. Inventory existing project files; do not overwrite working code.
2. Add colour/typography/spacing tokens and accessible shared components.
3. Create responsive public shell and authenticated shell. For authenticated web: desktop left navigation and mobile bottom tabs (Connect, Explore, Inbox, Profile). For native: safe-area header and bottom tabs.
4. Build independent active-space switcher and space indicator in header.
5. Implement every navigation destination with temporary state, preserving working existing authentication.
6. Deliver automated component tests and screenshots at 390×844 and 1440×900. STOP after UI-0; report what is built and what remains.

**Milestone UI-1: Public website + account and onboarding**
- Main index/landing page; login; password recovery; create account; contact verification; select one or more spaces; professional category hierarchy; dating and mentorship setup; privacy review.
- Keyboard accessibility, field errors, pending network states, secure validation feedback and mobile-web responsiveness.
- Do not publish a space until that space's profile is ready and the member opts in.

**Milestone UI-2: Complete Dating first**
- Dating-specific Connect, Explore, Inbox, Profile management; search and filters; person's profile; Likes, mutual matches, chat; pause/unmatch/block/report; premium entitlement states.
- Bind routes to real authorised API endpoints. Do not implement cross-space chat or any pre-match DMs.
- Add end-to-end tests for active dating profile → discover → Like → reciprocal Like → Match → chat → block/unmatch.

**Milestone UI-3: Mentorship**
- Mentor/mentee/both profile edit; mentor discovery; mentor profile; request; mentor review dashboard; accepted mentorship workspace, goals, milestones and inbox. Requests require explicit acceptance before chat.

**Milestone UI-4: Business Partnerships**
- Independent business profile; opportunity discovery; opportunity detail; partnership proposal; review/accept; business-only inbox.

**Milestone UI-5: Professional Networking**
- Professional profile; field/specialty filters; connection invitation review; accepted contacts; networking-only inbox.

**Milestone UI-6: Global readiness and operational areas**
- Subscription management, accessible safety center, locale/time zone/currency display, notification preferences, offline/empty/error states, performance review and legal/region-specific release gates.
- Admin dashboard and moderation live only in the access-restricted Filament admin portal.

## Rules
- Do not hardcode fictional profile data as production records. Use typed mocks only until API fixtures are ready.
- Reproduce screen structure and spacing from reference PDFs, but use responsive patterns rather than pixel-perfect fixed widths.
- No premium paywall for privacy/safety, blocking or reporting.
- Professional categories support broad Free filtering and additional approved specialised filters for Gold/Executive; keep features in an entitlement service.
- All UI must support loading, empty, error, restricted, rate-limited, offline and success states.
- Run typecheck, lint, tests and build at every milestone. Capture before/after screenshots for mobile and desktop. Stop after the requested milestone and provide file list, tests, unresolved items and next safe step.

## First Codex instruction
**Implement UI-0 only.** Examine the project, the 48-screen design map, and version 3 architecture. Produce the foundational design system and navigation shells for Next.js and Expo, using clear components and test fixtures. Do not build any dating logic yet. Finish with screenshots and a test report.
