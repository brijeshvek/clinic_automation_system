# NEXVORA — Odoo System Architecture

**Document:** System Architecture Specification  
**Product:** NEXVORA — General Clinic Automation System  
**Version:** 1.0  
**Target:** Odoo 19.0 (pin the exact patch/build before implementation)  
**Database:** PostgreSQL supported by the selected Odoo release  
**Initial deployment:** One clinic/company; branch-ready data model  
**Status:** Complete architecture baseline for detailed implementation; not yet deployed or production-validated.

---

## 1. Purpose

This document defines the target architecture for implementing NEXVORA as a healthcare operations application built on Odoo. It replaces the previous independent Next.js + NestJS + Prisma architecture.

NEXVORA will be delivered as independent custom Odoo addons. Standard Odoo applications will be reused for contacts, employees, calendar, inventory, purchasing, accounting, website and portal where their semantics fit the clinic's workflows.

This is an implementation specification, not a claim that every listed feature already exists. Custom functionality must be developed, tested and accepted module by module.

## 2. Product objectives

1. Maintain reliable patient identity and registration.
2. Manage doctor schedules, appointments, walk-ins and queue tokens.
3. Maintain longitudinal clinical records, encounters, diagnoses, allergies, vitals and prescriptions.
4. Manage pharmacy products, batches, expiry, dispensing and stock movements.
5. Manage laboratory catalogues, orders, samples, results and verification.
6. Use Odoo Accounting as the financial source of truth for invoices, payments, refunds and reconciliation.
7. Provide role-specific screens and strict record-level access controls.
8. Provide patient portal and public booking only after identity verification and privacy controls are designed.
9. Support English, Gujarati and Hindi where translations are available.
10. Start with one clinic while avoiding design decisions that block future branch support.

## 3. Scope

### 3.1 Initial scope

- Authentication and user administration through Odoo users and groups.
- Clinic/company and branch configuration.
- Patient registration and patient identity.
- Doctor and staff profiles.
- Appointment scheduling and status history.
- Walk-in registration and queue management.
- Clinical encounters and medical records.
- Prescription creation, authorization and printing.
- Pharmacy inventory and dispensing.
- Laboratory orders, samples, results and verification.
- Billing, payments, credit notes/refunds using Odoo Accounting.
- Suppliers, purchasing, expenses and standard accounting.
- Notifications and consent/opt-out preferences.
- Reports, documents, audit events and patient portal.
- Website and public appointment requests, subject to abuse prevention.

### 3.2 Optional/later scope

- Complex multi-company operations.
- WhatsApp Business Platform automation.
- Payment gateway integrations.
- External laboratory integrations.
- Telemedicine and video consultation.
- Home sample collection.
- Insurance/TPA and corporate billing.
- Equipment maintenance and fixed-asset extensions.
- AI-assisted administration/documentation.
- Offline-first data capture and synchronization.

### 3.3 Non-goals for first release

- Replacing Odoo Accounting with a custom ledger.
- Maintaining a second independent inventory quantity ledger.
- Storing payment card data.
- Allowing AI to make or finalize clinical decisions.
- Giving every employee unrestricted access to all patient records.

## 4. Architecture principles

1. **Odoo-native first:** Use Odoo ORM, models, access controls, views, actions, reports, scheduled actions and supported integration interfaces.
2. **Separate addons:** Do not patch Odoo core source or put custom logic inside standard addons.
3. **Single source of truth:** `res.partner` is the contact identity; `account.move` is the invoice/accounting source; stock moves/quants/lots are inventory sources.
4. **Clinical integrity:** Signed records are immutable in normal workflows. Corrections use amendments/addenda with attribution.
5. **Least privilege:** Use model access rights, record rules, field groups and explicit server-side checks.
6. **Privacy by design:** Minimize collection, exposure in notifications and logs; define retention/access policies.
7. **Transactional workflows:** Critical multi-step operations run in one server-side business method/transaction.
8. **Traceability:** Important clinical, financial, stock and security events must be attributable.
9. **Branch-ready, not prematurely multi-company:** Include branch references on applicable transactions while using one Odoo company initially unless the legal structure requires more.
10. **Upgradeability:** Keep Odoo version, dependencies and custom addons under version control; test upgrades on staging.

