# Connection Platform — Updated Documentation and Codex Pack v3.0

**Created:** 27 November 2026  
**Status:** Approved architecture direction for planning; business rules and market sign-offs remain draft.

## Contents

- Nine updated `.docx` files (`01` through `09`) preserving the v2.0 product model and expanding web/mobile/global architecture, business rules and tests.
- `Codex_Prompts/Connection_Platform_Codex_Master_Prompt_v3.md` — paste into Codex first.
- `Codex_Prompts/Connection_Platform_Codex_Milestone_Prompts_v3.md` — copy **M0 only** to begin.
- `Codex_Prompts/ADR_001_Architecture_and_Global_Readiness_v3.md` — deployment, architecture and policy decision record.
- `Codex_Prompts/Web_Mobile_Route_and_Screen_Map_v3.md` — route inventory for public/private screens.
- `Codex_Prompts/AGENTS_Starter_v3.md` — seed repository durable development instructions.

## Approved stack for planning

Next.js (responsive web/mobile web) + Expo React Native (Android/iOS) + Laravel API and Filament admin + PostgreSQL/PostGIS + optional Redis/Reverb + private object storage/CDN + CI/monitoring.

## Rollout principle

One account, four private connection spaces. Build full Dating on web/mobile/native first; then complete Mentorship, Business Partnerships and Professional Networking independently. Begin with a pilot country or region, and expand after market-by-market policy, legal, payments, safety and operating sign-off. 'Global-ready' does not mean instant global legal compliance or all regions live.

## Important changes from v2

1. Adds dedicated Next.js client for desktop and mobile web; Expo is native-focused.
2. Standardises PostgreSQL + PostGIS in the documents and Codex prompts; removes MySQL baseline.
3. Adds authenticated-web session security, OpenAPI contract sharing and privacy-safe caching boundaries.
4. Clarifies full four-tab Connect/Explore/Inbox/Profile experience in responsive web and native.
5. Adds localisation, country availability, privacy, moderation, app-store billing, CDN, observability and deployment controls.
6. Reorders delivery: finish Dating end to end across clients, then enable each next space.

The original 9 documents and old prompts remain untouched outside this v3 directory.
