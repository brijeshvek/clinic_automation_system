# General Clinic Automation System
# System Architecture Document

**Document type:** System Architecture / Technical Design  
**Architecture style:** Modular Monolith  
**API style:** REST  
**Frontend:** Next.js, React, TypeScript  
**Backend:** Node.js, NestJS, TypeScript  
**Primary database:** PostgreSQL  
**Initial deployment target:** Single clinic, designed for future multi-branch support  
**Target languages:** English, Gujarati and Hindi  
**Status:** Proposed architecture baseline — validate before production implementation

---

## 1. Document Purpose

This document describes the proposed technical architecture for the General Clinic Automation System. It defines the major application layers, modules, data boundaries, integrations, security controls, deployment model and implementation sequence.

The architecture is intended to:

- Support the day-to-day operations of a general clinic.
- Provide separate experiences for clinic staff and patients.
- Enforce role-based and permission-based access.
- Protect sensitive patient, clinical and financial information.
- Support optional Pharmacy and Laboratory modules.
- Support English, Gujarati and Hindi interfaces.
- Start with one clinic while allowing future multi-branch expansion.
- Remain maintainable for a small-to-medium development team.

This is a design proposal, not a production certification or a substitute for clinic workflow validation, security review or legal advice.

## 2. Architecture Goals and Non-Functional Requirements

### 2.1 Functional goals

1. User authentication and session management.
2. Role and permission management.
3. Patient registration and profile management.
4. Doctor and staff management.
5. Appointment scheduling and rescheduling.
6. Walk-in visit registration and queue management.
7. Clinical consultation and medical record management.
8. Prescription creation and printing.
9. Billing, payment and refund management.
10. Optional pharmacy inventory and dispensing.
11. Optional laboratory orders, samples and results.
12. Notifications and reminders.
13. Reports and operational dashboards.
14. Audit history and document management.
15. Clinic configuration and future branch management.

### 2.2 Non-functional goals

| Quality attribute | Architectural approach |
|---|---|
| Security | Least privilege, secure sessions, server-side authorization, encryption |
| Privacy | Purpose-based access, minimum necessary data, audit history |
| Maintainability | Modular backend, clear domain boundaries, shared conventions |
| Reliability | Database transactions, backups, monitoring and recovery tests |
| Performance | Indexed queries, pagination, selective caching and background jobs |
| Scalability | Modular monolith initially; scale application instances as needed |
| Availability | Health checks, monitored infrastructure and tested recovery procedures |
| Accessibility | Keyboard support, readable contrast, clear labels and non-color status cues |
| Localization | Translation resources, locale-aware dates/numbers and font support |
| Extensibility | Defined module interfaces and integration adapters |

## 3. Recommended Architecture Style

### 3.1 Modular Monolith

Use one backend application, divided into independent business modules. Each module owns its domain logic and exposes defined services or interfaces to other modules.

**Why this is recommended:**

- Simpler deployment and operations than microservices.
- Easier local development and debugging.
- Supports clear module boundaries.
- Database transactions can coordinate related operations.
- Suitable for an initial single-clinic product.
- Modules can be extracted into services later if a proven scaling or team-ownership need arises.

Do not split into microservices merely because the application has many modules. Distributed systems introduce network failures, data consistency challenges, deployment complexity and operational overhead.

### 3.2 Logical architecture

```mermaid
flowchart TB
    U[Users: Admin, Doctor, Receptionist, Cashier, Pharmacist, Lab Technician, Patient]
    U --> FE[Client Applications]
    FE --> API[HTTPS / REST API]
    API --> APP[Backend Application - NestJS Modular Monolith]
    APP --> AUTH[Auth and Authorization]
    APP --> PAT[Patient Module]
    APP --> APPT[Appointment and Queue Modules]
    APP --> CLIN[Clinical and Prescription Modules]
    APP --> FIN[Billing and Payment Modules]
    APP --> OPS[Pharmacy and Laboratory Modules]
    APP --> COMMS[Notification and Integration Modules]
    APP --> REP[Reports and Audit Modules]
    AUTH --> DB[(PostgreSQL)]
    PAT --> DB
    APPT --> DB
    CLIN --> DB
    FIN --> DB
    OPS --> DB
    COMMS --> DB
    REP --> DB
    APP --> FILES[(Private Object Storage)]
    APP --> CACHE[(Optional Redis)]
    COMMS --> EXT[WhatsApp / SMS / Email / Payment Providers]
```

