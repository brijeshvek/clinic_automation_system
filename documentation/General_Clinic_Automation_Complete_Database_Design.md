# General Clinic Automation System
# Complete Database Design Document

**Document type:** Database Design Specification  
**Database:** PostgreSQL  
**ORM compatibility:** Prisma-compatible relational model  
**Architecture:** Modular monolith  
**Tenant model:** Organization → Branch  
**Initial deployment:** One clinic, designed for future multi-branch operation  
**Languages:** English, Gujarati and Hindi  
**Status:** Comprehensive proposed baseline — validate with real clinic workflows before production

---

## 1. Purpose and Scope

This document defines the proposed database design for a General Clinic Automation System. It covers the logical data model, table catalogue, columns, relationships, integrity rules, indexing, security, transactions, lifecycle management, migrations, testing and implementation guidance.

The database is designed to support:

- Clinic organization and branch management
- Staff accounts, authentication, roles and permissions
- Patient registration and patient profiles
- Doctors, specialties, services and schedules
- Appointments, walk-ins, visits and queues
- Consultations, diagnoses, allergies and clinical notes
- Prescriptions and medicine items
- Pharmacy catalogue, batches, stock, purchasing and dispensing
- Laboratory catalogue, orders, samples, results and reports
- Billing, invoices, payments, allocations, refunds and expenses
- Notifications and communication history
- Documents and consent records
- Reports, audit logs and clinic configuration
- Future multi-branch expansion

**Important:** No database can be guaranteed to contain every field for every clinic without validating the clinic's actual workflows. This is a broad baseline. The clinic must confirm clinical forms, billing rules, pharmacy/lab operations, legal requirements and data-retention policies before production.

## 2. Design Principles

1. **Relational integrity:** Use primary keys, foreign keys, unique constraints and transactions.
2. **Organization isolation:** Every organization-owned record must be scoped to its organization.
3. **Branch awareness:** Branch-specific operations must carry a branch reference where appropriate.
4. **Least privilege:** Access to clinical and financial data must be permission-controlled.
5. **Auditability:** Important changes must be attributable to an actor and timestamp.
6. **No destructive clinical edits:** Correct finalized records through controlled amendments or reversals.
7. **Money safety:** Use `NUMERIC`, never floating-point, for monetary amounts.
8. **Time consistency:** Store timestamps in `TIMESTAMPTZ` (UTC) and display in the clinic's configured timezone.
9. **Extensibility:** Use reference/catalogue tables for configurable business values.
10. **Optional modules:** Pharmacy and laboratory data may remain unused when the clinic does not offer those services.
11. **Privacy by design:** Store only required personal data and define access, retention and deletion policies.
12. **Migration discipline:** Change schemas through reviewed, versioned migrations.

## 3. Database Technology and Conventions

### 3.1 Recommended technology

- PostgreSQL as the system of record.
- Prisma ORM or another reviewed data-access layer.
- SQL migrations as the source of truth for schema evolution.
- Private object storage for file content; PostgreSQL stores document metadata.
- Redis only when caching or background-job requirements justify it.

### 3.2 Naming conventions

| Item | Convention | Example |
|---|---|---|
| Tables | snake_case, plural | `patients`, `appointments` |
| Columns | snake_case | `created_at` |
| Primary key | `id` | UUID |
| Foreign key | `<entity>_id` | `patient_id` |
| Organization scope | `organization_id` | UUID |
| Branch scope | `branch_id` | UUID, nullable only if truly organization-wide |
| Timestamps | `_at` | `updated_at` |
| Boolean | `is_` / `has_` | `is_active` |
| Amount | `NUMERIC(14,2)` | `total_amount` |
| Currency | ISO 4217 code | `INR` |
| Status | `VARCHAR` + CHECK or lookup table | `appointment_status` |

### 3.3 Common columns

Most mutable business tables should include:

- `id UUID PRIMARY KEY`
- `organization_id UUID NOT NULL` for organization-owned data
- `branch_id UUID` where the record belongs to a branch
- `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`
- `updated_at TIMESTAMPTZ NOT NULL DEFAULT now()`
- `created_by UUID` and `updated_by UUID` where actor attribution is required
- `deleted_at TIMESTAMPTZ` only for records where soft deletion is an approved lifecycle state

Do not add every common column blindly. For immutable ledger or audit tables, use append-only records and avoid ordinary update/delete behavior.

## 4. Tenant and Branch Data Model

### 4.1 Hierarchy

```text
Organization
  ├── Branch 1
  │    ├── Users / Staff assignments
  │    ├── Doctors / Schedules
  │    ├── Patients / Visits
  │    ├── Appointments / Queue
  │    ├── Billing / Payments
  │    └── Inventory / Pharmacy / Laboratory
  └── Branch 2
       └── Branch-specific operations
```

### 4.2 Scope policy

Classify every table as one of:

