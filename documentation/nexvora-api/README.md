# NEXVORA Clinic API — Runnable Backend Starter

This repository contains an executable NestJS + Prisma + PostgreSQL backend for the first production implementation slice of the single-clinic NEXVORA system.

## Implemented routes

| Method | Endpoint | Permission |
|---|---|---|
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/health` | Public |
| GET | `/api/v1/health/live` | Authenticated |
| GET | `/api/v1/health/ready` | Authenticated |
| POST / GET | `/api/v1/patients` | patients.create / patients.read |
| GET / PATCH | `/api/v1/patients/:id` | patients.read / patients.update |
| POST / GET | `/api/v1/appointments` | appointments.create / appointments.read |
| POST | `/api/v1/visits/walk-in` | visits.create |
| GET | `/api/v1/queue` | queue.read |
| POST | `/api/v1/visits/:id/consultation` | clinical.write |
| POST | `/api/v1/consultations/:id/sign` | clinical.sign |
| POST | `/api/v1/invoices` | billing.create |
| POST | `/api/v1/invoices/:id/issue` | billing.issue |
| POST | `/api/v1/payments` | payments.create |
| GET | `/api/v1/doctors` | doctors.read |
| GET | `/api/v1/medicines` | medicines.read |
| GET | `/api/v1/lab/tests` | lab.catalog.read |
| GET | `/api/v1/audit-logs` | audit.read |

## Run locally

Prerequisites: Node.js 20+, npm, Docker Desktop.

1. Copy `.env.example` to `.env`. Replace all secrets before using beyond local development.
2. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```

3. Install dependencies and generate Prisma Client:

   ```bash
   npm install
   npx prisma generate
   ```

4. Create database tables:

   ```bash
   npx prisma migrate dev --name init
   ```

5. Seed the first Owner/Admin account:

   ```bash
   npm run prisma:seed
   ```

6. Start the API:

   ```bash
   npm run start:dev
   ```

Base URL: `http://localhost:3000/api/v1`

## Login

`POST /api/v1/auth/login`

```json
{
  "email": "admin@clinic.local",
  "password": "ChangeThisPassword123!"
}
```

Use the returned access token:

`Authorization: Bearer <accessToken>`

## Example: create patient

`POST /api/v1/patients`

```json
{
  "firstName": "Aarav",
  "lastName": "Patel",
  "phone": "+919876543210",
  "preferredLanguage": "gu"
}
```

## Important implementation notes

- This is executable source code, not merely an OpenAPI document.
- The current code implements a working first slice: authentication, RBAC guard, patient registration/list/read/update, appointment booking/list, walk-in/queue, consultation/signing, invoice draft/issue, payment allocation, doctors/medicine/lab catalogue reads and audit listing.
- The database schema includes additional core entities to extend next.
- Before public/real-clinic production deployment, add refresh-token rotation and revocation endpoints, MFA, rate limiting, CSRF where cookie auth is used, strict response DTOs, resource-level patient access policies, appointment overlap exclusion/locking, idempotency persistence, full pharmacy and laboratory workflows, refunds, backups, monitoring, and security/load testing.
- The appointment overlap check and sequence generation in this starter are not safe against all concurrent requests. Add PostgreSQL exclusion/locking or sequence-counter design before production use.
- Do not use the sample bootstrap credentials or development secrets in a deployed environment.
- Validate clinical and financial workflows with the clinic and applicable professional/legal requirements.