This is a logical view. The modules are not separate deployed services in the initial architecture.

## 4. Application Areas

### 4.1 Staff Portal

The primary authenticated application for clinic employees:

- Owner / Admin
- Doctor
- Receptionist
- Cashier / Accountant
- Pharmacist, if pharmacy is enabled
- Laboratory Technician, if laboratory is enabled

### 4.2 Patient Portal

A separate patient-facing experience, where enabled:

- Appointment requests or booking
- Appointment details and reminders
- Permitted prescriptions and laboratory reports
- Selected profile/contact updates
- Invoice and payment information, if supported

Patient access must be limited to the authenticated patient's own permitted records and actions.

### 4.3 Public Clinic Website

A public website may provide:

- Clinic overview and contact information
- Doctors and services
- Opening hours and location
- Appointment booking/request entry point
- General announcements

The public website must not expose private patient or clinic operational data.

## 5. High-Level Technology Stack

| Layer | Recommended technology | Responsibility |
|---|---|---|
| Web frontend | Next.js + React + TypeScript | Staff and patient web experiences |
| Styling | Tailwind CSS | Responsive styling and design tokens |
| UI components | shadcn/ui or an equivalent component system | Reusable accessible UI |
| Backend | Node.js + NestJS + TypeScript | Business rules and REST APIs |
| Database | PostgreSQL | Persistent relational data |
| ORM | Prisma | Database access, schema and migrations |
| Authentication | Secure server-side sessions | Login and session lifecycle |
| Cache / jobs | Redis + BullMQ, when needed | Background jobs and selective caching |
| File storage | Private S3-compatible object storage | Documents and generated reports |
| API specification | OpenAPI / Swagger | API contract and documentation |
| Containers | Docker | Reproducible deployment |
| Monitoring | Application logs, metrics and error monitoring | Operational visibility |

The exact hosting provider and service versions should be selected during technical validation.

### 5.1 Why PostgreSQL?

- Relational data model fits patients, appointments, visits, invoices and payments.
- Supports transactions and constraints.
- Supports indexes and robust query capabilities.
- Provides JSON support where structured relational columns are not sufficient.
- Suitable for a system where data integrity is important.

### 5.2 Why NestJS?

- Modular application structure.
- Dependency injection.
- DTO validation and request pipeline.
- Guards for authentication and authorization.
- Good fit for TypeScript teams.
- Built-in patterns for testing and API documentation.

## 6. Backend Module Architecture

Each backend module should contain its own controllers, services, DTOs, entities/repositories and tests as appropriate.

| Module | Main responsibilities |
|---|---|
| Auth | Login, logout, session lifecycle, password reset |
| Users | Staff accounts, profile and account status |
| Roles & Permissions | Role definitions, permission assignments |
| Organization / Clinic | Clinic identity and organization-level settings |
| Branches | Branch details, hours and branch configuration |
| Patients | Registration, profile, contact details, duplicate review |
| Doctors | Doctor profiles, specialties and availability |
| Appointments | Booking, rescheduling, cancellation and status |
| Queue | Tokens, waiting list, calling and visit status |
| Visits / Encounters | Patient visit lifecycle and encounter context |
| Consultations | Clinical notes, diagnosis and consultation status |
| Prescriptions | Medication orders, dosage instructions and print views |
| Pharmacy | Medicine catalogue, stock, dispensing and purchase |
| Laboratory | Test catalogue, orders, samples, results and reports |
| Inventory | Stock movements, suppliers and purchase records |
| Billing | Invoices, service charges, discounts and taxes as applicable |
| Payments | Payment collection, allocations, pending balances and refunds |
| Expenses | Expense records and categories |
| Notifications | Message templates, dispatch requests and delivery status |
| Reports | Operational and financial reporting |
| Documents | Document metadata and secure file access |
| Audit | Security and business activity history |
| Settings | Clinic configuration, localization and integration settings |