- **Organization-scoped:** shared clinic identity, roles, global catalogue or settings.
- **Branch-scoped:** appointment schedules, queue, cash sessions, local inventory.
- **Patient-scoped:** patient profile and longitudinal records; access may span branches according to clinic policy.
- **Global reference:** standardized codes or catalogues that are not owned by a clinic.

Document the scope in each table's data dictionary. Never trust a `branch_id` or `organization_id` sent by the browser without verifying the authenticated user's access.

### 4.3 Cross-tenant integrity

A foreign key to an entity ID alone does not guarantee that two referenced records belong to the same organization. Enforce tenant consistency through:
- Composite unique keys such as `(organization_id, id)`.
- Composite foreign keys where practical.
- Backend authorization and scoped queries.
- Automated cross-tenant isolation tests.
- Optional PostgreSQL Row-Level Security (RLS) after careful policy design and connection-pool testing.

## 5. Complete Module and Table Inventory

The following is the proposed table inventory. Some optional modules may be omitted from the first release, but their boundaries should be understood.

| Domain | Tables |
|---|---|
| Organization | `organizations`, `branches`, `clinic_settings`, `branch_settings` |
| Identity & access | `users`, `user_sessions`, `roles`, `permissions`, `user_roles`, `role_permissions`, `user_branch_access` |
| Patient | `patients`, `patient_contacts`, `patient_addresses`, `patient_identifiers`, `patient_emergency_contacts`, `patient_consents` |
| Staff & doctors | `staff_profiles`, `doctor_profiles`, `specialties`, `doctor_specialties`, `doctor_branches`, `doctor_schedules`, `staff_shifts` |
| Services & scheduling | `service_categories`, `services`, `doctor_service_mappings`, `appointments`, `appointment_status_history`, `appointment_reminders` |
| Visits & queue | `visits`, `queue_tokens`, `queue_events` |
| Clinical | `consultations`, `clinical_notes`, `diagnosis_catalog`, `consultation_diagnoses`, `patient_allergies`, `patient_conditions`, `patient_vitals`, `clinical_amendments` |
| Prescriptions | `medications`, `prescriptions`, `prescription_items` |
| Pharmacy | `medicine_categories`, `medicines`, `medicine_batches`, `stock_locations`, `stock_movements`, `suppliers`, `purchase_orders`, `purchase_order_items`, `goods_receipts`, `pharmacy_dispenses`, `pharmacy_dispense_items`, `stock_adjustments` |
| Laboratory | `lab_test_categories`, `lab_tests`, `lab_orders`, `lab_order_items`, `lab_samples`, `lab_results`, `lab_result_components` |
| Finance | `invoices`, `invoice_items`, `payments`, `payment_allocations`, `refunds`, `cash_sessions`, `expenses`, `expense_categories`, `tax_rates` |
| Documents & communication | `documents`, `document_links`, `notification_templates`, `notification_logs`, `communication_preferences` |
| Governance | `audit_logs`, `login_events`, `data_export_jobs`, `retention_jobs` |
| Optional extensions | `insurance_policies`, `claims`, `referrals`, `teleconsultations`, `equipment_assets`, `maintenance_records` |

