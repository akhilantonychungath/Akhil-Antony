# Security Specification — Portfolio Leads & Admin Access

## 1. Data Invariants

1. **Exclusive Admin Read/List/Update/Delete**: Only a Firebase-authenticated Google user whose verified email (`request.auth.token.email_verified == true`) matches `akhilantonychungath@gmail.com` (case-insensitive) may read (`get` or `list`), update, or delete any document in `/leads/{leadId}`.
2. **Public Write-Only Lead Submission**: Portfolio visitors (authenticated or unauthenticated) may only `create` documents in `/leads/{leadId}` with a valid document ID (`^[a-zA-Z0-9_-]{1,128}$`). Visitors can never read back, list, update, or delete leads.
3. **Strict Initial State on Create**: Newly created leads must have `status == 'new'`, `notes == ''`, `createdAt == request.time`, and `updatedAt == request.time`.
4. **Strict Schema & Bounds (No Shadow Fields / Resource Exhaustion)**: Every lead document must contain all required fields and ONLY allowlisted fields (`name`, `email`, `phone`, `subject`, `message`, `source`, `status`, `notes`, `createdAt`, `updatedAt`, optional `chatTranscript`, optional `createdAtMs`), with strict type and length limits matching `firebase-blueprint.json`.
5. **Immutable Visitor Fields on Update**: When the admin updates a lead, ONLY `status`, `notes`, and `updatedAt` may change (`updatedAt == request.time`). Visitor-submitted fields (`name`, `email`, `phone`, `subject`, `message`, `source`, `chatTranscript`, `createdAt`, `createdAtMs`) are immutable.
6. **Default-Deny Catch-All**: All other collections and subcollections are denied by default (`match /{document=**} { allow read, write: if false; }`).

---

## 2. The "Dirty Dozen" Adversarial Payloads

All 12 payloads below MUST evaluate to `PERMISSION_DENIED`:

1. **Unauthenticated List (PII Scraping)**: Anonymous user attempts `list /leads`.
2. **Non-Admin Gmail Read (PII Blanket Attack)**: Authenticated user `otheruser@gmail.com` (`email_verified: true`) attempts `get /leads/lead-1`.
3. **Email Spoofing Attack (Unverified Admin Email)**: Authenticated user with `email: 'akhilantonychungath@gmail.com'` and `email_verified: false` attempts `list /leads`.
4. **Shadow Field Injection on Create**: Visitor creates a lead including an extra ghost field `{ "isAdmin": true }` or `{ "isVerified": true }`.
5. **Initial Status Tampering on Create**: Visitor creates a lead with `status: "qualified"` instead of `"new"`.
6. **Admin Notes Injection on Create**: Visitor creates a lead with non-empty `notes: "Pre-approved"`.
7. **Timestamp Spoofing on Create**: Visitor creates a lead with a backdated `createdAt` not equal to `request.time`.
8. **ID Poisoning on Create**: Visitor attempts to create `/leads/bad$id!!` or an ID exceeding 128 characters.
9. **Resource Exhaustion (Value Poisoning) on Create**: Visitor submits a `message` of 6,000 characters (exceeds 5,000 max) or invalid email `"not-an-email"`.
10. **Non-Admin Update Attempt**: Authenticated user `otheruser@gmail.com` attempts to update `status` on `/leads/lead-1`.
11. **Immutable Field Mutation on Update**: Verified admin attempts to overwrite visitor's `email` or `createdAt` during an update.
12. **Value Poisoning on Update & Unauthorized Delete**: Verified admin attempts to set `status: "invalid_status"` or non-admin attempts `delete /leads/lead-1`.
