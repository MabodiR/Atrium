> Atrium is a provisional working name only. Legal, domain and app-store clearance are outstanding.

# Atrium — UI/UX Design Contract v3.1

**Status:** Conceptual layouts ready for design review; not production code.  
**Architecture:** Next.js web, React Native/Expo native mobile, Laravel API, PostgreSQL/PostGIS, Filament administration.

## Platforms
- Desktop web: sidebar, top utility/search bar, cards, two-column detail and side-by-side conversation view.
- Mobile web: responsive single-column layout and mobile browser chrome; accessible bottom navigation on authenticated pages.
- Android/iOS: native-app presentation, safe-area treatment, bottom tabs and touch-friendly actions. Implement actual native controls in Expo; HTML mockups are design reference only.

## Main navigation contract
- Connect: relationship-specific requests, accepted connections, mutual likes and dashboard activities.
- Explore: discover profiles only within active space; filters apply to that space.
- Inbox: explicit conversation-space filter and independent message histories; never merge conversations across spaces.
- Profile: central account with four independent profile publication, pause and privacy controls.
- Space switcher: Dating, Mentorship, Business Partnerships, Networking.

## Onboarding
Welcome → Create account → Verify contact → Select spaces (multiple opt-ins) → Professional taxonomy → Space-specific profile creation → Privacy review → Activate.

## Space-specific actions
- Dating: mutual Likes → Match → chat. No pre-match messages by default.
- Mentorship: mentor / mentee / both → request → review/accept → private mentoring workspace and chat.
- Business: opportunity → proposal → accept → collaboration conversation.
- Networking: professional profile → invitation → accept → professional conversation.

## Package entitlements
Free supports broad industry filters. Premium may unlock profession/specialisation and advanced filtering, plus approved expanded usage. Prices and numeric limits remain TBD and should be feature-configurable, not hard-coded into UI.

## Safety/consent
18+ for Dating. No implied cross-space disclosures; enforce isolation server-side on all object reads/writes. Profile reporting, blocking and moderation must be accessible without premium payment. Never expose exact DOB, precise location or contact information on public profiles.

## Global/readiness
Localisation, currency display, time zones, accessible navigation, RTL feasibility, slow-network states, international phone validation, POPIA/GDPR review and regional payment compliance are requirements. Global operation is not guaranteed by stack alone; country readiness is a release gate.

## Implementation notes
1. Build shared account/identity and space isolation in Laravel first.
2. Build responsive web components in Next.js using design tokens from `style.css`, then native components using the same tokens (not HTML inside a WebView).
3. Build and test Dating end-to-end before Mentorship, Business, and Networking.
4. Implement loading, empty, error, forbidden, offline, rate-limit and success states for each route.
5. Use semantic names and route mappings from `screen_inventory.json`; replace sample content with API-bound records.
6. Design placeholder brand `Atrium` is not an approved product name.
7. Desktop admin (`admin`, `moderation`) is a Filament-only reference, not a member-accessible mobile page.

## Deliverables
- 3 complete screen PDFs (desktop web, mobile web, native mobile).
- 48-screen browser-readable prototype under `index.html` / `style.css` / `app.js`.
- `screen_inventory.json` includes screen IDs, groups, purposes and actions.
- High-level PNG preview contact sheets in `previews`.

**Prototype limitations:** This is a design reference with clickable navigation links. Inputs, chat, payments, verification, matching and API actions are mock data and not functional implementations.
