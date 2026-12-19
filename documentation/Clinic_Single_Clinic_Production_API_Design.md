# NEXVORA — General Clinic Automation System
# Complete API Design (Single-Clinic)

**REST API · OpenAPI 3.1 · NestJS · TypeScript · PostgreSQL · Prisma**
**Base path:** `/api/v1` · **Timezone:** `Asia/Kolkata` · **Currency:** INR

> Production-oriented API contract baseline. Validate workflows with clinic stakeholders and complete strict DTO/response schemas, automated tests, security review and load testing before deployment.

## 1. Architecture
- Single clinic and one operational database; no tenant or branch IDs.
- NestJS modular monolith. Each module owns controllers, DTOs, services, policies, repositories and tests.
- REST resource naming, UUID identifiers, camelCase JSON and RFC 3339 timestamps.
- PostgreSQL NUMERIC for money; serialize decimal values as strings to avoid floating-point loss.
- Return explicit DTOs, never raw Prisma/database records.
- State transitions use action endpoints; issued clinical/financial records are not silently edited.

## 2. Authentication & authorization
- Short-lived access token (5–10 minutes recommended) plus rotating refresh token.
- Browser refresh token in Secure, HttpOnly, SameSite cookie with CSRF protection. Never store refresh tokens in localStorage.
- Hash refresh/reset tokens at rest; detect token reuse and revoke token family/session.
- Argon2id password hashing, MFA for privileged accounts, login throttling and generic auth errors.
- Enforce RBAC and resource-level authorization server-side on every request. UI visibility is not authorization.
- Derive actor fields from authenticated principal, never trust client-supplied `createdBy`, `signedBy`, or `approvedBy`.
- Audit sensitive patient reads, exports, clinical sign/amend, lab release, refunds, invoice voids, role changes and stock adjustments.

### Recommended roles
| Role | Typical permissions |
|---|---|
| Owner/Admin | Clinic settings, access management, all authorized modules and reports |
| Doctor | Assigned patients, appointments, EMR, diagnosis, prescriptions, lab orders/sign-off |
| Receptionist | Patient registration, appointments, check-in and queue |
| Pharmacist | Medicine catalogue, stock, purchases, pharmacy sales/returns |
| Lab Technician | Lab orders, samples and result entry; verification only if granted |
| Cashier/Accountant | Invoices, payments, refunds and expenses within granted limits |
| Patient | Separate constrained portal identity; not a staff role |

## 3. HTTP contract
Success: `{"data":{"id":"uuid"},"requestId":"uuid"}`

Paginated: `{"data":[],"meta":{"page":1,"pageSize":20,"totalItems":100,"totalPages":5},"requestId":"uuid"}`

Error: `{"error":{"code":"VALIDATION_ERROR","message":"Invalid request"},"requestId":"uuid"}`

| Status | Meaning |
|---|---|
| 200 | Successful read/update/action |
| 201 | Resource created |
| 202 | Async job accepted |
| 204 | Successful archive/delete without body |
| 400 | DTO validation/business input error |
| 401 / 403 | Unauthenticated / forbidden |
| 404 | Not found or intentionally concealed |
| 409 | State conflict, duplicate, schedule conflict, insufficient stock |
| 422 | Optional semantic-validation convention |
| 429 | Rate limited |
| 500 / 503 | Unexpected error / dependency unavailable |

Pagination uses `page=1`, `pageSize=20` (max 100); stable sorting and allowlisted filters. Use `from` inclusive and `to` exclusive. Headers: `Authorization`, `X-Request-Id`, `Idempotency-Key` for retryable writes, optional `If-Match` for optimistic concurrency.

## 4. Endpoint catalogue — 159 endpoints

### Authentication

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `POST` | `/auth/login` | `public` | Authenticate user |
| `POST` | `/auth/refresh` | `public` | Rotate refresh token |
| `POST` | `/auth/logout` | `authenticated` | Revoke current session |
| `POST` | `/auth/logout-all` | `authenticated` | Revoke all sessions |
| `POST` | `/auth/forgot-password` | `public` | Request password reset |
| `POST` | `/auth/reset-password` | `public` | Reset password |
| `POST` | `/auth/change-password` | `authenticated` | Change password |
| `GET` | `/auth/me` | `authenticated` | Get current user and permissions |
| `GET` | `/auth/sessions` | `authenticated` | List sessions |
| `DELETE` | `/auth/sessions/{sessionId}` | `authenticated` | Revoke session |