## 5. High-level architecture

```mermaid
flowchart TB
    U[Clinic Users] --> WEB[Odoo Web Client]
    P[Patients] --> PORTAL[Odoo Portal / Website]
    EXT[Approved External Systems] --> API[Authenticated Integration Endpoints]
    WEB --> APP[Odoo Application Server]
    PORTAL --> APP
    API --> APP
    APP --> CORE[Odoo Core and Standard Apps]
    APP --> NX[NEXVORA Custom Addons]
    CORE --> ORM[Odoo ORM and Security]
    NX --> ORM
    ORM --> DB[(PostgreSQL)]
    APP --> FS[(Odoo Filestore)]
    APP --> MSG[Email / SMS / WhatsApp Providers]
    APP --> JOB[Scheduled Actions / Queue Workers]
    DB --> BACKUP[Encrypted Backup Storage]
    FS --> BACKUP
```

### 5.1 Presentation layer

- Odoo Web Client for reception, doctors, pharmacists, lab staff, cashiers and administrators.
- XML views: list, form, kanban, calendar, search, pivot and graph where suitable.
- OWL components for focused interactive interfaces such as queue display, token calling or specialized dashboards.
- QWeb reports for prescriptions, lab reports, receipts and clinic documents.
- Odoo Website/Portal for public pages and patient-facing functionality.
- Responsive behavior must be tested on desktop, tablet and mobile. Do not assume every backend view is automatically an ideal mobile experience.

### 5.2 Application layer

- Standard Odoo models and apps.
- NEXVORA Python models and business methods.
- Controllers only for specific webhooks or external-facing routes where needed.
- Server-side validation and authorization.
- Scheduled actions for reminders, expiry checks and recurring jobs.
- Queue infrastructure only where the selected Odoo deployment and a supported queue addon justify it.

### 5.3 Data layer

- PostgreSQL managed through Odoo ORM.
- Odoo filestore for attachments unless a reviewed external storage integration is introduced.
- Database and filestore backups must be coordinated.
- No direct application writes to Odoo tables outside supported ORM/migration procedures.

## 6. Technology baseline

| Layer | Standard |
|---|---|
| ERP framework | Odoo 19.0; pin exact patch/build |
| Backend | Python version supported by selected Odoo build |
| ORM | Odoo ORM |
| Database | PostgreSQL version supported by selected Odoo build |
| Web client | Odoo Web Client |
| Custom interactive UI | OWL; JavaScript/TypeScript only where supported by Odoo asset pipeline |
| Views/actions | XML |
| Reports | QWeb |
| Styling | SCSS/CSS through addon assets |
| Source control | Git |
| Local development | Odoo source or official image + PostgreSQL |
| CI | Lint, addon install/upgrade tests, unit/integration tests |
| Production | Odoo.sh or maintained self-hosted deployment |
| Monitoring | Application logs, PostgreSQL metrics, host metrics and alerting |

**Version rule:** Confirm the exact Odoo release, edition, supported Python version and PostgreSQL version from official documentation before pinning Docker images or CI runners.

## 7. Standard Odoo capability reuse