### 6.1 Module design rules

- Controllers should handle transport concerns, not complex business rules.
- Services should implement business use cases.
- Validate all input at the API boundary.
- Use transactions for operations that must succeed or fail together.
- Avoid circular module dependencies.
- Do not allow one module to update another module's tables arbitrarily.
- Publish internal domain events for asynchronous work where appropriate.
- Keep external provider logic behind adapters.

## 7. Role-Based Access Control

Use role-based access control (RBAC) with permissions. Roles are collections of permissions; individual access may also be scoped by organization, branch, ownership or assignment.

### 7.1 Suggested roles

| Role | Typical responsibilities |
|---|---|
| Owner / Admin | Clinic configuration, staff, operational oversight and authorized reports |
| Doctor | Assigned consultations and authorized clinical records |
| Receptionist | Patient registration, appointments and queue operations |
| Cashier | Invoices, payment collection and authorized refunds |
| Pharmacist | Pharmacy orders, dispensing and stock |
| Lab Technician | Lab orders, samples and results |
| Patient | Own permitted appointments, documents and billing information |

### 7.2 Example permission matrix

| Capability | Admin | Doctor | Receptionist | Cashier | Pharmacist | Lab Technician |
|---|---:|---:|---:|---:|---:|---:|
| Manage staff accounts | Yes | No | No | No | No | No |
| Register patients | Yes | Limited | Yes | Limited | Limited | Limited |
| View basic patient details | Yes* | Yes* | Yes | Yes* | Yes* | Yes* |
| View clinical notes | Restricted | Yes* | No by default | No | No by default | Limited to lab context |
| Manage appointments | Yes | Assigned scope | Yes | No | No | No |
| Manage queue | Yes | Assigned scope | Yes | No | No | No |
| Create consultation | No by default | Yes | No | No | No | No |
| Create invoice | Yes | Optional | Optional | Yes | Optional | Optional |
| Record payment | Yes | No | No by default | Yes | No | No |
| Dispense medicines | No by default | No | No | No | Yes | No |
| Enter lab results | No by default | No | No | No | No | Yes* |
| View financial reports | Authorized | No by default | No | Authorized scope | No | No |

`*` Exact permissions must be configured and approved by the clinic. The matrix is illustrative, not a legal or clinical policy.

### 7.3 Authorization rules

- Enforce authorization on every protected backend endpoint.
- Verify organization and branch scope on every relevant query.
- Apply least privilege.
- Separate clinical, financial and administrative permissions.
- Record access and changes to sensitive records where appropriate.
- Avoid granting all permissions to an Admin role automatically; define what administrative access means for the clinic.
- Test both allowed and denied access paths.

## 8. Multi-Branch and Tenant Readiness

The initial deployment may serve one clinic, but the data model should avoid assumptions that make future branch support difficult.

### 8.1 Suggested hierarchy

```text
Organization
  ├── Branch A
  │    ├── Staff
  │    ├── Doctors
  │    ├── Patients / Visits
  │    ├── Appointments
  │    └── Inventory
  └── Branch B
       ├── Staff
       ├── Doctors
       ├── Patients / Visits
       ├── Appointments
       └── Inventory
```

### 8.2 Data scoping

- `organization_id`: identifies the owning clinic organization.
- `branch_id`: identifies the branch for branch-specific operations.
- Some records may be organization-wide, while others are branch-specific.
- Define a consistent policy for shared patients across branches.
- Define whether doctors can work at multiple branches.
- Define whether inventory is branch-local or transferable.

Do not blindly add `branch_id` to every table without deciding the ownership model. Document the scope of each entity.

### 8.3 Isolation requirements

