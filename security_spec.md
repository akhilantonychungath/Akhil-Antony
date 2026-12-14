# Security Specification — Portfolio Leads & Admin Login Audit

## 1. Data Invariants

### `/leads/{leadId}`
1. **Exclusive Admin Read/List/Update/Delete**: Only a Firebase-authenticated Google user whose verified email (`request.auth.token.email_verified == true`) matches `akhilantonychungath@gmail.com` (case-insensitive) may read (`get` or `list`), update, or delete any document in `/leads/{leadId}`.
2. **Public Write-Only Lead Submission**: Portfolio visitors may only `create` documents in `/leads/{leadId}` with a valid document ID (`^[a-zA-Z0-9_-]{1,128}$`), initial `status == 'new'`, empty `notes == ''`, and server timestamps.
3. **Immutable Visitor Fields on Update**: When the admin updates a lead, ONLY `status`, `notes`, and `updatedAt` may change (`updatedAt == request.time`).

### `/login_attempts/{attemptId}`
4. **Self-Bound Create Only**: Any authenticated user (`request.auth != null`) may create a login attempt document ONLY if:
   - `attemptId` passes `isValidId(attemptId)`
   - `uid == request.auth.uid`
   - `email.lower() == request.auth.token.email.lower()`
   - `emailVerified == (request.auth.token.email_verified == true)`
   - `authorized == isAdmin()` (prevents unauthorized users from spoofing `authorized: true`)
   - `attemptedAt == request.time`
   - All fields match strict schema, type, and length limits with zero shadow fields.
5. **Exclusive Admin Read/List/Delete & Strict Immutability**: Only the verified admin Gmail (`akhilantonychungath@gmail.com`) may `get`, `list`, or `delete` documents in `/login_attempts/{attemptId}`. Updates are forbidden for everyone (`allow update: if false;`) to preserve audit trail integrity.
6. **Default-Deny Catch-All**: All other collections and subcollections are denied by default (`match /{document=**} { allow read, write: if false; }`).

---

## 2. The "Dirty Dozen" Adversarial Payloads

All 12 payloads below MUST evaluate to `PERMISSION_DENIED`:

1. **Unauthenticated List on `/leads` (PII Scraping)**: Anonymous user attempts `list /leads`.
2. **Non-Admin Gmail Read on `/leads/{leadId}`**: Authenticated user `attacker@gmail.com` attempts `get /leads/lead-1`.
3. **Email Spoofing Attack (Unverified Admin Email)**: Authenticated user with `email: 'akhilantonychungath@gmail.com'` and `email_verified: false` attempts `list /leads` or `list /login_attempts`.
4. **Shadow Field Injection on `/leads` Create**: Visitor creates a lead including ghost field `{ "isVerified": true }`.
5. **Initial Status / Notes Tampering on `/leads` Create**: Visitor creates a lead with `status: "qualified"` or non-empty `notes`.
6. **Immutable Field Mutation on `/leads` Update**: Admin attempts to overwrite visitor's `email` or `createdAt`.
7. **Unauthenticated Create on `/login_attempts`**: Unauthenticated caller attempts to inject fake login records.
8. **Identity Spoofing on `/login_attempts` Create**: Authenticated `uid-other` attempts to create a login attempt with `uid: "uid-victim"` or another user's email.
9. **Authorization Spoofing on `/login_attempts` Create**: Non-admin authenticated user attempts to create a login attempt with `authorized: true`.
10. **Non-Admin List/Get on `/login_attempts` (PII Leak)**: Authenticated non-admin attempts `list /login_attempts` or `get /login_attempts/att-1`.
11. **Audit Log Tampering (Update) on `/login_attempts`**: Anyone (including admin or creator) attempts `update /login_attempts/att-1`.
12. **Resource Exhaustion / Shadow Field on `/login_attempts` Create**: Authenticated user submits `userAgent` > 500 chars or extra ghost field `{ "role": "admin" }`, or non-admin attempts `delete /login_attempts/att-1`.