### Access Control

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/users` | `users.read` | List users |
| `POST` | `/users` | `users.create` | Create user |
| `GET` | `/users/{userId}` | `users.read` | Get user |
| `PATCH` | `/users/{userId}` | `users.update` | Update user |
| `POST` | `/users/{userId}/roles` | `access.manage` | Assign roles |
| `GET` | `/roles` | `access.read` | List roles |
| `POST` | `/roles` | `access.manage` | Create role |
| `PATCH` | `/roles/{roleId}` | `access.manage` | Update role |
| `GET` | `/permissions` | `access.read` | List permissions |
| `PUT` | `/roles/{roleId}/permissions` | `access.manage` | Replace role permissions |

### Clinic Settings

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/clinic/profile` | `settings.read` | Get clinic profile |
| `PATCH` | `/clinic/profile` | `settings.manage` | Update clinic profile |
| `GET` | `/clinic/settings` | `settings.read` | List settings |
| `PUT` | `/clinic/settings/{key}` | `settings.manage` | Upsert setting |
| `GET` | `/services` | `services.read` | List services |
| `POST` | `/services` | `services.manage` | Create service |
| `GET` | `/services/{serviceId}` | `services.read` | Get service |
| `PATCH` | `/services/{serviceId}` | `services.manage` | Update service |

### Staff & Doctors

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/staff` | `staff.read` | List staff |
| `POST` | `/staff` | `staff.manage` | Create staff |
| `GET` | `/staff/{staffId}` | `staff.read` | Get staff |
| `PATCH` | `/staff/{staffId}` | `staff.manage` | Update staff |
| `GET` | `/doctors` | `doctors.read` | List doctors |
| `POST` | `/doctors` | `doctors.manage` | Create doctor |
| `GET` | `/doctors/{doctorId}` | `doctors.read` | Get doctor |
| `PATCH` | `/doctors/{doctorId}` | `doctors.manage` | Update doctor |
| `GET` | `/doctors/{doctorId}/schedule` | `schedule.read` | Get schedule |
| `PUT` | `/doctors/{doctorId}/schedule` | `schedule.manage` | Replace schedule |
| `POST` | `/doctors/{doctorId}/schedule-exceptions` | `schedule.manage` | Add schedule exception |
| `GET` | `/staff/{staffId}/attendance` | `hr.read` | Get attendance |
| `POST` | `/staff/{staffId}/attendance` | `hr.manage` | Record attendance |
| `GET` | `/leave-requests` | `hr.read` | List leave requests |
| `POST` | `/leave-requests` | `hr.self_or_manage` | Create leave request |
| `POST` | `/leave-requests/{leaveId}/decision` | `hr.approve` | Approve or reject leave |

### Patients

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/patients` | `patients.read` | Search and list patients |
| `POST` | `/patients` | `patients.create` | Register patient |
| `GET` | `/patients/{patientId}` | `patients.read` | Get patient profile |
| `PATCH` | `/patients/{patientId}` | `patients.update` | Update patient |
| `GET` | `/patients/{patientId}/timeline` | `patients.read` | Get patient timeline |
| `GET` | `/patients/{patientId}/addresses` | `patients.read` | List addresses |
| `POST` | `/patients/{patientId}/addresses` | `patients.update` | Add address |
| `PATCH` | `/patients/{patientId}/addresses/{addressId}` | `patients.update` | Update address |
| `DELETE` | `/patients/{patientId}/addresses/{addressId}` | `patients.update` | Remove address |
| `GET` | `/patients/{patientId}/consents` | `consents.read` | List consents |
| `POST` | `/patients/{patientId}/consents` | `consents.manage` | Record consent |
| `POST` | `/patients/{patientId}/consents/{consentId}/withdraw` | `consents.manage` | Withdraw consent |
| `GET` | `/patients/{patientId}/documents` | `documents.read` | List patient documents |
| `POST` | `/patients/{patientId}/documents` | `documents.manage` | Attach document |
| `GET` | `/patients/{patientId}/allergies` | `clinical.read` | List allergies |
| `POST` | `/patients/{patientId}/allergies` | `clinical.write` | Record allergy |
| `PATCH` | `/patients/{patientId}/allergies/{allergyId}` | `clinical.write` | Update allergy |
| `GET` | `/patients/{patientId}/conditions` | `clinical.read` | List conditions |
| `POST` | `/patients/{patientId}/conditions` | `clinical.write` | Record condition |

