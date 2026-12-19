# General Clinic Automation — Single-Clinic Production Database Design

**Database:** PostgreSQL 15+  
**Architecture:** Single clinic, single operational database  
**Timezone:** `Asia/Kolkata`  
**Currency default:** INR  
**Primary key strategy:** UUID (`gen_random_uuid()`); append-only event/audit tables use `BIGSERIAL`.

> This is a production-oriented baseline schema, not a declaration of legal or clinical compliance. Before deployment, validate workflows with the clinic, review applicable Indian healthcare/privacy/tax requirements with qualified professionals, run migration tests, security review, load tests, and backup-restore drills.

## 1. Architecture decisions

- One clinic and one database. No `tenant_id`, `organization_id`, or branch dimension is included.
- PostgreSQL is the source of truth. Business rules that require multiple-row consistency must run in transactions.
- Money uses `NUMERIC`, never `REAL` or `DOUBLE PRECISION`.
- Timestamps use `TIMESTAMPTZ`; the clinic timezone is stored in `clinic_profile`.
- Medical documents are stored in private object storage. PostgreSQL stores storage keys and metadata, not large binary files.
- Passwords and tokens are stored only as strong hashes. Sensitive identifiers and secrets require application-layer encryption.
- Clinical notes and laboratory results require signed/released states and amendment history.
- Stock is represented by an append-only movement ledger; do not manually edit an on-hand quantity field.

## 2. Included modules and tables

| Module | Tables |
|---|---|
| Clinic configuration | `clinic_profile`, `clinic_settings`, `service_categories`, `services`, `document_types` |
| Authentication and RBAC | `users`, `roles`, `permissions`, `role_permissions`, `user_roles`, `user_sessions`, `password_reset_tokens`, `login_events` |
| Staff and doctors | `staff`, `staff_documents`, `specialties`, `doctors`, `doctor_specialties`, `doctor_schedule_templates`, `doctor_schedule_exceptions` |
| Patients | `patients`, `patient_addresses`, `patient_emergency_contacts`, `patient_identifiers`, `patient_consents`, `patient_contacts_preferences` |
| Appointments and visits | `appointments`, `appointment_status_history`, `visits`, `queue_tokens`, `queue_events` |
| EMR | `patient_allergies`, `patient_medical_conditions`, `patient_medication_history`, `vitals`, `consultations`, `consultation_diagnoses`, `clinical_notes`, `consultation_amendments`, `clinical_procedures` |
| Prescriptions | `medicine_categories`, `manufacturers`, `medicines`, `prescriptions`, `prescription_items` |
| Pharmacy | `suppliers`, `stock_locations`, `medicine_batches`, `purchase_orders`, `purchase_order_items`, `goods_receipts`, `goods_receipt_items`, `stock_movements`, `pharmacy_sales`, `pharmacy_sale_items`, `pharmacy_returns`, `pharmacy_return_items` |
| Laboratory | `lab_categories`, `lab_tests`, `lab_test_parameters`, `lab_orders`, `lab_order_items`, `lab_samples`, `lab_results`, `lab_reports` |
| Billing and payments | `invoices`, `invoice_items`, `invoice_tax_breakdowns`, `payments`, `payment_allocations`, `refunds`, `discounts` |
| Expenses and cash | `expense_categories`, `expenses`, `cash_register_sessions` |
| HR basics | `staff_attendance`, `leave_types`, `staff_leave_requests` |
| Documents and communication | `documents`, `patient_documents`, `visit_documents`, `notification_templates`, `notification_logs`, `communication_preferences` |
| Governance | `audit_logs`, `data_access_logs`, `data_retention_jobs` |

## 3. Important data modelling rules

### Patients
- `patient_number` is the clinic's internal unique identifier.
- Do not require a government identity number to register a patient unless there is a verified operational/legal need.
- Store sensitive identifiers encrypted. The optional fingerprint column is for keyed lookup/deduplication and must be generated with a secret key, not a plain hash.
- Age fields should not be treated as the permanent source of truth when date of birth is known.

### Appointments and queue
- Appointment lifecycle changes must also write to `appointment_status_history`.
- Queue token creation must be concurrency-safe. Generate the next number inside a transaction, using a per-date/per-doctor counter or an advisory lock.
- A booking service must check schedule templates, exceptions, duration overlap, and doctor availability atomically.

### EMR
- `consultations` contains the encounter-level structured narrative.
- `consultation_diagnoses`, `vitals`, and `clinical_notes` are separate for queryability.
- Once signed, clinical records should not be silently overwritten. Amendments must record author, reason, timestamp, and before/after snapshots.
- Confirm the clinical template with the doctors; specialty-specific examination fields may require additional structured tables.

### Pharmacy inventory
- `stock_movements.quantity_delta` is the inventory ledger. Receipts add stock; dispensing/sales subtract stock; returns/adjustments use explicit movement types.
- Current stock is a derived aggregate by medicine, batch, and stock location.
- Use `SELECT ... FOR UPDATE` on affected batch/location balances (or a transactionally maintained balance table) to avoid overselling under concurrent requests.
- FEFO (first-expiry-first-out) should be applied by the dispensing service.
- Never delete posted stock movements; reverse them with compensating movements.

