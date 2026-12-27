# Initial schema

`users` is the account identity (Laravel starter migration). `connection_spaces` contains stable string IDs, names, availability flag and sort order. `user_spaces` belongs to one account and one space, unique on `(user_id, space_id)`, default draft. `space_profiles` has an independent UUID, a unique `user_space_id`, nullable display/bio, default private visibility and null publication timestamp.

Foreign keys cascade account → membership → profile deletion; space deletion is restricted while memberships exist. Every profile derives its space and owner through its membership, avoiding contradictory duplicated ownership fields. No public profile reads/writes exist. M2 must add scoped policies and API isolation tests before publishing or discovery is built.

PostGIS is enabled by the local database initialization SQL. No location columns or coordinate exposure are introduced in M0. Full state constraints, consent, age eligibility and profile lifecycle come with the related validated workflows.
