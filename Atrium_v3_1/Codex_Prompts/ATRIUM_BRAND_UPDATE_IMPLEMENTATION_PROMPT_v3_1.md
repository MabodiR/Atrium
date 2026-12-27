# Codex Task: Adopt Atrium provisional working brand safely (M0-BRANDING)

You are continuing the existing **multi-purpose connection platform** project. The product owner selected **Atrium** as the **provisional working brand**. This is not a trademark or domain clearance and is not permission to publish publicly.

## First inspect the repository

1. Inspect existing project structure, current development stage, pages, API, mobile shell, i18n, app metadata and configuration.
2. Do not overwrite working implementations, migrations, secrets, environment files or installed dependencies.
3. Compare current files against `ATRIUM_BRAND_AND_PRODUCT_DECISION_v3_1.md` and `UI_Prototype/` visual references before editing.

## Make these changes

- Introduce a typed central brand configuration with: `productName = Atrium`, `tagline = Where Connections Create Possibilities.`, `shortTagline = Connect. Grow. Reach Higher.`, and a descriptive `legalStatus = provisional`. If a configuration system already exists, extend it instead of duplicating it.
- Ensure Next.js responsive web and Expo mobile can obtain the same **safe public** branding values using their established build-time/environment configuration. Do not expose server secrets.
- Replace old temporary product UI labels such as `together.` in public landing, login, onboarding, Connect, Explore, Inbox, Profile, Dating, Mentorship, Business and Networking views; retain neutral API resource names and DB table names.
- Apply accessible branding: Midnight Navy `#14213D`, Atrium Violet `#7056D8`, Cloud White `#F7F8FC`, Dating Rose `#E25B82`, Mentorship Teal `#289D8B`, Business Gold `#D79A41`, Network Blue `#5C87C9`, Slate `#64748B`. Preserve readable contrast, focus states and reduced-motion settings. Never use colour alone for space identity.
- Provide per-platform design tokens and update marketing SEO titles/description, splash-screen text, accessible labels, e-mail templates and notification display names where applicable. Use existing approved imagery; **do not invent legal URLs, app-store IDs, support addresses or trademark symbols**.
- Store launch domain, bundle identifiers, app name, e-mail sender and logo assets in config and leave unresolved values flagged with `TODO: BRAND_CLEARANCE`. Do not rename mobile bundle IDs or payment merchant accounts until approval and migration planning.
- Keep Option A: one account with independently activated Dating, Mentorship, Business and Professional Networking profiles, discoverability, connections and conversations. Enforce isolation in API policies and queries.
- Support reusable branding so a legal name change only requires new configuration and assets, not database migrations or business-rule rewrites.

## Required tests and evidence

1. Run relevant existing unit, lint, typecheck, API, and build checks. If a toolchain is unavailable, report exactly which check was not run.
2. Capture screenshot previews of public landing, login, onboarding space selection, Connect, Explore, Inbox and Profile at `390x844` and `1440x900` where the client exists.
3. Check no visible old placeholder brand names remain. Ensure no private cross-space profile details appear on unrelated screens.
4. Document files changed, commands executed, failures, and outstanding trademark/domain approvals.

## Stop boundary

Do **not** implement new Dating/Mentorship/Business/Networking features as part of this brand task. Stop after the brand migration and validation, then request review of the diff. Continue to the project's Milestone 0 or next incomplete milestone only after the branding task is reviewed.