- Every organization-owned query must be scoped to the authenticated organization.
- Branch-level users must be restricted to permitted branches.
- Never trust organization or branch identifiers supplied by the browser without server-side authorization.
- Add automated tests for cross-organization and cross-branch access attempts.

## 9. Database Architecture

PostgreSQL is the primary source of truth for transactional application data.

### 9.1 Core entities

| Domain | Entities |
|---|---|
| Organization | organizations, branches, clinic_settings |
| Identity | users, roles, permissions, user_roles, role_permissions, sessions |
| Patients | patients, patient_contacts, patient_addresses |
| Clinical | doctors, visits, consultations, diagnoses, clinical_notes |
| Scheduling | doctor_schedules, appointments, appointment_status_history |
| Queue | queue_tokens, queue_events |
| Prescriptions | prescriptions, prescription_items |
| Pharmacy | medicines, medicine_batches, stock_movements, dispensings |
| Laboratory | lab_tests, lab_orders, lab_samples, lab_results |
| Finance | invoices, invoice_items, payments, payment_allocations, refunds |
| Operations | suppliers, purchase_orders, purchase_items, expenses |
| Communication | notification_templates, notification_jobs, notification_logs |
| Documents | documents, document_access_logs |
| Governance | audit_logs |

This is an entity inventory, not the final SQL schema. Normalize and refine it during database design.

### 9.2 Important relationships

- One organization can have multiple branches.
- One organization can have multiple users.
- A user can have multiple roles, depending on the permission model.
- One patient can have multiple appointments.
- One patient can have multiple visits.
- One visit can have one or more consultation records, subject to the clinic's workflow.
- A visit may have prescriptions and lab orders.
- One prescription can contain multiple prescription items.
- One invoice can contain multiple invoice items.
- One invoice can have multiple payment allocations.
- One lab order can contain one or more tests or result components.
- Inventory stock changes should be represented as movements, not only as a manually edited quantity.

### 9.3 Data integrity practices

- Use primary keys and foreign keys.
- Use unique constraints for identifiers that must be unique within a defined scope.
- Use database transactions for booking, billing and stock operations.
- Use check constraints for valid numeric ranges and statuses where appropriate.
- Store timestamps consistently (typically UTC) and render them in the clinic's configured timezone.
- Use decimal/numeric types for monetary values; do not use floating-point types for money.
- Define retention and archival policies for sensitive records.
- Avoid hard deletion of clinical and financial records when an auditable correction or cancellation process is required.

### 9.4 Appointment double-booking prevention

The backend must re-check availability when a booking is submitted. A slot shown as available in the UI may be booked by another user before the first user confirms.

Use a transaction and an appropriate database constraint or locking strategy based on the chosen scheduling model. Define whether appointments can overlap, how durations work, and whether doctors have branch-specific schedules.

### 9.5 Inventory integrity

Maintain stock movement records for purchases, dispensing, returns, adjustments and transfers. Use transactions so a dispensing operation cannot update the order while failing to update stock. Define batch and expiry tracking if the clinic's pharmacy workflow requires it.

## 10. API Architecture

Use REST APIs over HTTPS. Version public API paths where appropriate, for example `/api/v1`.

### 10.1 API conventions

- Use resource-oriented routes.
- Use consistent request and response formats.
- Validate request DTOs.
- Return appropriate HTTP status codes.
- Use pagination for large lists.
- Support filtering and sorting through documented query parameters.
- Use a consistent error response structure.
- Avoid exposing internal stack traces or sensitive details.
- Document APIs with OpenAPI/Swagger.
- Apply rate limits to authentication and other abuse-prone endpoints.

