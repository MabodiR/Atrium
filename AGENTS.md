# Atrium development

- Read docs/architecture.md, docs/product-scope.md, docs/roadmap.md and docs/data-model.md before coding. Original requirements and visual references remain in Atrium_v3_1/.
- Implement only the requested milestone. Stop after M0 until instructed. Finish Dating across web/mobile web/native before other spaces.
- Laravel is the sole business-rule authority. PostgreSQL/PostGIS only; never substitute MySQL or SQLite for integration tests.
- Clients: Next.js responsive web and Expo React Native. Share contracts/tokens, not DOM components or private member state.
- One account, separate space memberships/profiles/discovery/inboxes. Private by default. No member endpoints until authentication and authorization exist.
- Web: HttpOnly cookies and CSRF in M1; native: revocable tokens in SecureStore. No localStorage credentials.
- Adults 18+ only. No payments, invented verification, fake production metrics or public release during M0.
- Run npm run contracts, npm run typecheck, npm run lint, npm test, npm run build; API: vendor/bin/pint --test and php artisan test against disposable PostgreSQL test database.
- Preserve source design packs. Never expose .env keys. Update docs and report actual checks and limitations.