## 6. Entity Relationship Overview

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ BRANCHES : has
    ORGANIZATIONS ||--o{ USERS : owns
    ORGANIZATIONS ||--o{ PATIENTS : registers
    ORGANIZATIONS ||--o{ DOCTOR_PROFILES : employs
    BRANCHES ||--o{ APPOINTMENTS : schedules
    PATIENTS ||--o{ APPOINTMENTS : books
    DOCTOR_PROFILES ||--o{ APPOINTMENTS : attends
    PATIENTS ||--o{ VISITS : has
    APPOINTMENTS o|--o| VISITS : creates
    VISITS ||--o{ CONSULTATIONS : contains
    CONSULTATIONS ||--o{ PRESCRIPTIONS : creates
    PRESCRIPTIONS ||--o{ PRESCRIPTION_ITEMS : contains
    VISITS ||--o{ LAB_ORDERS : requests
    LAB_ORDERS ||--o{ LAB_ORDER_ITEMS : contains
    LAB_ORDER_ITEMS ||--o{ LAB_SAMPLES : uses
    LAB_ORDER_ITEMS ||--o{ LAB_RESULTS : produces
    VISITS ||--o{ INVOICES : billed_by
    INVOICES ||--o{ INVOICE_ITEMS : contains
    INVOICES ||--o{ PAYMENT_ALLOCATIONS : receives
    PAYMENTS ||--o{ PAYMENT_ALLOCATIONS : allocated
    MEDICINES ||--o{ MEDICINE_BATCHES : has
    MEDICINE_BATCHES ||--o{ STOCK_MOVEMENTS : records
    PRESCRIPTIONS ||--o{ PHARMACY_DISPENSES : fulfilled_by
```

The ER diagram is a conceptual overview. The SQL schema and detailed relationship rules define actual constraints.

## 7. Detailed Table Data Dictionary

The sections below describe the purpose and key columns. The companion PostgreSQL schema file contains a starter DDL implementation for the core entities. Production schema migrations must add any clinic-specific fields confirmed during discovery.

### 7.1 Organization and branches

#### `organizations`
One clinic business or tenant.

| Column | Type | Rules / purpose |
|---|---|---|
| `id` | UUID | PK |
| `legal_name` | VARCHAR(200) | Registered/business name |
| `display_name` | VARCHAR(200) | Clinic display name |
| `registration_number` | VARCHAR(100) | Optional, subject to clinic |
| `primary_phone` | VARCHAR(30) | Contact |
| `primary_email` | VARCHAR(254) | Contact |
| `timezone` | VARCHAR(80) | IANA timezone, e.g. `Asia/Kolkata` |
| `default_locale` | VARCHAR(10) | e.g. `en`, `gu`, `hi` |
| `currency_code` | CHAR(3) | Default `INR` |
| `status` | VARCHAR(20) | active, suspended, archived |
| `created_at`, `updated_at` | TIMESTAMPTZ | Audit timestamps |

#### `branches`
Clinic locations belonging to an organization.

Key columns: `id`, `organization_id`, `code`, `name`, `phone`, `email`, address fields, `timezone`, `is_active`, timestamps.

Constraints:
- Unique `(organization_id, code)`.
- Branch must belong to its organization.
- Branch status must be controlled.

#### `clinic_settings` / `branch_settings`
Store configurable settings by key and structured JSON value. Do not store secrets, passwords or API private keys in ordinary settings JSON. Store secrets in a secrets manager.

### 7.2 Identity and access management

#### `users`
Login identity for staff and authorized patient-portal accounts.

Key columns:
- `id`, `organization_id`
- `email`, `phone`
- `password_hash` (never plaintext)
- `full_name`
- `account_type` (staff, patient, service)
- `status` (invited, active, locked, disabled)
- `email_verified_at`, `phone_verified_at`
- `last_login_at`, timestamps

Use normalized email/phone values for uniqueness rules. Decide whether email or phone is unique per organization. A patient may not need a login account.

#### `roles`
Organization-defined role such as Admin, Doctor, Receptionist or Cashier. Include `name`, `code`, `description`, `is_system_role`.

#### `permissions`
Stable permission identifiers such as `patients.read`, `appointments.create`, `clinical_notes.read`, `payments.refund`.

#### `user_roles`
Many-to-many mapping of users to roles. Include organization scope and optional branch scope.

#### `role_permissions`
Many-to-many mapping of roles to permissions.

#### `user_branch_access`
Explicit list of branches a user may access.

#### `user_sessions`
Server-side session records. Store a cryptographic hash of the session token, expiry, revocation and device metadata; never store a raw session secret.

### 7.3 Patients

#### `patients`
The core patient record.

Suggested columns:
- `id`, `organization_id`, optional `primary_branch_id`
- `patient_number` (clinic-generated display identifier)
- `first_name`, `middle_name`, `last_name`
- `date_of_birth` (nullable if unknown)
- `gender` (controlled values; allow unknown/not stated where appropriate)
- `preferred_language`
- `primary_phone`, `normalized_phone`
- `email`
- `blood_group` (optional, only if collected and clinically validated)
- `marital_status` (optional)
- `occupation` (optional)
- `notes` (avoid unnecessary sensitive free text)
- `status`, timestamps, `created_by`, `updated_by`

Constraints:
- Unique `(organization_id, patient_number)`.
- Do not assume phone number uniquely identifies a patient.
- Do not hard-delete records with clinical or financial history.
- Avoid collecting fields that the clinic does not need.

#### `patient_contacts`
Additional phone/email contacts with type, value, normalized value, primary flag and verification status.

#### `patient_addresses`
Address records with type, address lines, locality, city, state, postal code, country and primary flag.

#### `patient_identifiers`
Optional identifiers such as clinic MRN or an approved external identifier. Store identifier type, value and issuer. Avoid collecting government identifiers unless there is a valid, documented need and appropriate safeguards.

#### `patient_emergency_contacts`
Contact name, relationship, phone and notes. Access should be restricted.

#### `patient_consents`
Consent or acknowledgement records with purpose, notice/version, status, captured time, capture method and actor. A generic consent flag is not sufficient for every legal purpose; define purposes and evidence requirements with qualified reviewers.

### 7.4 Staff, doctors and schedules

#### `staff_profiles`
Staff employment/profile information linked to a user where applicable. Include employee code, designation, joining date, employment status and branch assignment.

#### `doctor_profiles`
Doctor-specific profile linked to a staff/user record. Include display name, registration details where required, qualification, consultation settings and active status. Restrict access to professional registration data.

#### `specialties`
Controlled specialty catalogue.

#### `doctor_specialties`
Many-to-many doctor/specialty relationship.

#### `doctor_branches`
Maps doctors to branches and records branch-specific availability or consultation settings.

#### `doctor_schedules`
Doctor schedule by branch, weekday, start/end time, effective date range, slot duration, break windows and active status. Store local schedule semantics with branch timezone; generate actual appointment instants consistently.

#### `staff_shifts`
Staff shift and roster information, separate from doctor appointment availability.

### 7.5 Services and appointments

#### `service_categories`
Groups services, e.g. consultation, procedure, diagnostic.

#### `services`
Service catalogue with code, name, description, default fee, currency, duration, tax category, active status and organization/branch applicability.

#### `doctor_service_mappings`
Maps doctors to services, with optional branch-specific fee/duration overrides.

#### `appointments`
Key columns:
- `id`, `organization_id`, `branch_id`
- `patient_id`, `doctor_id`, `service_id`
- `appointment_number`
- `scheduled_start_at`, `scheduled_end_at`
- `status` (requested, confirmed, checked_in, in_consultation, completed, cancelled, no_show, rescheduled)
- `booking_source` (staff, patient_portal, phone, walk_in, integration)
- `reason_for_visit` (limit sensitive free text)
- `created_by`, timestamps

Constraints:
- End must be after start.
- Validate doctor and branch assignment.
- Prevent prohibited overlaps using transaction/locking and suitable database constraints.
- Preserve status history.

#### `appointment_status_history`
Append-only status transitions with previous/new status, actor, timestamp and reason.

#### `appointment_reminders`
Reminder scheduling, channel, status and delivery reference. Do not use as the only source of consent/preference.

### 7.6 Visits and queue

#### `visits`
Represents an actual clinic encounter, which may originate from an appointment or walk-in.

Key columns: `id`, `organization_id`, `branch_id`, `patient_id`, optional `appointment_id`, `visit_number`, `visit_type`, `status`, `check_in_at`, `started_at`, `completed_at`, timestamps.

A patient may have multiple visits. Do not treat an appointment as the clinical encounter itself.

#### `queue_tokens`
Branch/date/queue-specific token number, visit, queue name, priority (if approved), status and timestamps. Unique token rule must be defined per branch, date and queue.

#### `queue_events`
Append-only events such as token created, called, recalled, skipped, started and completed.

### 7.7 Clinical records

#### `consultations`
Visit-linked consultation record with doctor, status, start/end timestamps and signed/finalized metadata.

#### `clinical_notes`
Structured or sectioned notes linked to consultation. Define templates with clinic professionals. Finalized notes should not be silently overwritten.

#### `diagnosis_catalog`
Controlled diagnosis catalogue. Decide whether the clinic needs ICD-10 or another coding system and use a licensed/official source as applicable.

#### `consultation_diagnoses`
Many-to-many link between consultation and diagnosis, including primary/secondary indicator and notes.

#### `patient_allergies`
Patient allergy records with substance, reaction, severity, status, verification and source. Clinical review is required before treating an entry as confirmed.

#### `patient_conditions`
Relevant ongoing or historical conditions, with status, onset/resolution dates and source.

#### `patient_vitals`
Observation records such as blood pressure, pulse, temperature, respiratory rate, oxygen saturation, height and weight. Store units and measurement time. Do not infer missing values.

#### `clinical_amendments`
Append-only correction/amendment record referencing the original clinical record, reason, actor and time.

Clinical terminology, required fields and finalization rules must be approved by qualified clinical users.

### 7.8 Medications and prescriptions

#### `medications`
Clinical medication catalogue, distinct from stock-keeping medicine products. Include generic name, strength, dosage form and route where appropriate.

#### `prescriptions`
Consultation/visit-linked prescription with prescriber, status, issue time, notes and validity details.

#### `prescription_items`
Medication, dose, route, frequency, duration, quantity, unit, instructions and sequence. Medication instructions must be entered/reviewed by an authorized clinician. Avoid hard-coded assumptions about dosage.

### 7.9 Pharmacy and inventory

#### `medicine_categories`
Medicine classification.

#### `medicines`
Clinic stock catalogue, including display name, generic/brand details, strength, dosage form, unit, SKU/barcode and active status.

#### `medicine_batches`
Batch number, medicine, supplier, manufacture/expiry date, purchase cost, selling price, received quantity and current balance. Enforce non-negative stock unless explicitly approved.

#### `stock_locations`
Branch-specific storage location.

#### `stock_movements`
Append-only ledger for receipt, dispensing, return, transfer, adjustment, damage and expiry. Include batch, location, quantity delta, reference type/id, actor and timestamp.

#### `suppliers`
Supplier contact and business details.

#### `purchase_orders`, `purchase_order_items`, `goods_receipts`
Purchasing workflow: order, line items, receipt and batch creation. Do not increase stock merely because a purchase order was drafted.

#### `pharmacy_dispenses`, `pharmacy_dispense_items`
Prescription fulfillment and item-level batch/quantity dispensed. Use a transaction to record dispensing and stock movements together.

#### `stock_adjustments`
Authorized adjustment request, reason, approval and resulting stock movement.

### 7.10 Laboratory

#### `lab_test_categories`
Test grouping.

#### `lab_tests`
Test catalogue, code, name, specimen type, method/units/reference range metadata where appropriate, turnaround estimate and active status. Clinical reference ranges can vary by lab, method, age and other factors; avoid a universal hard-coded range.

#### `lab_orders`
Visit-linked order, ordering clinician, status, priority and timestamps.

#### `lab_order_items`
Individual requested tests, status and performing lab/branch.

#### `lab_samples`
Sample identifier, type, collection time, collector, status, rejection reason and handling metadata.

#### `lab_results`
Result record, value/text, unit, abnormal flag (where clinically defined), entered/verified by and timestamps.

#### `lab_result_components`
Structured components for panel tests where needed. Use a versioned and validated result model.

### 7.11 Billing and finance

#### `invoices`
Invoice header with organization, branch, patient, optional visit, invoice number, issue/due date, status, currency, subtotal, discount, tax, total, balance and actor.

#### `invoice_items`
Line items for services, medicines, lab tests or other approved charges. Store description and unit price snapshots so historic invoices do not change when catalogue prices change.

#### `payments`
Payment transaction record: payment number, method, amount, currency, status, provider reference, received time and cashier.

#### `payment_allocations`
Maps payments to invoices. Supports one payment allocated across multiple invoices or multiple payments against one invoice, if clinic policy allows.

#### `refunds`
Refund request/approval/processing record with original payment reference, amount, reason, status and actor. Refunds should not erase the original payment.

#### `cash_sessions`
Cashier shift opening/closing, opening balance, expected cash, counted cash and variance.

#### `expenses`
Expense transaction with category, branch, amount, currency, date, vendor/reference and approval status.

#### `expense_categories`
Configurable expense types.

#### `tax_rates`
Versioned tax configuration. Tax applicability and invoice format must be reviewed for the clinic's actual business and current requirements.

**Money rules:**
- Use `NUMERIC(14,2)` or a suitable precision.
- Store currency code on financial records.
- Use immutable invoice line snapshots.
- Never calculate totals only in the browser.
- Define rounding rules centrally.
- Reconcile payment gateway webhooks idempotently.
- Preserve credit/refund history.

### 7.12 Documents, communication and consent

#### `documents`
Metadata only: storage key, original filename, MIME type, size, checksum, owner scope, uploaded by, classification and timestamps. Actual bytes live in private object storage.

#### `document_links`
Links a document to a patient, visit, invoice, lab order or other permitted entity. Validate ownership and authorization on every access.

#### `notification_templates`
Channel, language, template key, content and active version. Avoid embedding sensitive health details in messages.

#### `notification_logs`
Recipient reference, channel, template/version, provider ID, status, sent/delivered/failed times and safe error metadata. Restrict access to contact details.

#### `communication_preferences`
Patient channel preferences, purpose, status, source and timestamps. Apply applicable consent and communication rules.

#### `patient_consents`
Keep purpose-specific consent evidence separate from communication preferences.

### 7.13 Governance and audit

#### `audit_logs`
Append-only record of actor, organization, branch, action, entity type/id, timestamp, request ID and safe metadata. Do not store secrets or unnecessary clinical content.

#### `login_events`
Authentication success/failure, user reference if known, timestamp, IP/device metadata subject to privacy policy.

#### `data_export_jobs`
Controlled export request, scope, requester, approval, status, expiry and download record.

#### `retention_jobs`
Tracks scheduled retention/anonymization/deletion operations under an approved policy.

## 8. Relationship and Cardinality Rules

| Parent | Child | Cardinality | Notes |
|---|---|---|---|
| Organization | Branch | 1:N | One organization has branches |
| Organization | User | 1:N | Account belongs to an organization |
| User | Role | M:N | Through `user_roles` |
| Role | Permission | M:N | Through `role_permissions` |
| Organization | Patient | 1:N | Patient record is organization-scoped |
| Patient | Appointment | 1:N | Patient can book multiple appointments |
| Doctor | Appointment | 1:N | Doctor has scheduled appointments |
| Patient | Visit | 1:N | Longitudinal encounter history |
| Appointment | Visit | 0:1 or 1:1 | Walk-in visits have no appointment |
| Visit | Consultation | 1:N or 1:1 | Decide based on multi-doctor workflow |
| Consultation | Prescription | 1:N | A consultation may create prescriptions |
| Prescription | Prescription Item | 1:N | Prescription contains items |
| Visit | Lab Order | 1:N | A visit may request multiple orders |
| Invoice | Invoice Item | 1:N | Header and line items |
| Payment | Payment Allocation | 1:N | Payment can be split across invoices |
| Invoice | Payment Allocation | 1:N | Invoice can receive multiple payments |
| Medicine | Medicine Batch | 1:N | Stock tracked by batch |
| Medicine Batch | Stock Movement | 1:N | Ledger of quantity changes |

Where the clinic's workflow differs, document the chosen cardinality before implementing constraints.

## 9. Status Lifecycle Catalogue

Use controlled values and validate transitions on the backend.

| Entity | Suggested statuses |
|---|---|
| Organization | active, suspended, archived |
| User | invited, active, locked, disabled |
| Patient | active, inactive, merged, deceased (only if needed and governed) |
| Appointment | requested, confirmed, checked_in, in_consultation, completed, cancelled, no_show, rescheduled |
| Visit | registered, waiting, in_consultation, awaiting_tests, awaiting_payment, completed, cancelled |
| Queue token | waiting, called, recalled, in_service, skipped, completed, cancelled |
| Consultation | draft, in_progress, finalized, amended |
| Prescription | draft, issued, partially_dispensed, dispensed, cancelled |
| Lab order | requested, accepted, sample_pending, processing, completed, verified, cancelled |
| Invoice | draft, issued, partially_paid, paid, void, refunded_partially, refunded |
| Payment | pending, succeeded, failed, reversed |
| Refund | requested, approved, processing, completed, rejected, failed |
| Purchase order | draft, submitted, partially_received, received, cancelled |
| Notification | queued, processing, sent, delivered, failed, cancelled |

Do not allow clients to set arbitrary statuses. Implement explicit transition rules and audit every important transition.

## 10. Constraints and Data Integrity

### 10.1 General constraints

- UUID primary keys.
- Foreign keys for all relational references.
- Unique constraints scoped to organization/branch where required.
- `NOT NULL` for required business fields.
- `CHECK` constraints for positive amounts, valid date ranges and allowed statuses.
- `ON DELETE RESTRICT` for clinical and financial relationships in most cases.
- Use soft deletion only where business and legal policy permits.
- Use database transactions for multi-table operations.

### 10.2 Examples

- Appointment `scheduled_end_at > scheduled_start_at`.
- Invoice `total_amount >= 0`.
- Payment `amount > 0`.
- Refund `amount > 0` and not greater than refundable amount.
- Stock movement quantity delta must not be zero.
- Medicine batch expiry date cannot precede manufacture date where both exist.
- Patient number unique within organization.
- Invoice number unique within branch/organization scope.
- Queue token unique within branch/date/queue scope.

### 10.3 Delete behavior

Recommended default:
- Restrict deletion of patients with visits, invoices or clinical records.
- Deactivate users rather than deleting users with audit history.
- Preserve invoices, payments and refunds.
- Cancel appointments rather than deleting them.
- Preserve stock movement history.
- Remove or expire temporary files only according to retention policy.

## 11. Indexing Strategy

Create indexes based on actual query patterns and verify with `EXPLAIN (ANALYZE, BUFFERS)`.

Recommended candidates:

| Table | Candidate index | Query purpose |
|---|---|---|
| `patients` | `(organization_id, patient_number)` UNIQUE | Patient lookup |
| `patients` | `(organization_id, normalized_phone)` | Phone search |
| `appointments` | `(organization_id, branch_id, scheduled_start_at)` | Daily schedule |
| `appointments` | `(doctor_id, scheduled_start_at, status)` | Doctor calendar |
| `appointments` | `(patient_id, scheduled_start_at DESC)` | Patient appointment history |
| `visits` | `(organization_id, branch_id, check_in_at DESC)` | Today's visits |
| `queue_tokens` | `(branch_id, queue_date, queue_name, token_number)` UNIQUE | Queue order |
| `invoices` | `(organization_id, branch_id, issued_at DESC)` | Finance reports |
| `payments` | `(organization_id, received_at DESC)` | Collection reports |
| `medicine_batches` | `(branch_id, medicine_id, expiry_date)` | Batch/expiry lookup |
| `stock_movements` | `(branch_id, medicine_batch_id, created_at DESC)` | Stock ledger |
| `lab_orders` | `(branch_id, status, created_at)` | Pending lab queue |
| `audit_logs` | `(organization_id, created_at DESC)` | Audit search |

For case-insensitive search, consider normalized columns or PostgreSQL extensions such as `pg_trgm`, after reviewing privacy and query requirements. Avoid indexing every column.

## 12. Transactions and Critical Business Operations

### 12.1 Appointment creation

Within a transaction:
1. Validate organization and branch access.
2. Validate patient and doctor.
3. Re-check doctor schedule and slot availability.
4. Prevent overlap using an appropriate locking/constraint strategy.
5. Create appointment.
6. Create status history.
7. Commit.
8. Enqueue notification reliably after commit (or use an outbox).

### 12.2 Patient check-in

Within a transaction:
1. Validate appointment or walk-in details.
2. Create visit.
3. Create queue token.
4. Record queue event.
5. Update appointment/visit state.
6. Commit.

### 12.3 Invoice creation

Within a transaction:
1. Validate visit and charge permissions.
2. Load current service/product prices.
3. Calculate subtotal, discount, tax and total on the server.
4. Store immutable line-item snapshots.
5. Generate invoice number safely.
6. Create invoice and items.
7. Commit.

### 12.4 Payment collection

Within a transaction:
1. Validate invoice and amount.
2. Create payment record.
3. Create payment allocation(s).
4. Recalculate invoice balance.
5. Update invoice status.
6. Record audit event.
7. Commit.

Use idempotency keys for external payment callbacks to avoid duplicate payment records.

### 12.5 Pharmacy dispensing

Within a transaction:
1. Validate prescription and dispensing permission.
2. Validate medicine, batch, expiry and available quantity.
3. Create dispensing and line items.
4. Create stock movement records.
5. Update any maintained stock balance safely.
6. Update prescription fulfillment status.
7. Commit.

### 12.6 Laboratory result release

Within a transaction:
1. Validate lab order and result-entry permission.
2. Save result values and units.
3. Record verifier and verification time.
4. Update result/order status.
5. Record audit event.
6. Commit.

## 13. Security and Privacy Requirements

- Enforce organization and branch scoping on every relevant query.
- Use RBAC plus resource-level rules.
- Protect clinical notes, allergies, prescriptions and reports.
- Keep passwords hashed using Argon2id or a suitably configured password-hashing algorithm.
- Store only hashed session tokens.
- Encrypt transport with HTTPS/TLS.
- Use managed encryption for database backups and object storage.
- Keep secrets outside the database and source repository.
- Restrict database roles by application responsibility.
- Do not expose raw database IDs as authorization.
- Avoid writing medical content, passwords, tokens or full payment details to application logs.
- Maintain access and change audit history for sensitive operations.
- Use synthetic data in development and testing.
- Define access review, incident response and retention processes.

**India-specific review:** Before production, obtain qualified review of applicable privacy and healthcare requirements in force at launch, including the Digital Personal Data Protection framework and any applicable health-record, professional, messaging and payment obligations. This document is not legal advice.

## 14. Data Retention, Archival and Deletion

Create a data-retention matrix approved by the clinic and qualified legal/privacy reviewers.

For each data category define:
- Purpose
- Data owner/controller responsibility
- Retention period
- Legal or operational basis
- Archive format
- Access during retention
- Deletion/anonymization process
- Backup expiry behavior
- Legal hold procedure

Do not invent a universal retention period for all clinical records. Requirements may vary by record type and applicable law.

## 15. Backup and Disaster Recovery

Recommended operational controls:
- Automated encrypted database backups.
- Point-in-time recovery if supported by the chosen database service.
- Separate backup access credentials.
- Backup retention policy.
- Object-storage versioning or backup strategy for documents.
- Periodic restore drills.
- Documented recovery time objective (RTO) and recovery point objective (RPO).
- Monitoring for backup failures.
- Disaster recovery runbook.

A backup is not proven until a restore has been tested.

## 16. Migration and Versioning Strategy

- Keep every schema change in a version-controlled migration.
- Never make untracked manual production schema changes.
- Review destructive migrations carefully.
- Prefer expand-and-contract changes for zero/low downtime.
- Back up before high-risk migrations.
- Test migrations against realistic synthetic datasets.
- Keep application and migration versions compatible.
- Maintain rollback or forward-fix procedures.
- Do not edit an already-applied migration; create a new migration.

## 17. Seed Data Strategy

Seed only non-sensitive reference data:
- System permission keys
- Default role templates
- Service categories
- Supported locales
- Default currency/timezone settings
- Medicine/test catalogue only from an approved source

Do not seed real patient data or invented clinical reference ranges. Use clearly synthetic patients for development and demos.

## 18. Testing Strategy

### 18.1 Database tests
- Foreign key integrity.
- Unique constraints.
- Check constraints.
- Transaction rollback.
- Concurrent appointment booking.
- Concurrent stock dispensing.
- Payment idempotency.
- Tenant isolation.
- Branch isolation.
- Audit record creation.
- Migration upgrade and restore.

### 18.2 Critical scenario tests
1. Create a patient and book an appointment.
2. Prevent two users from booking the same unavailable slot.
3. Register a walk-in and issue a unique queue token.
4. Complete a consultation and create a prescription.
5. Generate an invoice and record multiple/partial payments if allowed.
6. Process a refund without deleting original payment history.
7. Dispense a batch-tracked medicine and update stock.
8. Enter and verify a lab result.
9. Prevent a user from reading another organization's patient record.
10. Restore a backup and verify document references.

## 19. Reporting and Analytics Data

Start with SQL views or carefully designed aggregate queries for:
- Daily appointments
- Patient visits
- Queue waiting times
- Doctor utilization
- Daily collections
- Outstanding invoices
- Refund summaries
- Pharmacy stock and expiry
- Lab order turnaround
- Expenses

Use read replicas, materialized views or a reporting warehouse only when measured reporting load justifies them. Ensure reports obey the same authorization and tenant boundaries as operational screens.

## 20. Optional Future Modules

These are extension points, not mandatory first-release requirements:

- Insurance/TPA policies and claims
- Referrals
- Teleconsultation sessions
- Home sample collection
- Equipment and asset management
- Maintenance schedules
- Multi-branch stock transfers
- Patient portal accounts
- ABDM interoperability
- Accounting integrations
- Data warehouse / advanced analytics

Design each optional module only after confirming a real business need and applicable compliance requirements.

## 21. Implementation Sequence

1. Confirm clinic workflow and data ownership.
2. Finalize organization/branch scope.
3. Finalize identity, roles and permission matrix.
4. Create patient, doctor and staff core tables.
5. Create appointment, visit and queue tables.
6. Create consultation and prescription tables.
7. Create invoice and payment tables.
8. Add pharmacy and inventory if required.
9. Add laboratory if required.
10. Add documents, notifications and audit.
11. Add indexes and performance tests.
12. Complete security, backup, restore and UAT reviews.

Build vertical slices and validate each module with the clinic before expanding.

## 22. Pre-Production Readiness Checklist

### Data model
- [ ] Every required business entity identified
- [ ] Organization and branch scope documented per table
- [ ] ERD reviewed by development team and clinic stakeholders
- [ ] Primary and foreign keys defined
- [ ] Unique and check constraints reviewed
- [ ] Status lifecycle and transition rules documented
- [ ] Data dictionary approved

### Clinical and patient data
- [ ] Patient identifiers and duplicate workflow confirmed
- [ ] Clinical fields approved by qualified clinical users
- [ ] Amendment/finalization policy defined
- [ ] Allergy and vital-sign units/validation defined
- [ ] Consent and document workflows reviewed

### Finance and operations
- [ ] Invoice numbering policy defined
- [ ] Currency and rounding rules defined
- [ ] Payment allocation and refund rules defined
- [ ] Pharmacy batch/expiry and stock ledger reviewed
- [ ] Laboratory sample/result verification workflow reviewed

### Security and governance
- [ ] RBAC and resource-level permissions tested
- [ ] Cross-organization isolation tested
- [ ] Cross-branch isolation tested
- [ ] Audit events defined
- [ ] Secrets and file access protected
- [ ] Retention and deletion matrix approved
- [ ] Applicable privacy/compliance review completed

### Operations
- [ ] Migrations version-controlled
- [ ] Backup and restore tested
- [ ] Monitoring and alerting configured
- [ ] Performance indexes reviewed with query plans
- [ ] Synthetic test data prepared
- [ ] Production release and rollback plan approved

## 23. Final Recommendation

Use PostgreSQL with a normalized relational model, UUID primary keys, organization/branch scoping, explicit foreign keys, carefully chosen unique constraints, append-only financial/stock/audit ledgers and transactions for critical workflows.

Keep patient records separate from login accounts. Keep visits separate from appointments. Keep clinical medication catalogues distinct from pharmacy stock products. Keep invoices separate from payments and link them through payment allocations. Keep lab orders separate from results. These boundaries make the system easier to audit, extend and maintain.

The accompanying SQL file provides a starter DDL for the core schema. It must be reviewed, tested and extended through migrations before production. The final schema should be derived from the validated clinic workflows and the final ERD, not copied blindly.

---

# Appendix A — Recommended Naming and Type Reference

| Data | PostgreSQL type |
|---|---|
| Primary identifier | `UUID` |
| Human-readable code | `VARCHAR` |
| Long notes | `TEXT` |
| Date only | `DATE` |
| Time of day | `TIME` |
| Absolute timestamp | `TIMESTAMPTZ` |
| Money | `NUMERIC(14,2)` or reviewed precision |
| Percentage/rate | `NUMERIC(7,4)` or reviewed precision |
| True/false | `BOOLEAN` |
| Structured metadata | `JSONB` only where appropriate |
| Currency | `CHAR(3)` |
| Locale | `VARCHAR(10)` |

# Appendix B — Critical Modeling Decisions

1. A patient is not necessarily a login user.
2. An appointment is not the same thing as a visit.
3. A visit may contain multiple clinical activities.
4. A consultation is not the same thing as a prescription.
5. A clinical medication definition is not the same as a pharmacy stock item.
6. A purchase order is not a goods receipt.
7. Stock balance must be supported by stock movement history.
8. An invoice is not a payment.
9. A payment can be allocated to one or more invoices.
10. A refund must preserve the original payment history.
11. A lab order is not a lab result.
12. A document's metadata is not its file content.
13. A role is not the same as a permission.
14. Hiding a UI action is not backend authorization.
15. Organization and branch scope must be enforced in the data access layer.

**End of document.**