### 10.2 Example endpoint groups

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/login` | Authenticate |
| POST | `/api/v1/auth/logout` | End session |
| GET | `/api/v1/patients` | Search/list patients |
| POST | `/api/v1/patients` | Register patient |
| GET | `/api/v1/patients/:id` | Read authorized patient profile |
| PATCH | `/api/v1/patients/:id` | Update permitted patient fields |
| GET | `/api/v1/doctors` | List doctors |
| GET | `/api/v1/appointments/availability` | Check available slots |
| POST | `/api/v1/appointments` | Create appointment |
| PATCH | `/api/v1/appointments/:id` | Reschedule or update |
| POST | `/api/v1/visits/:id/check-in` | Check in patient |
| GET | `/api/v1/queue` | Read permitted queue |
| POST | `/api/v1/consultations` | Create consultation |
| POST | `/api/v1/prescriptions` | Create prescription |
| POST | `/api/v1/invoices` | Create invoice |
| POST | `/api/v1/payments` | Record payment |
| GET | `/api/v1/reports/daily-summary` | Authorized daily summary |

The exact routes and payloads should be defined alongside the data model and permission rules.

### 10.3 API error format example

```json
{
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "The submitted data is invalid.",
  "details": [
    {
      "field": "phone",
      "issue": "Invalid format"
    }
  ],
  "requestId": "request-correlation-id"
}
```

Do not return confidential patient information in error messages.

## 11. Authentication and Session Management

Prefer secure server-side sessions for the browser-based staff application unless a validated integration requirement calls for another model.

Recommended controls:

- Store passwords using a modern password-hashing algorithm such as Argon2id or an appropriately configured bcrypt implementation.
- Use secure, HttpOnly and appropriately configured SameSite cookies.
- Enforce HTTPS.
- Protect state-changing requests against CSRF where applicable.
- Rotate session identifiers after authentication and privilege changes.
- Set idle and absolute session expiration policies.
- Provide logout and session revocation.
- Rate-limit login and password-reset endpoints.
- Use a secure password-reset process with short-lived, single-use tokens.
- Consider multi-factor authentication for privileged roles.
- Never store plaintext passwords or session secrets in source control.

## 12. File and Document Storage

Store file metadata in PostgreSQL and file content in private object storage.

Examples:
- Laboratory reports
- Patient-uploaded documents
- Prescriptions or generated PDFs
- Consent documents
- Clinic documents

Controls:
- Private buckets/containers by default.
- Server-side authorization before issuing a file link.
- Short-lived signed URLs where appropriate.
- File type and size validation.
- Malware scanning where appropriate.
- Encryption at rest and in transit.
- Access logging for sensitive documents.
- Backup and retention policy.
- Avoid public, guessable file URLs.

## 13. Background Jobs and Notifications

Use a background queue for work that should not block a user-facing API request.

Examples:
- Appointment reminders
- WhatsApp/SMS/email dispatch
- Report generation
- Scheduled summaries
- Retry of temporary provider failures

A possible design is Redis + BullMQ, introduced when asynchronous processing is needed.

### 13.1 Notification flow

```mermaid
sequenceDiagram
    participant User
    participant API
    participant DB as PostgreSQL
    participant Queue as Job Queue
    participant Worker
    participant Provider as Messaging Provider

    User->>API: Confirm appointment
    API->>DB: Save appointment and notification intent
    API-->>User: Appointment confirmed
    API->>Queue: Enqueue notification job
    Queue->>Worker: Deliver job
    Worker->>Provider: Send message
    Provider-->>Worker: Delivery response
    Worker->>DB: Store delivery status