| NEXVORA capability | Odoo foundation | Extension strategy |
|---|---|---|
| Patient/contact identity | `res.partner` | Link dedicated patient profile to a partner |
| User accounts | `res.users` | Add NEXVORA groups and access policies |
| Roles | `res.groups`, ACLs, record rules | Add clinic-specific groups/rules |
| Doctors/staff | `hr.employee` when HR is installed | Add doctor profile linked to employee |
| Calendar | `calendar.event` | Use for calendar display/integration if semantics fit; appointment remains authoritative |
| Medicine/service catalogue | `product.template`, `product.product` | Add clinical product metadata |
| Batches/expiry | `stock.lot` | Use lot tracking and expiration support |
| Stock | `stock.quant`, `stock.move`, pickings | Configure locations, lots and stock workflows |
| Purchasing | `purchase.order` | Extend vendor and clinic procurement workflows |
| Invoices/credit notes | `account.move`, `account.move.line` | Add patient, encounter and branch references |
| Payments | `account.payment` and reconciliation models | Preserve accounting workflow |
| HR | Employees/leave/attendance apps if installed | Reuse standard HR capabilities |
| Website/portal | Website and Portal apps | Add controlled patient pages/controllers |
| Messaging | Mail framework and configured providers | Add consent-aware notification orchestration |

Exact model names, fields, extension points and app availability must be verified against the pinned Odoo build and edition. Declare only actual addon dependencies in each `__manifest__.py`.

## 8. Custom addon architecture

### 8.1 Addon catalogue

| Addon | Responsibility |
|---|---|
| `nexvora_base` | Shared mixins, clinic/branch helpers, sequences and common configuration |
| `nexvora_patient` | Patient profile, identity, consent, duplicate review |
| `nexvora_doctor` | Doctor profile, specialty, schedules and availability |
| `nexvora_appointment` | Appointment lifecycle, slot validation and waitlist |
| `nexvora_queue` | Check-in, tokens, queue state and display |
| `nexvora_emr` | Encounters, clinical notes, vitals, diagnoses, allergies and history |
| `nexvora_prescription` | Prescription header/lines, signing and print |
| `nexvora_pharmacy` | Dispensing and medicine workflows over Odoo stock |
| `nexvora_lab` | Test catalogue, orders, samples, parameters, results and verification |
| `nexvora_billing` | Patient/encounter references and clinic billing workflows over Accounting |
| `nexvora_documents` | Document metadata, ownership, version references and print actions |
| `nexvora_consent` | Consent and communication preferences |
| `nexvora_notification` | Templates, outbox, delivery attempts and provider adapters |
| `nexvora_portal` | Patient portal controllers and access checks |
| `nexvora_website` | Public clinic information and booking requests |
| `nexvora_audit` | Sensitive access/change audit events and export history |
| `nexvora_reports` | Operational and management reports |
| `nexvora_equipment` | Equipment, maintenance and calibration (optional) |
| `nexvora_integration` | Webhooks, external provider configuration and retries |

The dependency graph must be acyclic. Keep shared helpers in `nexvora_base`; it must not depend on patient, EMR or billing.

### 8.2 Suggested repository layout

```text
nexvora/
├── addons/
│   ├── nexvora_base/
│   ├── nexvora_patient/
│   ├── nexvora_doctor/
│   ├── nexvora_appointment/
│   ├── nexvora_queue/
│   ├── nexvora_emr/
│   ├── nexvora_prescription/
│   ├── nexvora_pharmacy/
│   ├── nexvora_lab/
│   ├── nexvora_billing/
│   ├── nexvora_documents/
│   ├── nexvora_consent/
│   ├── nexvora_notification/
│   ├── nexvora_portal/
│   ├── nexvora_website/
│   ├── nexvora_audit/
│   ├── nexvora_reports/
│   ├── nexvora_equipment/
│   └── nexvora_integration/
├── config/odoo.conf.example
├── deployment/docker-compose.yml
├── docs/
├── scripts/
├── tests/
├── .gitignore
└── README.md
```

Typical addon structure:

```text
nexvora_example/
├── __init__.py
├── __manifest__.py
├── models/
├── wizard/
├── controllers/
├── security/
│   ├── groups.xml
│   ├── ir.model.access.csv
│   └── record_rules.xml
├── data/
├── views/
├── reports/
├── static/src/
├── demo/
└── tests/
```

## 9. Core business workflows

### 9.1 Patient registration

