# Firestore Security Specification

## 1. Data Invariants
1. Only verified owner administrators (`request.auth.token.email_verified == true` and verified owner email or `/admins/{uid}` record) may create, update, or delete any storefront data (`site_config`, `services`, `gallery`, `barbers`, `testimonials`).
2. Public visitors may only read `site_config/main`, visible `services` (`visible == true`), `gallery` (`sortOrder >= 0`), `barbers` (`sortOrder >= 0`), and `testimonials` (`rating >= 1 && rating <= 5`).
3. Hidden services (`visible == false`) cannot be queried or read by non-admin users.
4. All document IDs must satisfy `^[a-zA-Z0-9_\-]+$` with length `1..128`.
5. All `updatedAt` and `createdAt` timestamps must strictly equal `request.time`.
6. No arbitrary shadow fields are allowed on any document (`hasAll` + `hasOnly` + `affectedKeys().hasOnly(...)`).
7. Every string field is strictly bounded in length (`<= 700000` for image URLs/data URLs, `<= 1200` for prose, `<= 120` for titles).

## 2. The "Dirty Dozen" Attack Payloads
1. Unauthenticated write to `/site_config/main` attempting to hijack `whatsappNumber`.
2. Signed-in non-admin user attempting to update `/services/service-1` price to `0`.
3. Spoofed admin email with `email_verified: false` attempting to write `/site_config/main`.
4. Shadow field injection (`{ ..., "isAdmin": true }`) on `/services/service-1` by an authenticated user.
5. Unauthenticated `list` query on `/services` without `where('visible', '==', true)` attempting to read hidden services.
6. Client-forged `updatedAt` timestamp (e.g., `new Date('2020-01-01')`) instead of `serverTimestamp()`.
7. Oversized `businessName` (> 120 chars) attempting storage exhaustion.
8. Invalid path variable ID (`"../admin/hack"`) on `/services/{serviceId}`.
9. Non-numeric or negative `priceGhs: -50` on `/services/service-1`.
10. Out-of-range `rating: 99` on `/testimonials/t-1`.
11. Unauthenticated read or list on `/admins/{adminId}`.
12. Non-owner attempting to write `/admins/{uid}` to escalate privileges.