### Appointments & Queue

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/appointments` | `appointments.read` | List appointments |
| `POST` | `/appointments` | `appointments.create` | Book appointment |
| `GET` | `/appointments/availability` | `appointments.read` | Find available slots |
| `GET` | `/appointments/{appointmentId}` | `appointments.read` | Get appointment |
| `PATCH` | `/appointments/{appointmentId}` | `appointments.update` | Update appointment |
| `POST` | `/appointments/{appointmentId}/confirm` | `appointments.manage` | Confirm appointment |
| `POST` | `/appointments/{appointmentId}/cancel` | `appointments.manage` | Cancel appointment |
| `POST` | `/appointments/{appointmentId}/reschedule` | `appointments.manage` | Reschedule appointment |
| `POST` | `/appointments/{appointmentId}/check-in` | `visits.checkin` | Check in and create visit |
| `GET` | `/visits` | `visits.read` | List visits |
| `POST` | `/visits/walk-in` | `visits.create` | Create walk-in visit |
| `GET` | `/visits/{visitId}` | `visits.read` | Get visit |
| `POST` | `/visits/{visitId}/complete` | `visits.manage` | Complete visit |
| `GET` | `/queue` | `queue.read` | Get queue |
| `POST` | `/queue/{tokenId}/call` | `queue.manage` | Call token |
| `POST` | `/queue/{tokenId}/skip` | `queue.manage` | Skip token |
| `POST` | `/queue/{tokenId}/recall` | `queue.manage` | Recall token |

### Clinical Records

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/visits/{visitId}/vitals` | `clinical.read` | List vitals |
| `POST` | `/visits/{visitId}/vitals` | `clinical.write` | Record vitals |
| `POST` | `/visits/{visitId}/consultation` | `clinical.write` | Create consultation |
| `GET` | `/consultations/{consultationId}` | `clinical.read` | Get consultation |
| `PATCH` | `/consultations/{consultationId}` | `clinical.write` | Update unsigned draft |
| `POST` | `/consultations/{consultationId}/sign` | `clinical.sign` | Sign consultation |
| `POST` | `/consultations/{consultationId}/amendments` | `clinical.amend` | Amend signed record |
| `GET` | `/consultations/{consultationId}/diagnoses` | `clinical.read` | List diagnoses |
| `POST` | `/consultations/{consultationId}/diagnoses` | `clinical.write` | Add diagnosis |
| `POST` | `/visits/{visitId}/procedures` | `clinical.write` | Record procedure |

### Prescriptions

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/medicines` | `medicines.read` | Search medicines |
| `POST` | `/medicines` | `medicines.manage` | Create medicine |
| `PATCH` | `/medicines/{medicineId}` | `medicines.manage` | Update medicine |
| `POST` | `/consultations/{consultationId}/prescriptions` | `prescriptions.create` | Create prescription |
| `GET` | `/prescriptions/{prescriptionId}` | `prescriptions.read` | Get prescription |
| `POST` | `/prescriptions/{prescriptionId}/cancel` | `prescriptions.manage` | Cancel prescription |

### Pharmacy & Inventory

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/suppliers` | `inventory.read` | List suppliers |
| `POST` | `/suppliers` | `inventory.manage` | Create supplier |
| `PATCH` | `/suppliers/{supplierId}` | `inventory.manage` | Update supplier |
| `GET` | `/inventory/stock` | `inventory.read` | Get stock balances |
| `GET` | `/inventory/movements` | `inventory.read` | List stock ledger |
| `POST` | `/inventory/adjustments` | `inventory.adjust` | Post stock adjustment |
| `GET` | `/inventory/low-stock` | `inventory.read` | Get low stock |
| `GET` | `/inventory/expiring` | `inventory.read` | Get expiring stock |
| `GET` | `/purchase-orders` | `purchases.read` | List purchase orders |
| `POST` | `/purchase-orders` | `purchases.manage` | Create purchase order |
| `GET` | `/purchase-orders/{purchaseOrderId}` | `purchases.read` | Get purchase order |
| `POST` | `/purchase-orders/{purchaseOrderId}/submit` | `purchases.approve` | Submit purchase order |
| `POST` | `/goods-receipts` | `purchases.receive` | Receive goods and post stock |
| `POST` | `/pharmacy/sales` | `pharmacy.sell` | Create pharmacy sale |
| `GET` | `/pharmacy/sales/{saleId}` | `pharmacy.read` | Get pharmacy sale |
| `POST` | `/pharmacy/sales/{saleId}/returns` | `pharmacy.return` | Process pharmacy return |