1. Search for possible existing patients using configured matching signals.
2. Create or select a `res.partner`.
3. Create one `nexvora.patient` profile linked to that partner.
4. Assign a patient code using an Odoo sequence.
5. Capture required demographics and consent/preferences only.
6. Record who registered/updated the profile.
7. Send confirmation only when communication rules permit it.

Do not automatically merge based only on matching phone number or name. Use a review-and-approval process.

### 9.2 Appointment and queue

1. Receptionist or patient requests a slot.
2. Server checks doctor schedule, clinic hours, leave, existing bookings, duration and branch.
3. Server creates appointment through a controlled method.
4. Patient checks in.
5. Queue token is generated with a branch/doctor/date-specific sequence or counter.
6. Doctor calls the next eligible token.
7. Starting consultation creates or links an encounter.
8. State transitions and timestamps are retained.

Two simultaneous bookings for the same doctor/time must not both succeed. Use transaction-safe locking or a reviewed database constraint. A search-before-create Python check alone is insufficient under concurrency.

### 9.3 Clinical encounter

1. Doctor opens an authorized patient and encounter.
2. Records complaint, history, vitals, assessment and plan.
3. Adds diagnosis, prescription and lab orders as applicable.
4. Saves draft.
5. Reviews and signs/finalizes.
6. Signed/closed record is locked for ordinary edits.
7. Corrections are linked amendments with reason, author and timestamp.

Templates may support structured entry but must not silently create diagnoses/orders without clinician confirmation.

### 9.4 Pharmacy

1. Authorized clinician issues prescription.
2. Pharmacist verifies prescription and patient.
3. Pharmacist selects product and appropriate lot/batch.
4. Dispensing creates corresponding stock operation.
5. Invoice/payment links to Odoo Accounting as configured.
6. Returns/reversals use auditable return operations; completed stock moves are not deleted.

Use FEFO where appropriate and enforce batch/expiry policies for tracked products.

### 9.5 Laboratory

1. Authorized clinician creates lab order.
2. Order lines reference configured test catalogue.
3. Sample is collected and assigned unique accession/barcode.
4. Processing and result entry are recorded.
5. Authorized user verifies results.
6. Critical-result handling follows approved clinic escalation policy.
7. Final report is issued and visible only to authorized recipients.

Reference ranges may depend on age, sex, method, units and laboratory configuration. Do not encode one universal range for every patient.

### 9.6 Billing and payment

- Use Odoo `account.move` for invoices and credit notes.
- Use Odoo payment and reconciliation workflows.
- Add patient/encounter/branch references to relevant financial documents.
- Support partial payments through accounting registration/reconciliation.
- Refunds use correct reversal/refund accounting workflow.
- Verify provider events; do not mark invoices paid merely from a browser redirect.
- Keep financial adjustments traceable.

## 10. Security architecture

### 10.1 Security layers

1. Authentication through Odoo and supported MFA configuration.
2. Model access through `ir.model.access.csv`.
3. Record access through `ir.rule` domains.
4. Field restrictions through field `groups` where appropriate.
5. Explicit server-side authorization for high-risk business methods.
6. Portal ownership/relationship validation on every record.
7. Infrastructure controls: HTTPS, secret management, restricted database access and backups.
8. Audit events for designated sensitive records and operations.

### 10.2 Role matrix

| Role | Patient demographics | Clinical records | Appointments | Pharmacy | Lab | Accounting |
|---|---|---|---|---|---|---|
| Owner/admin | Policy-based | Explicitly granted | Manage | Manage | Manage | Manage |
| Doctor | Assigned/authorized | Create/read/sign per policy | Own schedule/patients | Prescription-related | Order/read relevant results | Limited |
| Receptionist | Register/update limited | No default clinical detail | Manage | No | No | Collect only if authorized |
| Pharmacist | Minimum necessary | Prescription minimum necessary | Limited | Dispense/manage | No | Pharmacy billing if authorized |
| Lab technician | Minimum necessary | Order-relevant minimum | No | No | Process/enter results | No |
| Cashier | Minimum necessary | No | Limited | Sales if assigned | No | Collect/receipt |
| Accountant | Minimum necessary | No | No | Financial view only | No | Accounting |
| Patient portal user | Own profile | Only released records | Own bookings | Own released prescriptions | Own released reports | Own invoices/payments |