```

Use an outbox or equivalent reliable event-publishing approach if losing a notification job between database commit and queue submission would be unacceptable.

Notification controls:
- Respect patient communication preferences and applicable consent requirements.
- Store delivery status and provider reference IDs.
- Retry temporary failures with bounded backoff.
- Avoid duplicate messages using idempotency keys.
- Do not include unnecessary sensitive medical details in messages.

## 14. External Integrations

Keep integrations behind adapters so provider-specific code does not spread across business modules.

Potential integrations:

| Integration | Purpose | Considerations |
|---|---|---|
| WhatsApp Business Platform | Appointment reminders and approved communication | Template approval, consent, delivery status, provider rules |
| SMS provider | OTP or reminders | Delivery reports, sender registration and local requirements |
| Email provider | Receipts and notifications | Bounce handling and secure content |
| Payment gateway | Online payments | Webhook verification, reconciliation and idempotency |
| ABDM | Health ecosystem interoperability, if required | Eligibility, current specifications, consent and compliance |
| Accounting software | Financial export or synchronization | Reconciliation and duplicate handling |

Treat ABDM integration as a future strategic option unless the clinic's validated requirements justify it in the first release. Confirm current official specifications before implementation.

## 15. Frontend Architecture

A feature-oriented frontend structure helps keep the UI maintainable.

```text
clinic-automation/
├── apps/
│   ├── web/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   ├── (staff)/
│   │   │   ├── patient-portal/
│   │   │   └── public/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   └── shared/
│   │   ├── features/
│   │   │   ├── patients/
│   │   │   ├── appointments/
│   │   │   ├── queue/
│   │   │   ├── consultations/
│   │   │   ├── billing/
│   │   │   └── reports/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── i18n/
│   │   └── types/
│   └── api/
│       └── src/
│           ├── modules/
│           ├── common/
│           ├── config/
│           ├── database/
│           └── main.ts
├── packages/
│   ├── shared-types/
│   └── validation/
├── docs/
│   ├── architecture/
│   ├── database/
│   └── api/
└── docker-compose.yml
```

### 15.1 Frontend rules

- Keep business rules on the backend.
- Treat client-side permission checks as UX only, never as the security boundary.
- Use shared design-system components.
- Keep forms validated and accessible.
- Use server-side authorization for protected pages and APIs.
- Avoid putting sensitive patient data in browser storage unnecessarily.
- Handle loading, empty, error and success states.
- Support keyboard navigation and responsive layouts.
- Keep translations separate from UI components.

## 16. Localization and Accessibility

The product is expected to support English, Gujarati and Hindi.

Plan for:
- Translation keys rather than hard-coded UI strings.
- Appropriate Gujarati and Devanagari fonts.
- Locale-aware date, time and number formatting.
- Correct clinic timezone.
- Text expansion in buttons, tables and navigation.
- Search behavior for multilingual names.
- Accessible labels and keyboard navigation.
- Sufficient contrast and status text/icons in addition to color.

Suggested fonts for design validation:
- English: Inter
- Gujarati: Noto Sans Gujarati
- Hindi: Noto Sans Devanagari

Verify actual rendering across target browsers and devices before release.

## 17. Security, Privacy and Audit

Security must be designed into every layer.

### 17.1 Core controls

1. HTTPS for all traffic.
2. Secure password hashing.
3. Secure session cookies and session revocation.
4. Server-side authorization on every protected endpoint.
5. Organization and branch data isolation.
6. Input validation and output encoding.
7. Protection against common web vulnerabilities.
8. Database least-privilege accounts.
9. Private file storage.
10. Encrypted backups.
11. Secrets management outside source control.
12. Dependency and container vulnerability scanning.
13. Monitoring and incident response procedures.
14. Periodic access reviews.

### 17.2 Audit events

Consider logging:
- Authentication successes and failures.
- Permission and role changes.
- Access to sensitive records, where appropriate.
- Clinical record creation and modification.
- Prescription changes.
- Invoice and payment changes.
- Refunds and stock adjustments.
- Document access and export.
- Administrative configuration changes.

Audit records should include actor, action, target, timestamp, relevant context and outcome. Avoid logging passwords, session tokens or unnecessary medical content.

### 17.3 Privacy and compliance validation

Before production, obtain qualified review of applicable Indian privacy, healthcare, medical-record, messaging and payment requirements. Assess the Digital Personal Data Protection framework and other applicable laws/rules as in force at launch. Determine lawful processing, notices, consent where required, retention, data-subject processes, vendor contracts and breach response. This architecture document is not legal advice.

## 18. Deployment Architecture

A practical initial deployment can use separately managed frontend and backend applications with a managed PostgreSQL database and private object storage.

```mermaid
flowchart TB
    B[Browser / Mobile Browser] --> TLS[DNS and HTTPS / TLS]
    TLS --> WEB[Next.js Frontend]
    TLS --> API[NestJS API]
    API --> DB[(Managed PostgreSQL)]
    API --> OBJ[(Private Object Storage)]
    API --> REDIS[(Optional Redis)]
    API --> WORKER[Background Worker]
    WORKER --> MSG[Messaging / Payment Providers]
    DB --> BACKUP[Encrypted Backups]
    API --> OBS[Logs, Metrics and Error Monitoring]
    WEB --> OBS
