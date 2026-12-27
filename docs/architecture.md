# Architecture

Read architecture/ADR-001.md for decisions. Laravel is the modular API authority, Next.js serves responsive browser clients, Expo serves native Android/iOS, and PostgreSQL/PostGIS persists state. Clients never access the database directly.

M0 API routes expose only liveness and the public connection-space catalog. No private/member routes exist. Health is database-independent and is not a readiness claim. DB connectivity is verified separately through migrations/integration tests.

Database defaults keep profiles private/unpublished. Each account-space pair is unique and owns at most one independently identified profile. Full policy enforcement, adult eligibility, country rollout configuration, auth/session revocation and consent arrive in M1/M2 before member APIs are exposed.

Brand and colors are shared via packages/design-tokens; Laravel labels are config-driven. Internal identifiers stay neutral. Public deployment, billing, realtime, queues, Redis, mail delivery and object storage are deferred until needed.