This is a starting matrix; clinic owners must approve final access rules and test them with separate user accounts.

### 10.3 Auditable events

- Patient profile access and updates.
- Clinical record view, creation, signing, amendment and export.
- Prescription issue and change.
- Lab result entry, verification and release.
- Invoice issue, payment, refund and reconciliation.
- Stock adjustment, dispensing and return.
- Permission/group changes.
- Data exports and relevant portal access failures.

Do not log passwords, access tokens, full clinical note bodies or unnecessary personal data.

## 11. API and integration strategy

### 11.1 Integration approach

- Use Odoo model methods and ORM internally.
- Use supported Odoo external API facilities for authenticated server-to-server integrations after confirming availability/licensing for the selected edition/plan.
- Use custom controllers only for dedicated webhooks, public booking or tailored contracts.
- Keep public routes minimal, rate-limited and abuse-resistant.
- Never expose unrestricted model access to browser clients.

### 11.2 Integration catalogue

| Integration | Purpose | Controls |
|---|---|---|
| WhatsApp Business provider | Approved reminders/conversations | Opt-in, templates, webhook verification, logs |
| SMS provider | OTP/reminders | Consent, rate limits, expiry, callback validation |
| Email | Receipts/notifications | Minimize sensitive content, bounce tracking |
| Payment gateway | Online payments | Signature verification, idempotency, reconciliation |
| External laboratory | Orders/results | Identity matching, secure transport, validation |
| Barcode/QR printer | Sample/token labels | Unique identifiers, print audit |
| Calendar | Doctor schedule sync | Conflict handling and privacy |
| Cloud storage | Optional documents/backups | Encryption, access control, retention |

### 11.3 Webhook and idempotency rules

- Persist provider event identifiers.
- Verify signatures before processing.
- Reject replayed/duplicate events.
- Process callbacks through controlled transactions.
- Persist failures for retry and operator review.
- Never treat a browser redirect as proof of payment.

## 12. Data protection and compliance

NEXVORA handles sensitive health and identity data. Obtain legal/compliance review for applicable Indian laws, rules, professional requirements, contracts and current guidance before live deployment.

Requirements:
- Purpose limitation and data minimization.
- Documented notice and consent where required.
- Access controls and periodic access review.
- Retention and secure disposal policy.
- Secure export/disclosure process.
- Incident response process.
- Vendor/processor review for hosting, messaging and payment providers.
- Encryption in transit and appropriate at-rest protection.
- Tested backup, restore and disaster recovery.
- No real patient data in development/test environments unless authorized and protected; prefer synthetic data.

Installing Odoo does not by itself make the application legally compliant or certified.

## 13. Deployment architecture

### 13.1 Environments

| Environment | Purpose | Data |
|---|---|---|
| Local development | Addon development | Synthetic |
| CI/test | Automated tests | Synthetic fixtures |
| Staging/UAT | Clinic workflow validation | Synthetic or properly de-identified |
| Production | Live operations | Authorized live data |

### 13.2 Production topology

```text
Internet
   |
HTTPS reverse proxy / TLS
   |
Odoo application service(s)
   |---------------- PostgreSQL
   |---------------- Filestore / attachment storage
   |---------------- Mail / SMS / WhatsApp / payment providers
   |
Monitoring and logs

Encrypted backups:
PostgreSQL backup + matching filestore backup
             |
       Off-site backup storage
```

Production controls:
- Use a supported Odoo deployment model.
- Restrict database manager and administrative endpoints.
- Use strong master password and secret injection.
- Configure proxy mode only behind a trusted reverse proxy.
- Use least-privilege OS/database accounts.
- Set workers, limits and timeouts based on measured workload and hosting capacity.
- Monitor queue backlogs, mail failures, database capacity and application errors.
- Patch OS, Odoo and dependencies.
- Rehearse restore and upgrade procedures.