### Laboratory

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/lab/tests` | `lab.catalog.read` | List test catalogue |
| `POST` | `/lab/tests` | `lab.catalog.manage` | Create lab test |
| `PATCH` | `/lab/tests/{testId}` | `lab.catalog.manage` | Update lab test |
| `POST` | `/lab/orders` | `lab.orders.create` | Create lab order |
| `GET` | `/lab/orders` | `lab.orders.read` | List lab orders |
| `GET` | `/lab/orders/{orderId}` | `lab.orders.read` | Get order and results |
| `POST` | `/lab/orders/{orderId}/collect` | `lab.samples.collect` | Collect sample |
| `POST` | `/lab/samples/{sampleId}/receive` | `lab.samples.receive` | Receive sample |
| `POST` | `/lab/samples/{sampleId}/reject` | `lab.samples.receive` | Reject sample |
| `PUT` | `/lab/orders/{orderId}/results` | `lab.results.write` | Enter draft results |
| `POST` | `/lab/orders/{orderId}/verify` | `lab.results.verify` | Verify results |
| `POST` | `/lab/orders/{orderId}/release` | `lab.reports.release` | Release report |

### Billing & Payments

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/invoices` | `billing.read` | List invoices |
| `POST` | `/invoices` | `billing.create` | Create invoice draft |
| `GET` | `/invoices/{invoiceId}` | `billing.read` | Get invoice |
| `PATCH` | `/invoices/{invoiceId}` | `billing.update` | Update invoice draft |
| `POST` | `/invoices/{invoiceId}/issue` | `billing.issue` | Issue invoice |
| `POST` | `/invoices/{invoiceId}/void` | `billing.void` | Void invoice |
| `POST` | `/payments` | `payments.create` | Record payment and allocate |
| `GET` | `/payments/{paymentId}` | `payments.read` | Get payment |
| `POST` | `/payments/{paymentId}/refunds` | `payments.refund` | Refund payment |
| `GET` | `/patients/{patientId}/ledger` | `billing.read` | Get patient ledger |
| `GET` | `/expenses` | `expenses.read` | List expenses |
| `POST` | `/expenses` | `expenses.create` | Record expense |
| `POST` | `/expenses/{expenseId}/approve` | `expenses.approve` | Approve expense |

### Documents & Notifications

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `POST` | `/documents/upload-intents` | `documents.upload` | Create upload intent |
| `POST` | `/documents/{documentId}/complete` | `documents.upload` | Complete upload |
| `GET` | `/documents/{documentId}/download-url` | `documents.read` | Get secure download URL |
| `DELETE` | `/documents/{documentId}` | `documents.manage` | Soft-delete document |
| `GET` | `/notification-templates` | `notifications.manage` | List templates |
| `POST` | `/notification-templates` | `notifications.manage` | Create template |
| `PATCH` | `/notification-templates/{templateId}` | `notifications.manage` | Update template |
| `POST` | `/notifications` | `notifications.send` | Queue notification |
| `GET` | `/notifications` | `notifications.read` | List delivery logs |