```

### 18.1 Environments

Maintain separate environments:
- Local development
- Shared development or integration
- Staging / pre-production
- Production

Do not use real patient data in development or testing unless there is a formally approved, protected process. Prefer synthetic or properly de-identified data.

### 18.2 Operational requirements

- Automated deployment with review and rollback strategy.
- Database migration process.
- Health and readiness checks.
- Centralized structured logs.
- Error and performance monitoring.
- Backup schedule and retention.
- Periodic restore tests.
- Documented incident response.
- Infrastructure and secrets access controls.

## 19. Reliability and Data Consistency

Use database transactions for operations where partial completion would create inconsistent business records.

Examples:
- Booking an appointment and reserving a slot.
- Creating an invoice and its line items.
- Recording a payment and allocating it to invoices.
- Dispensing medicines and recording stock movements.
- Finalizing lab results and updating order status.

Use idempotency for retryable requests and provider webhooks. Define state transitions explicitly; do not allow arbitrary status changes from the frontend.

## 20. Testing Strategy

| Test type | What to validate |
|---|---|
| Unit tests | Business rules and validation |
| Integration tests | Module and database behavior |
| API tests | Request/response contracts and authorization |
| End-to-end tests | Complete clinic workflows |
| Permission tests | Allowed and denied access |
| Security tests | Common vulnerabilities and session behavior |
| Performance tests | Search, appointment and report workloads |
| Backup restore tests | Recovery from backup |
| Usability tests | Staff task completion and error rates |
| Localization tests | Gujarati, Hindi and English rendering |

Critical end-to-end scenarios:
1. Register a new patient and book an appointment.
2. Register a walk-in patient and issue a queue token.
3. Complete a consultation and create a prescription.
4. Generate an invoice and record partial/full payment.
5. Dispense medicines and update inventory.
6. Create a lab order, enter results and release an authorized report.
7. Verify that users cannot access records outside their permissions or organization.

## 21. Performance and Scalability

Start with measured performance rather than premature infrastructure complexity.

Recommended practices:
- Paginate patient and transaction lists.
- Add indexes for common search and filter fields.
- Avoid unbounded list endpoints.
- Use database query analysis for slow operations.
- Generate large reports asynchronously.
- Cache only data that is safe and useful to cache.
- Avoid caching sensitive patient information unless there is a clear security design.
- Scale application instances based on measured load.
- Keep background jobs separate from request handling.

Potential index candidates, subject to query analysis:
- Patient identifiers and normalized search fields.
- Appointment doctor, branch, date and status.
- Visit patient, branch and date.
- Invoice patient, branch, date and status.
- Stock item, branch, batch and expiry.

## 22. Development Roadmap

| Phase | Scope | Main outcome |
|---|---|---|
| 1 | Repository, environments, authentication, roles, clinic configuration | Secure application foundation |
| 2 | Patient management | Patient registration and profiles |
| 3 | Doctor management and appointments | Scheduling workflow |
| 4 | Queue and visit management | Walk-in and appointment check-in |
| 5 | Consultations and prescriptions | Clinical workflow |
| 6 | Billing and payments | Financial workflow |
| 7 | Pharmacy and inventory | Optional dispensing workflow |
| 8 | Laboratory | Optional lab workflow |
| 9 | Notifications and reports | Operational automation |
| 10 | Security review, UAT and deployment | Release candidate |

Build and test vertical slices. For example, complete patient registration from UI to API to database before expanding to every patient feature.

## 23. Architecture Decisions to Record

Maintain an Architecture Decision Record (ADR) for important decisions.

| Decision | Proposed choice | Reason |
|---|---|---|
| Backend architecture | Modular monolith | Simpler initial development and deployment |
| API | REST | Straightforward web integration and documentation |
| Database | PostgreSQL | Relational integrity and transactions |
| ORM | Prisma | Type-safe database access and migrations |
| Frontend | Next.js + React + TypeScript | Structured web application |
| Authentication | Server-side sessions | Practical browser-session model |
| Authorization | RBAC plus resource/branch scope | Least-privilege access |
| File storage | Private object storage | Separate secure document storage |
| Async jobs | Queue when required | Reliable notifications and long tasks |
| Multi-branch | Organization and branch scoping | Future expansion readiness |

Revisit a decision when requirements, scale, team capability or operating constraints change.

## 24. Open Questions Requiring Clinic Validation

Do not treat the following as settled until clinic owners and staff confirm them:

### Operations
- Does the clinic accept appointments, walk-ins or both?
- Can a patient consult more than one doctor in a single visit?
- Is queue order strictly first-in-first-out or does the clinic use priorities?
- What are the actual appointment and visit status values?
- Are consultation fees collected before or after consultation?

### Clinical
- Which clinical fields are required?
- Who can create, edit, sign or finalize clinical notes?
- How are corrections to finalized records handled?
- Which prescription formats and print layouts are required?
- What patient consent and document workflows are used?

### Pharmacy and Laboratory
- Are pharmacy and laboratory in-house, external or not offered?
- Is batch and expiry tracking required?
- Who verifies laboratory results?
- How are external lab reports attached and released?

### Finance
- Which payment methods are accepted?
- Are partial payments allowed?
- How are discounts, cancellations and refunds approved?
- Which tax and invoice rules apply to the clinic?

### Technology and operations
- What internet reliability and device constraints exist?
- Is offline operation required?
- Which messaging and payment providers are preferred?
- What are the backup, retention and recovery expectations?
- Is multi-branch operation expected in the near future?

## 25. Architecture Readiness Checklist

### Product and modules
- [ ] Product areas and user groups confirmed
- [ ] Module responsibilities documented
- [ ] Optional modules identified
- [ ] Module dependencies reviewed
- [ ] Clinic workflows validated

### Backend and API
- [ ] Module boundaries agreed
- [ ] API conventions documented
- [ ] Validation and error format defined
- [ ] Transactions and idempotency identified
- [ ] OpenAPI documentation planned

### Database
- [ ] ER diagram reviewed
- [ ] Organization and branch scope defined
- [ ] Constraints and indexes reviewed
- [ ] Clinical and financial record lifecycle defined
- [ ] Migration and backup strategy planned

### Security
- [ ] Authentication and session model defined
- [ ] Role and permission matrix reviewed
- [ ] Data isolation tests planned
- [ ] Audit events identified
- [ ] File access controls defined
- [ ] Privacy and compliance review assigned

### Deployment and quality
- [ ] Development/staging/production environments planned
- [ ] Monitoring and alerting planned
- [ ] Backup restore tests planned
- [ ] Test strategy documented
- [ ] Release and rollback process defined

## 26. Final Recommendation

For the first production-oriented version, use a **NestJS modular monolith with PostgreSQL, a Next.js/React TypeScript frontend, REST APIs, server-side sessions, RBAC and private object storage**.

Keep Pharmacy and Laboratory optional. Design organization and branch boundaries early, but do not introduce microservices until measured operational needs justify them.

The next engineering deliverable should be a detailed **Database Design** containing:
1. Entity Relationship Diagram (ERD)
2. Table definitions and columns
3. Primary and foreign keys
4. Constraints and indexes
5. Organization/branch data ownership
6. Migration strategy
7. Sample seed data using synthetic records

---

**Document status:** Proposed baseline. Validate business workflows, technical assumptions, security controls and applicable compliance requirements before production use.
