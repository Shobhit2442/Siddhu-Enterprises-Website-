# Siddhu Enterprises — Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Baseline**: Every path not explicitly matched is denied for both read and write.
2. **PII Isolation on Inquiries**: `/inquiries/{inquiryId}` stores caller contact details (`name`, `phone`, `email`, `organization`). No unauthenticated visitor or non-admin authenticated user may `get`, `list`, `update`, or `delete` any inquiry document.
3. **Public Submission Integrity**: Public visitors may `create` an inquiry only with valid document ID format, strictly bounded fields (`hasAll` + `hasOnly`), initial `status == "New"`, empty `adminNotes == ""`, and server timestamps (`createdAt == request.time`, `updatedAt == request.time`).
4. **Verified Admin Exclusivity**: Creating, updating, or deleting `/projects`, `/financials`, `/registrations`, and managing `/inquiries` or `/admins` requires an authenticated user with `request.auth.token.email_verified == true` who is either a bootstrapped admin email or listed in `/admins/{uid}`.
5. **Temporal & Schema Integrity**: Every write passes a standalone `isValid[Entity](incoming())` helper verifying exact key allowlists, strict data types, string length caps, regex patterns, immutable `createdAt`, and server `request.time`.

## 2. The "Dirty Dozen" Attack Payloads
1. **PII Blanket Read Attack**: Unauthenticated or non-admin user runs `getDocs(collection(db, 'inquiries'))` -> **MUST BE DENIED**.
2. **PII Single-Doc Get Attack**: Non-admin authenticated user runs `getDoc(doc(db, 'inquiries', 'inq_1'))` -> **MUST BE DENIED**.
3. **Shadow Field Injection on Inquiry**: Visitor submits an inquiry with extra ghost field `isVerified: true` -> **MUST BE DENIED** (`hasOnly` check).
4. **Status Forgery on Inquiry Create**: Visitor submits an inquiry with `status: "Quoted"` or non-empty `adminNotes: "Approved"` -> **MUST BE DENIED**.
5. **Backdated Timestamp Attack**: Visitor submits an inquiry with client-forged `createdAt` instead of `request.time` -> **MUST BE DENIED**.
6. **ID Poisoning Attack**: Attacker creates `/inquiries/../../invalid$id` or a 200-char document ID -> **MUST BE DENIED** (`isValidId`).
7. **Denial-of-Wallet Oversized Message**: Visitor submits an inquiry with a 5,000-character `message` -> **MUST BE DENIED** (`size() <= 1500`).
8. **Email Spoofing Attack (Unverified Email)**: Attacker with admin email string but `email_verified: false` tries to create a project -> **MUST BE DENIED**.
9. **Unauthorized Portfolio Tampering**: Signed-in non-admin tries to `create` or `delete` `/projects/proj_1` -> **MUST BE DENIED**.
10. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempts to write `/admins/{theirUid}` -> **MUST BE DENIED**.
11. **Value Poisoning on Update**: Admin attempts to update `/financials/fy_2020` with `turnoverLakhs: "invalid"` or negative value -> **MUST BE DENIED** (`isValidFinancialRecord`).
12. **Immutable Field Overwrite**: Admin attempts to alter `createdAt` during an inquiry status update -> **MUST BE DENIED** (`incoming().createdAt == existing().createdAt`).