### Reports & Audit

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/dashboard/summary` | `dashboard.read` | Get role-filtered dashboard |
| `GET` | `/reports/appointments` | `reports.appointments` | Appointment report |
| `GET` | `/reports/patient-visits` | `reports.clinical` | Patient visit report |
| `GET` | `/reports/revenue` | `reports.financial` | Revenue report |
| `GET` | `/reports/expenses` | `reports.financial` | Expense report |
| `GET` | `/reports/pharmacy-stock` | `reports.inventory` | Stock report |
| `GET` | `/reports/lab-workload` | `reports.lab` | Lab workload report |
| `POST` | `/reports/exports` | `reports.export` | Create export job |
| `GET` | `/reports/exports/{jobId}` | `reports.export` | Get export status |
| `GET` | `/audit-logs` | `audit.read` | Search audit trail |
| `GET` | `/data-access-logs` | `audit.read` | Search patient access logs |

### Health

| Method | Endpoint | Permission | Purpose |
|---|---|---|---|
| `GET` | `/health/live` | `public` | Liveness probe |
| `GET` | `/health/ready` | `public` | Readiness probe |

## 5. Critical request and workflow rules
- Patient registration: server generates patient number and audit actor; duplicate detection must not silently merge records. Government ID is not mandatory without justified need.
- Appointment booking: validate doctor status, schedule, exceptions, duration and overlapping slots inside a transaction; return `409 APPOINTMENT_SLOT_UNAVAILABLE` on conflict.
- Walk-in/check-in: create visit, token sequence, queue token and queue event atomically.
- Consultation: unsigned drafts may be edited; signed records require a reasoned amendment with before/after snapshot.
- Invoice: server calculates totals/tax and snapshots line values; never trust client totals.
- Payment: validate patient/invoice ownership, allocations and outstanding balance; require idempotency key.
- Pharmacy: lock batch stock, check expiry and available quantity, calculate totals server-side, and post sale plus stock movement atomically.
- Lab: order → collect → receive/reject → draft results → verify → release. Separate permissions and audit each transition.

## 6. Transaction boundaries
| Workflow | Atomic requirements |
|---|---|
| Appointment | Schedule check + overlap check + booking + status history |
| Check-in | Appointment transition + visit + queue token + event |
| Walk-in | Visit + concurrency-safe token allocation + event |
| Consultation sign | Validate draft + sign metadata + audit |
| Goods receipt | Receipt + batch upsert + stock ledger movement |
| Pharmacy sale | Lock batch stock + expiry/quantity check + sale + movement |
| Invoice issue | Recalculate totals + tax snapshots + state transition |
| Payment | Payment + allocations + invoice balance/state |
| Refund | Refundable-balance check + refund + financial state updates |
| Lab release | Verified results + report version + release audit |

Use Prisma `$transaction`, row locks for contested inventory/financial operations, bounded retry for deadlocks, and idempotency for retryable writes.

## 7. NestJS module layout
```text
src/
  common/{auth,guards,decorators,filters,interceptors,dto,pagination,idempotency,audit,crypto}/
  modules/{auth,users,access-control,clinic-settings,services,staff,doctors,patients,appointments,visits,queue,clinical-records,prescriptions,medicines,inventory,purchasing,pharmacy,laboratory,billing,payments,expenses,documents,notifications,reports,audit,health}/
  prisma/{prisma.module.ts,prisma.service.ts}
```
Each module needs controller, service, DTOs, resource policy, response mapper, unit tests and e2e tests.

## 8. Security checklist
- DTO validation with whitelist enabled and unknown properties rejected.
- Rate limits for login, password reset, search, exports and notifications.
- CORS allowlist, TLS, Helmet/security headers, secure cookies and CSRF protection.
- Prevent IDOR by authorizing each patient/visit/document/invoice/lab resource after lookup.
- Private object storage, short-lived upload/download URLs, file signature checks and malware scanning.
- Webhook signature verification and replay protection.
- Never expose stack traces, SQL errors, password hashes, secrets or internal storage keys.
- Separate migration DB role from runtime DB role; runtime must not have DDL privileges.

## 9. Database/API contract gaps to close
- Add persistence for idempotency keys, payment webhook events, invoice state history, export jobs, queue sequence counters, stock balance/locking strategy and lab report release history.
- Enforce cross-entity invariants (e.g. visit patient matches appointment patient) in transactional services and, where appropriate, composite constraints/triggers.
- Patient portal requires a separate patient identity/authentication model.
- Full double-entry accounting, complete payroll, insurance/TPA and ABDM are scope extensions, not complete modules in this v1 baseline.
- The OpenAPI file is a contract baseline: replace generic DTO/response schemas with strict endpoint-specific schemas before code generation or release.

## 10. Implementation order
1. Authentication, users, roles, permissions and clinic settings.
2. Patients, staff, doctors, schedules and services.
3. Appointments, visits and queue.
4. Vitals, consultation, diagnosis and prescriptions.
5. Invoices, payments and receipts.
6. Medicines, purchasing, inventory, pharmacy sales/returns.
7. Lab orders, samples, results and reports.
8. Documents, notifications, reports, audit and integrations.

## 11. Release acceptance checklist
- [ ] Every endpoint has strict request DTO and explicit response DTO.
- [ ] Every protected endpoint has permission and resource-level policy.
- [ ] State transitions have allowed transition maps and audit events.
- [ ] Idempotency tests pass for payment, refund, sale, receipt and booking.
- [ ] Appointment/queue concurrency tests pass.
- [ ] Concurrent sales cannot create negative inventory.
- [ ] Invoice/payment/refund reconciliation tests pass.
- [ ] Signed consultations and released lab reports cannot be silently modified.
- [ ] Document access is private, short-lived and audited.
- [ ] Security, IDOR, rate-limit, load and backup-restore tests pass.
- [ ] OpenAPI is validated in CI and matches implemented controllers.

## 12. Deliverables
- `Clinic_Single_Clinic_Production_API_Design.md` — human-readable API architecture and endpoint catalogue.
- `Clinic_Single_Clinic_OpenAPI_3_1.yaml` — machine-readable OpenAPI 3.1 contract baseline.