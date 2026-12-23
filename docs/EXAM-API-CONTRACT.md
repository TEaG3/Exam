# TEaG3 Exam API contract (v1)

This document defines the minimum backend contract required before real exams can be opened.

## 1. Health

`GET /api/health`

Response:
```json
{ "ok": true, "service": "teag3-exam-api", "version": "1" }
```

## 2. Authentication

`POST /api/auth/login`

Request:
```json
{ "username": "student-id", "password": "user-entered-password" }
```

Success:
```json
{
  "accessToken": "short-lived-random-token",
  "role": "student",
  "displayName": "Student",
  "examTitle": "Discrete-Time Signals",
  "examUrl": "https://exam-provider.example/session/..."
}
```

The example URL is illustrative only. Production URLs must be generated or selected by the trusted backend and restricted to an administrator-managed HTTPS allowlist.

## 3. Mandatory backend controls

- Store passwords with Argon2id (or an appropriately configured modern password hash); never store plaintext or reversible passwords.
- Use server-side role assignments. Never accept role, student identity, grade, exam ownership, or permissions from client-supplied metadata.
- Use short-lived access tokens, rotation/revocation, secure transport, and server-side session invalidation.
- Apply per-account and per-IP rate limits, progressive delays, generic login errors, and audit failed/successful login events.
- Restrict CORS to the exact deployed Pages origin.
- Validate all input server-side and return non-sensitive errors.
- Enforce exam availability windows, attempt limits, ownership, and submission deadlines on the server.
- Save answers and final submissions transactionally with server timestamps and idempotency keys.
- Keep audit events append-only and restrict access to teachers/admins.
- Never put service-role keys or backend secrets in Vite `VITE_*` variables or the Git repository.

## 4. Proctoring and privacy

The browser camera preview in the web client is a local permission/readiness check only. It does not record, transmit, or monitor a student. Real proctoring requires an explicitly selected provider or a separately implemented secure service. Before recording, publish the purpose, legal basis/consent, retention period, access controls, and deletion process. Do not claim continuous monitoring unless the provider confirms it.

## 5. Static hosting boundary

GitHub Pages serves the frontend only. It cannot securely authenticate users, keep secrets, store exam answers, enforce attempt limits, or provide trusted grading/audit records. Configure `VITE_EXAM_API_URL` as a GitHub Actions repository variable only after deploying the API over HTTPS.