### 13.3 Backup and recovery

Back up:
1. PostgreSQL database.
2. Matching Odoo filestore.
3. Configuration and deployment definitions.
4. Custom addon source and pinned dependencies.

Define RPO and RTO with the clinic. Perform restore drills. Database-only backup is incomplete when attachments are stored in filestore.

## 14. Performance and scalability

- Index patient code, appointment date/doctor/state, queue date/doctor/state, encounter patient/date and lab accession.
- Avoid unnecessary stored computed fields and expensive computed searches.
- Use grouped ORM queries for dashboards.
- Paginate large lists.
- Use attachment storage for documents rather than large binary fields in ordinary business tables where appropriate.
- Profile slow ORM queries with realistic synthetic data.
- Avoid N+1 queries in list and report views.
- Use background processing for non-interactive bulk jobs.
- Size workers and PostgreSQL resources based on measured concurrency and request profiles.

## 15. Quality engineering

### Required tests

- Python unit tests for model logic and constraints.
- Odoo transaction tests for workflows.
- Access-control tests for each role.
- Portal ownership tests.
- Integration tests with sandbox/mock providers.
- Concurrency tests for appointments, queue counters and payment callbacks.
- Upgrade tests from previous addon versions.
- Backup/restore tests.
- User acceptance tests with reception, doctor, pharmacist, lab and finance users.

### Release gates

A module is not production-ready until:
- Manifest dependencies are correct.
- Fresh installation succeeds.
- Upgrade from previous version succeeds.
- ACL and record rules are tested.
- Critical state transitions are validated.
- Audit requirements are met.
- Reports and exports are tested.
- Performance meets agreed workload.
- Documentation and operational runbooks are updated.

## 16. Implementation roadmap

| Phase | Workstream | Exit deliverable |
|---|---|---|
| 0 | Requirements, Odoo edition/hosting, version pin | Approved architecture and environment |
| 1 | `nexvora_base`, security, clinic config | Installable foundation |
| 2 | Patient, doctor, staff | Registration and staff foundation |
| 3 | Appointment, queue | Reception workflow |
| 4 | EMR, prescription, documents | Clinical workflow |
| 5 | Pharmacy, laboratory | Medicine and test workflows |
| 6 | Billing, payment, purchase, expenses | Reconciled financial workflow |
| 7 | Notification, consent, portal, website | Patient-facing workflows |
| 8 | Reports, audit, integrations, equipment | Operational maturity |
| 9 | UAT, security, load and restore tests | Production release candidate |

## 17. Decisions requiring confirmation

- Odoo Community or Enterprise.
- Odoo.sh or self-hosted.
- Exact Odoo 19 patch/build and compatible Python/PostgreSQL versions.
- Single company versus multi-company legal structure.
- Whether branches are needed at launch.
- Whether HR, Accounting, Inventory, Purchase, Website and Portal apps are installed/licensed.
- Clinic appointment rules and fee policy.
- Prescription signing and amendment policy.
- Lab verification and critical-result escalation policy.
- Patient identity matching and duplicate merge approval.
- Payment and messaging providers.
- Applicable privacy, retention and professional compliance requirements.
- RPO/RTO and hosting region.

## 18. Architecture acceptance criteria

The architecture is ready for implementation when:
1. Decisions above are recorded.
2. Every addon has an approved, acyclic manifest dependency list.
3. Database design is reviewed against actual Odoo standard models.
4. Role/record access matrix is approved.
5. Critical workflows and state transitions are approved.
6. Integration boundaries and secret handling are agreed.
7. Deployment, backup and restore are tested in staging.

---

**Status:** Complete architecture baseline for detailed design. Not a deployed or production-validated system.

**Companion:** `NEXVORA_Odoo_Database_Design.md`
