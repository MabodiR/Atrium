# ATRIUM — BRAND & PRODUCT DECISION (v3.1)

**Working name:** Atrium (provisional; not cleared for legal use)  
**Date:** 27 November 2026  
**Core tagline:** Where Connections Create Possibilities.  
**Short campaign line:** Connect. Grow. Reach Higher.  
**Product model:** One account, four separate purpose-driven connection spaces.  

## Positioning

Atrium is a purpose-led connection platform that helps adults form meaningful personal and professional relationships across Dating, Mentorship, Business Partnerships, and Professional Networking. The identity signifies an open central place where people gather, without combining their separate purposes or revealing their memberships across spaces.

## Product names

- Atrium Dating — mutual Likes and consensual matches.
- Atrium Mentorship — mentor/mentee requests, goals and progress.
- Atrium Business — partnership opportunities and proposals.
- Atrium Network — professional connections and invites.

## Proposed visual system

| Token | HEX | Use |
|---|---|---|
| Midnight Navy | #14213D | Brand headings, dark surfaces |
| Atrium Violet | #7056D8 | Primary CTA, selected navigation |
| Cloud White | #F7F8FC | Main page backgrounds |
| Dating Rose | #E25B82 | Dating accents |
| Mentorship Teal | #289D8B | Mentorship accents |
| Business Gold | #D79A41 | Business accents |
| Network Blue | #5C87C9 | Networking accents |
| Slate | #64748B | Secondary text |

Use accessible contrast and do not communicate space identity solely through colour. Proposed typography is Inter for product UI; final logo and distinctive icon require design approval.

## Legal and operational gates

**Do not assume Atrium is available or owned.** Public-search evidence of closely related uses has been identified previously, including social/community and business-networking products, so complete a professional similarity-based trademark clearance before commercial use. Check CIPC (South Africa), WIPO and relevant national registries; confirm company-name and domain registrability and app-store conflicts. The `.example` domain in prototype URLs is strictly illustrative. Do not print unverified domains on customer-facing release materials.

## Engineering naming rule

Keep the customer-facing name in a central `brand.ts` / brand configuration shared by Next.js and Expo. Keep Laravel e-mail templates and Filament labels configurable. Internal API paths, data entities, DB tables and space IDs must **not** use the brand name; use neutral identifiers. Include a feature flag for hiding unlaunched spaces in a country. Never leak Dating membership to Mentorship or other spaces.

## Development order

1. Platform foundations (auth, profile isolation, responsive design system).
2. Complete Dating across web, mobile web and Android/iOS.
3. Mentorship; then Business Partnerships; then Networking.
4. Country-by-country launch approval, payments, moderation and support.

## Sign-off

- Product-brand preference: Atrium — **selected as provisional name**.
- Trademark: **PENDING**.
- Domain: **PENDING**.
- Final identity approval: **PENDING**.
- Architecture and four-space product model: retained from v3.0.
