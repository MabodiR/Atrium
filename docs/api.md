# API foundation

OpenAPI source: packages/contracts/openapi.yaml. Generate types with `npm run contracts`; imports use `@atrium/contracts`. The shared createApiClient factory uses generated response definitions, accepts a versioned base URL and injected fetch, disables response caching and rejects non-2xx responses. Clients begin consuming account data in M1.

- `GET /api/v1/health`: 200 `{status:"ok",version:"0.1.0"}` without DB access; no readiness claim.
- `GET /api/v1/spaces`: 200 `{data:[{id,name,enabled}]}` ordered by sort_order; requires migrated/seeded PostgreSQL. Never returns memberships or profiles.
- No private member endpoints, auth, chat or payment interfaces in M0.

M1 will introduce same-origin browser API routing, secure HttpOnly session cookies/CSRF and native revocable tokens in SecureStore. Cross-origin wildcard credential access is not configured.