### Laboratory
- A test can have multiple parameters with units and reference ranges.
- Results preserve snapshots of parameter name, unit, and reference range so later catalogue changes do not rewrite historical reports.
- Verification and report release must be permission-controlled and audited.
- Age/sex/pregnancy-specific reference ranges may require a separate range table before clinical deployment.

### Billing and payments
- Invoice line values and tax breakdowns are snapshots; changing a service's current price must not alter issued invoices.
- Payment allocation supports one payment against one or more invoices.
- Payment gateway callbacks need idempotency keys and signature verification in the application.
- Enforce refund totals not exceeding captured/allocated amounts in a transaction.
- Tax treatment and invoice numbering must be validated with the clinic's accountant and current Indian tax rules.

## 4. Constraints and indexes

The SQL file includes:
- Primary and foreign keys
- Unique identifiers and natural-key uniqueness where appropriate
- `CHECK` constraints for positive quantities, valid ranges, enumerated states, and date ordering
- Indexes for common patient, appointment, queue, inventory, laboratory, billing, notification, and audit queries
- `updated_at` triggers on key mutable entities

Additional production constraints should be added after workflow validation:
- Exclusion constraint or transaction-level overlap protection for doctor appointment time ranges.
- Conditional uniqueness for a single primary patient address or primary doctor specialty, if required.
- More rigorous cross-table consistency checks (e.g. visit patient must match appointment patient).
- Stock balance controls and invoice/payment aggregate invariants.

## 5. Required application-level transaction boundaries

1. **Appointment booking:** lock/check doctor schedule and existing appointments, then insert appointment and status event.
2. **Check-in:** create visit and queue token atomically.
3. **Consultation signing:** validate required fields, sign consultation, write audit event, and prevent ordinary edits.
4. **Pharmacy dispensing:** lock batch balance, validate expiry/available quantity, insert sale lines and stock movements atomically.
5. **Goods receipt:** insert receipt and items, create/update batch records, and insert positive stock movements atomically.
6. **Invoice issue:** calculate line/tax totals server-side, persist invoice and line snapshots, then transition to issued.
7. **Payment:** create payment and allocations atomically; use idempotency for external gateway events.
8. **Refund:** validate refundable balance, create refund, and update invoice/payment state atomically.
9. **Lab result release:** ensure required results are verified, create/version report, and log release.

## 6. Security and deployment checklist

- Use separate PostgreSQL roles for migrations, application runtime, reporting, and backup.
- Runtime role must not own tables or have DDL privileges.
- Require TLS for database connections and encrypt disks/backups.
- Store database credentials, API keys, encryption keys, and payment secrets in a secrets manager.
- Use Argon2id (or an appropriately configured bcrypt implementation) for password hashing.
- Hash refresh tokens and reset tokens before storage.
- Apply least-privilege RBAC in the backend on every request; hiding UI controls is not authorization.
- Log reads of sensitive patient records where appropriate, and avoid placing clinical details in general application logs.
- Define retention/deletion rules with legal and clinical review; do not blindly cascade-delete medical or financial records.
- Set up point-in-time recovery and routinely test restoration.
- Monitor slow queries, deadlocks, connection pool saturation, disk growth, and failed jobs.
- Use migration review and rollback plans; do not make ad-hoc production schema edits.

## 7. Important items requiring clinic-specific validation

This baseline intentionally does not assume every clinic needs every capability. Confirm before adding:
- Insurance/TPA, claims, pre-authorizations, and payer remittances.
- Full double-entry accounting/general ledger, bank reconciliation, and payroll.
- Telemedicine, referrals, inpatient/day-care, procedures, and bed management.
- ABDM/ABHA integration and any applicable interoperability workflows.
- Specialty-specific clinical templates and structured examination systems.
- Multiple pharmacies, multiple labs, or external diagnostic partners.
- Advanced inventory transfers, purchase returns, supplier credit notes, and batch recalls.
- Detailed tax invoice requirements and e-invoicing applicability.
- Patient portal identity model and guardian/minor patient workflows.

## 8. Build and validation sequence

1. Confirm clinic workflows and module scope.
2. Review every field with clinic stakeholders and the backend developer.
3. Generate an ERD from the SQL and review all cardinalities.
4. Apply schema in a disposable PostgreSQL database through migrations.
5. Add automated tests for constraints, concurrency, transaction rollback, and access control.
6. Load realistic synthetic data and run query/load tests.
7. Run security review and restore a backup into a clean environment.
8. Only then approve a production release.

## 9. Deliverables

- `Clinic_Single_Clinic_Production_PostgreSQL.sql` — DDL, constraints, indexes, and triggers.
- `Clinic_Single_Clinic_Production_Database_Design.md` — architecture, module inventory, design rules, operational requirements, and validation checklist.

**Important:** The schema is a substantial production-oriented foundation, but it is not yet a certified, fully validated production release. It needs a clinic workflow review and a test migration. Payroll, full double-entry accounting, insurance claims, ABDM, and advanced specialty-specific EMR are deliberately identified as extensions rather than falsely represented as complete.
