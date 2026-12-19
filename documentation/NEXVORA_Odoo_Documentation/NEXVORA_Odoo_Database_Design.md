# NEXVORA — Odoo Database Design

**Document:** Database Design and Data Dictionary  
**Product:** NEXVORA — General Clinic Automation System  
**Architecture:** Odoo 19.0 custom addons on PostgreSQL  
**Version:** 1.0  
**Initial deployment:** One clinic/company; branch-ready  
**Status:** Complete logical design baseline; requires model implementation, clinical review and technical validation

---

## 1. Purpose and design principles

This document defines the logical data model for NEXVORA implemented as Odoo custom addons.

**Do not execute this document as SQL.** Odoo models and fields must be implemented in Python and managed through Odoo module installation/upgrades. Odoo owns the database schema for its models. Direct manual DDL against Odoo-managed tables is not the application schema management strategy.

### 1.1 Principles

1. Reuse standard Odoo models wherever their business meaning fits.
2. Create custom models only for healthcare-specific concepts.
3. Use Odoo ORM fields and relations.
4. Use company-aware fields and record rules for organizational separation.
5. Store timestamps using Odoo `fields.Datetime` conventions (UTC in database; localized for display).
6. Use `fields.Date` for date-only values such as date of birth where exact time is not meaningful.
7. Use Odoo sequences for human-readable identifiers; never use a human-readable code as the primary key.
8. Preserve signed clinical and finalized financial records.
9. Keep stock and accounting as Odoo's sources of truth.
10. Define explicit retention, privacy and audit controls for sensitive records.

## 2. Odoo data ownership and reuse map

| Business concept | Odoo model to reuse | NEXVORA extension/custom model |
|---|---|---|
| Person/contact | `res.partner` | `nexvora.patient` profile linked one-to-one |
| User/login | `res.users` | Add groups and optional profile links |
| Role/group | `res.groups` | NEXVORA security groups |
| Company | `res.company` | Use standard company |
| Branch/site | `res.partner` or stock warehouse/location as appropriate | `nexvora.branch` for clinic-specific branch configuration |
| Employee | `hr.employee` if HR is installed | `nexvora.doctor` linked to employee |
| Supplier | `res.partner` | Supplier metadata only if needed |
| Calendar event | `calendar.event` | `nexvora.appointment` is authoritative booking record |
| Product/service | `product.template`, `product.product` | Medicine/service/test metadata extensions |
| Product category | `product.category` | Reuse |
| Batch/lot | `stock.lot` | Add clinical/dispensing metadata only if needed |
| Stock location | `stock.location` | Configure clinic/pharmacy locations |
| Stock quantity | `stock.quant` | Never create a competing quantity table |
| Stock movement | `stock.move`, `stock.picking` | Link dispensing/return references |
| Purchase | `purchase.order`, purchase lines | Add branch/request references as required |
| Invoice/credit note | `account.move`, `account.move.line` | Add patient/encounter/branch references |
| Payment | `account.payment` and reconciliation models | Add context/reference only if required |
| Attachment | `ir.attachment` | `nexvora.document` metadata if richer workflow is needed |
| Message | Odoo mail models | Notification outbox/provider delivery records |

**Version note:** Exact model names, fields, installed apps and extension points must be verified against the pinned Odoo build and edition. This mapping is a design target, not a guarantee every model is installed.

## 3. Data type conventions

| Logical type | Odoo field |
|---|---|
| Primary record ID | ORM-managed `id` |
| Foreign key | `fields.Many2one` |
| One-to-many | `fields.One2many` |
| Many-to-many | `fields.Many2many` |
| Short text | `fields.Char` |
| Long text | `fields.Text` |
| HTML rich text | `fields.Html` only when sanitized and justified |
| Date | `fields.Date` |
| Date/time | `fields.Datetime` |
| Integer | `fields.Integer` |
| Decimal/measurement | `fields.Float` with explicit precision |
| Money | `fields.Monetary` with currency field |
| Boolean | `fields.Boolean` |
| Controlled value | `fields.Selection` |
| Binary/file | Prefer `ir.attachment` for managed documents |
| Related/calculated | Related/computed fields with correct store/search semantics |

### 3.1 Common metadata

Odoo supplies common metadata such as `create_uid`, `create_date`, `write_uid` and `write_date` on ordinary persistent models. Do not duplicate these without a specific reason.

For applicable custom models, add:
- `company_id`: `Many2one('res.company')` when company scope is relevant.
- `branch_id`: `Many2one('nexvora.branch')` when a record belongs to a branch.
- `active`: `Boolean` for archival/deactivation where appropriate.
- `state`: `Selection` for explicit lifecycle.
- `name`: display label where useful.
- `sequence`: `Integer` only when ordering is needed.

## 4. Logical entity relationship diagram

```mermaid
erDiagram
    RES_PARTNER ||--o| NEXVORA_PATIENT : patient_profile
    HR_EMPLOYEE ||--o| NEXVORA_DOCTOR : doctor_profile
    RES_COMPANY ||--o{ NEXVORA_BRANCH : owns
    NEXVORA_BRANCH ||--o{ NEXVORA_APPOINTMENT : hosts
    NEXVORA_PATIENT ||--o{ NEXVORA_APPOINTMENT : books
    NEXVORA_DOCTOR ||--o{ NEXVORA_APPOINTMENT : attends
    NEXVORA_APPOINTMENT ||--o{ NEXVORA_APPOINTMENT_EVENT : history
    NEXVORA_APPOINTMENT ||--o| NEXVORA_QUEUE_TOKEN : checkin
    NEXVORA_PATIENT ||--o{ NEXVORA_ENCOUNTER : has
    NEXVORA_DOCTOR ||--o{ NEXVORA_ENCOUNTER : conducts
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_CLINICAL_NOTE : contains
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_VITAL : records
    NEXVORA_PATIENT ||--o{ NEXVORA_ALLERGY : has
    NEXVORA_PATIENT ||--o{ NEXVORA_DIAGNOSIS : has
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_DIAGNOSIS : records
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_PRESCRIPTION : creates
    NEXVORA_PRESCRIPTION ||--|{ NEXVORA_PRESCRIPTION_LINE : contains
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_LAB_ORDER : requests
    NEXVORA_LAB_ORDER ||--|{ NEXVORA_LAB_ORDER_LINE : contains
    NEXVORA_LAB_ORDER_LINE ||--o{ NEXVORA_LAB_SAMPLE : sample
    NEXVORA_LAB_ORDER_LINE ||--o{ NEXVORA_LAB_RESULT : result
    NEXVORA_PATIENT ||--o{ ACCOUNT_MOVE : billed
    NEXVORA_ENCOUNTER ||--o{ ACCOUNT_MOVE : related
    NEXVORA_PATIENT ||--o{ NEXVORA_CONSENT : grants
    NEXVORA_PATIENT ||--o{ NEXVORA_DOCUMENT : owns
    RES_USERS ||--o{ NEXVORA_AUDIT_EVENT : performs
```

The ERD is logical. Some entities are standard Odoo models, not NEXVORA tables. Cardinalities must be finalized during model implementation.

## 5. Organization and clinic configuration

### 5.1 `nexvora.branch`

**Purpose:** Clinic location/branch configuration. A single-branch deployment may have one default branch.

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `name` | Char | Yes | Branch display name |
| `code` | Char | Yes | Unique business code |
| `company_id` | Many2one `res.company` | Yes | Owning Odoo company |
| `partner_id` | Many2one `res.partner` | No | Address/contact |
| `phone` | Char | No | Contact phone |
| `email` | Char | No | Contact email |
| `timezone` | Char | Yes | IANA timezone; default `Asia/Kolkata` only after confirmation |
| `active` | Boolean | Yes | Default true |
| `working_hours_ids` | One2many | No | Branch working-hour rules |
| `holiday_ids` | One2many | No | Branch holidays/closures |

**Constraints/indexes**
- Unique `(company_id, code)`.
- Index `company_id`, `active`.
- Prevent deletion if operational records reference the branch; archive instead.

### 5.2 `nexvora.branch.working.hour`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `branch_id` | Many2one branch | Yes | Parent branch |
| `weekday` | Selection | Yes | Stable weekday values |
| `start_time` | Float or Char | Yes | Select one canonical representation |
| `end_time` | Float or Char | Yes | Must be after start |
| `valid_from` | Date | No | Effective start |
| `valid_to` | Date | No | Effective end |
| `active` | Boolean | Yes | Rule status |

### 5.3 `nexvora.branch.holiday`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `branch_id` | Many2one branch | Yes | Branch |
| `name` | Char | Yes | Holiday/closure reason |
| `date_start` | Date | Yes | Start date |
| `date_end` | Date | Yes | End date |
| `is_full_day` | Boolean | Yes | Full-day closure |
| `start_datetime` | Datetime | No | Partial closure start |
| `end_datetime` | Datetime | No | Partial closure end |

## 6. Patient and identity domain

### 6.1 `res.partner` extension

Use standard partner for identity/contact details. Add only fields that genuinely belong to the contact rather than clinical profile.

Potential additions:
- `nexvora_patient_ids`: One2many to patient profiles if one contact may have multiple roles.
- `nexvora_is_patient`: computed/searchable flag if justified.

Do not duplicate address, phone, email and name without a business reason.

### 6.2 `nexvora.patient`

**Purpose:** Clinic-specific patient profile linked to one contact.

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `partner_id` | Many2one `res.partner` | Yes | Patient identity/contact |
| `patient_code` | Char | Yes | Unique human-readable sequence |
| `date_of_birth` | Date | No | Do not infer from age |
| `gender` | Selection | No | Clinic-approved values including unknown/not recorded |
| `blood_group` | Selection | No | Optional; verify before clinical reliance |
| `preferred_language` | Selection/Char | No | Gujarati/Hindi/English/other |
| `emergency_contact_partner_id` | Many2one partner | No | Emergency contact |
| `emergency_contact_relationship` | Char | No | Relationship |
| `registration_date` | Date | Yes | Defaults to current date |
| `registration_branch_id` | Many2one branch | No | Registration location |
| `company_id` | Many2one company | Yes | Clinic company |
| `identity_status` | Selection | Yes | unverified/verified/review_required |
| `duplicate_review_state` | Selection | Yes | none/pending/approved/rejected |
| `notes` | Text | No | Administrative notes only |
| `active` | Boolean | Yes | Archive flag |

**Constraints/indexes**
- Unique patient code within company (or globally if policy requires).
- Unique `partner_id` if policy is one patient profile per partner.
- Index `patient_code`, `partner_id`, `company_id`, `active`.
- Do not use phone number as primary key or enforce phone uniqueness.
- Duplicate matching is a review workflow, not automatic destructive merging.

### 6.3 `nexvora.patient.identifier`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `patient_id` | Many2one patient | Yes | Owner |
| `identifier_type` | Selection | Yes | Clinic MRN or other justified identifier |
| `identifier_value` | Char | Yes | Sensitive; mask in views/logs |
| `issuer` | Char | No | Issuing authority |
| `valid_from` | Date | No | Optional |
| `valid_to` | Date | No | Optional |
| `is_primary` | Boolean | Yes | Primary identifier |
| `verification_state` | Selection | Yes | unverified/verified/rejected |

Restrict read access. Do not expose sensitive identifiers in general list views, exports or logs. Avoid collecting government identifiers without documented lawful purpose.

### 6.4 `nexvora.patient.merge.request`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `source_patient_id` | Many2one patient | Yes | Profile to merge/archive |
| `target_patient_id` | Many2one patient | Yes | Surviving profile |
| `requested_by` | Many2one users | Yes | Requester |
| `approved_by` | Many2one users | No | Authorized approver |
| `reason` | Text | Yes | Reason |
| `state` | Selection | Yes | draft/pending/approved/rejected/done |
| `completed_at` | Datetime | No | Completion time |

Do not physically delete clinical or financial history during merge. Implement reviewed reassignment/linking with audit and conflict handling.

## 7. Doctor and staff domain

### 7.1 `nexvora.doctor`

Link doctor to Odoo employee where HR is installed. If HR is not installed, use a carefully designed partner/user link rather than duplicate identity.

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `employee_id` | Many2one `hr.employee` | Conditional | Required if HR addon installed |
| `partner_id` | Many2one `res.partner` | Yes | Professional contact |
| `user_id` | Many2one `res.users` | No | Login account |
| `doctor_code` | Char | Yes | Unique clinic sequence |
| `specialty_id` | Many2one specialty | No | Specialization |
| `qualification` | Char/Text | No | Verified qualifications |
| `registration_number` | Char | Conditional | Professional registration reference |
| `registration_authority` | Char | No | Authority |
| `consultation_duration` | Integer | Yes | Default slot duration in minutes |
| `active` | Boolean | Yes | Active status |
| `company_id` | Many2one company | Yes | Company |
| `branch_ids` | Many2many branch | No | Permitted branches |

### 7.2 `nexvora.doctor.specialty`

Fields: `name`, `code`, `description`, `active`. Unique code.

### 7.3 `nexvora.doctor.schedule`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `doctor_id` | Many2one doctor | Yes | Doctor |
| `branch_id` | Many2one branch | Yes | Location |
| `weekday` | Selection | Yes | Day |
| `start_time` | Float/Char | Yes | Local schedule time |
| `end_time` | Float/Char | Yes | Must exceed start |
| `slot_duration` | Integer | Yes | Minutes |
| `valid_from` | Date | Yes | Effective date |
| `valid_to` | Date | No | Optional end |
| `active` | Boolean | Yes | Enabled |

### 7.4 `nexvora.doctor.leave`

Fields: `doctor_id`, optional `branch_id`, `start_datetime`, `end_datetime`, `reason`, `state` (draft/submitted/approved/refused), `approved_by`, `approved_at`.

Constraint: end must be after start. Approved leave blocks availability.

## 8. Appointment and queue domain

### 8.1 `nexvora.appointment`

**Purpose:** Authoritative clinic appointment record. Do not rely solely on `calendar.event` as the clinical booking source.

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `name` | Char | Yes | Sequence/reference |
| `patient_id` | Many2one patient | Yes | Patient |
| `doctor_id` | Many2one doctor | Yes | Assigned doctor |
| `branch_id` | Many2one branch | Yes | Clinic location |
| `company_id` | Many2one company | Yes | Company |
| `start_datetime` | Datetime | Yes | Stored UTC by Odoo |
| `end_datetime` | Datetime | Yes | Must be after start |
| `duration_minutes` | Integer | Yes | Derived/validated |
| `appointment_type` | Selection | Yes | new/follow_up/procedure/other |
| `booking_source` | Selection | Yes | reception/portal/phone/whatsapp/import |
| `state` | Selection | Yes | requested/confirmed/checked_in/in_progress/done/cancelled/no_show |
| `service_product_id` | Many2one product | No | Billable service |
| `consultation_fee` | Monetary | No | Quoted fee snapshot; currency required |
| `currency_id` | Many2one currency | Yes | Currency |
| `notes` | Text | No | Administrative, not clinical notes |
| `calendar_event_id` | Many2one calendar.event | No | Optional synchronization |
| `check_in_at` | Datetime | No | Check-in |
| `started_at` | Datetime | No | Start |
| `completed_at` | Datetime | No | Completion |
| `cancelled_at` | Datetime | No | Cancellation |
| `cancel_reason` | Text | No | Reason |
| `external_reference` | Char | No | Provider-scoped idempotency/reference |

**Constraints/indexes**
- `end_datetime > start_datetime`.
- Index `(doctor_id, start_datetime, state)`.
- Index `(patient_id, start_datetime)`.
- Index `(branch_id, start_datetime, state)`.
- Unique external reference within integration/provider scope.
- Prevent overlapping active appointments for the same doctor/resource using a concurrency-safe implementation.
- Define whether room/equipment is also a schedulable resource.
- Search-before-create alone is not sufficient under concurrency.

### 8.2 `nexvora.appointment.event`

Append-only status/audit history:
- `appointment_id`
- `old_state`
- `new_state`
- `event_type`
- `reason`
- `event_datetime`
- `user_id`
- `source`
- allowlisted `metadata` (no secrets)

### 8.3 `nexvora.appointment.waitlist`

Fields: `patient_id`, `doctor_id`, `branch_id`, `preferred_date_from`, `preferred_date_to`, `preferred_time_band`, `priority`, `state`, `created_at`, `offered_slot`, `accepted_at`.

### 8.4 `nexvora.queue.token`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `name` | Char | Yes | Display token |
| `appointment_id` | Many2one appointment | No | Optional for walk-in |
| `patient_id` | Many2one patient | Yes | Patient |
| `doctor_id` | Many2one doctor | Yes | Queue owner |
| `branch_id` | Many2one branch | Yes | Location |
| `queue_date` | Date | Yes | Local clinic date |
| `token_number` | Integer | Yes | Daily counter |
| `priority` | Selection/Integer | Yes | Approved priority |
| `state` | Selection | Yes | waiting/called/in_consultation/completed/skipped/cancelled |
| `checked_in_at` | Datetime | Yes | Check-in |
| `called_at` | Datetime | No | Called |
| `started_at` | Datetime | No | Consultation start |
| `completed_at` | Datetime | No | Completed |
| `called_by` | Many2one users | No | Staff |
| `sequence_key` | Char | Yes | Branch/doctor/date scope |

Constraint: unique `(sequence_key, token_number)`. Counter allocation must be transaction-safe. Public queue displays must not expose unnecessary patient details.

## 9. Clinical / EMR domain

### 9.1 `nexvora.encounter`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `name` | Char | Yes | Encounter sequence |
| `patient_id` | Many2one patient | Yes | Patient |
| `doctor_id` | Many2one doctor | Yes | Responsible doctor |
| `appointment_id` | Many2one appointment | No | Source appointment |
| `branch_id` | Many2one branch | Yes | Location |
| `company_id` | Many2one company | Yes | Company |
| `encounter_datetime` | Datetime | Yes | Encounter time |
| `encounter_type` | Selection | Yes | outpatient/walk_in/follow_up/other |
| `state` | Selection | Yes | draft/in_progress/signed/closed/cancelled |
| `chief_complaint` | Text | No | Clinical content |
| `history_summary` | Text | No | Clinical content |
| `assessment` | Text | No | Clinical content |
| `plan` | Text | No | Clinical content |
| `signed_by` | Many2one users | No | Signer |
| `signed_at` | Datetime | No | Signature time |
| `follow_up_date` | Date | No | Follow-up recommendation |

Rules:
- Only authorized clinical users may read/write clinical fields.
- Signed/closed records are locked from ordinary edits.
- Amendments preserve original content and record author, reason and time.
- A cancelled appointment does not automatically delete an encounter.

### 9.2 `nexvora.clinical.note`

Fields:
- `encounter_id` (required)
- `patient_id` (required or safely related/stored)
- `note_type` (soap/progress/referral/discharge/other)
- `subject`
- `content` (Text; HTML only with sanitization and controlled rendering)
- `state` (draft/signed/amended)
- `author_id`
- `signed_by`
- `signed_at`
- `amendment_reason`
- `supersedes_note_id`

### 9.3 `nexvora.vital`

Fields:
- `patient_id`
- `encounter_id`
- `measured_at`
- `measured_by`
- `height_cm`
- `weight_kg`
- `temperature_value`
- `temperature_unit`
- `pulse_bpm`
- `respiratory_rate_per_min`
- `systolic_bp`
- `diastolic_bp`
- `spo2_percent`
- `blood_glucose_value`
- `blood_glucose_unit`
- `measurement_context`
- `notes`

Use appropriate precision, units and validation. Do not infer clinical meaning from out-of-range values without clinician review.

### 9.4 `nexvora.diagnosis`

Fields:
- `patient_id`
- `encounter_id`
- `code_system`
- `code`
- `display_name`
- `diagnosis_type` (primary/secondary/provisional)
- `onset_date`
- `resolved_date`
- `status`
- `recorded_by`
- `recorded_at`

Where a standard terminology is adopted, store code system and version. Do not invent diagnosis codes.

### 9.5 `nexvora.allergy`

Fields:
- `patient_id`
- `substance`
- `reaction`
- `severity`
- `status` (active/inactive/unconfirmed)
- `onset_date`
- `recorded_by`
- `verified_by`
- `verified_at`
- `notes`

### 9.6 `nexvora.medical.history`

Fields:
- `patient_id`
- `history_type` (medical/surgical/family/social/obstetric/other)
- `description`
- `start_date`
- `end_date`
- `status`
- `recorded_by`
- `verified_by`
- `source`

### 9.7 `nexvora.referral`

Fields:
- `patient_id`
- `encounter_id`
- `referring_doctor_id`
- `referred_to`
- `specialty`
- `reason`
- `referral_date`
- `state`
- `document_id`

## 10. Prescription domain

### 10.1 `nexvora.prescription`

| Field | Odoo type | Required | Notes |
|---|---|---:|---|
| `name` | Char | Yes | Prescription sequence |
| `patient_id` | Many2one patient | Yes | Patient |
| `encounter_id` | Many2one encounter | Yes | Encounter |
| `doctor_id` | Many2one doctor | Yes | Prescriber |
| `branch_id` | Many2one branch | Yes | Branch |
| `prescribed_at` | Datetime | Yes | Prescribing time |
| `state` | Selection | Yes | draft/signed/issued/cancelled |
| `signed_by` | Many2one users | No | Authorized signer |
| `signed_at` | Datetime | No | Sign time |
| `instructions` | Text | No | General instructions |
| `version` | Integer | Yes | Version number |

### 10.2 `nexvora.prescription.line`

Fields:
- `prescription_id` (required)
- `product_id` (required; Odoo product)
- `dose`
- `dose_unit`
- `route`
- `frequency`
- `duration_value`
- `duration_unit`
- `quantity`
- `quantity_uom_id`
- `timing_instructions`
- `special_instructions`
- `substitution_allowed`
- `sequence`

Clinical safety:
- Store structured instructions where possible.
- Do not calculate/recommend a dose automatically without a separately validated clinical rules process.
- Signed prescription changes create a new version or amendment.
- Product catalogue entries are not themselves prescriptions.

## 11. Pharmacy and inventory domain

### 11.1 Reuse Odoo stock and product models

- Medicine is a product (`product.template`/`product.product`).
- Product categories and units use standard Odoo.
- Batch/lot uses `stock.lot`.
- Quantities use `stock.quant`.
- Receipts, issues and transfers use stock pickings/moves.
- Purchase orders and vendor bills use standard Purchase/Accounting.

Do not create `nexvora.medicine_stock_quantity` as a competing source of truth.

### 11.2 Product extensions

Potential fields on product:
- `nexvora_is_medicine`
- `nexvora_generic_name`
- `nexvora_brand_name`
- `nexvora_strength`
- `nexvora_dosage_form`
- `nexvora_route`
- `nexvora_schedule_classification` only if legally/operationally required
- `nexvora_requires_batch_tracking`
- `nexvora_requires_expiry_tracking`

Store manufacturer using a partner or dedicated manufacturer reference according to product master policy.

### 11.3 `nexvora.dispense`

Fields:
- `name`
- `prescription_id`
- `patient_id`
- `pharmacist_user_id`
- `branch_id`
- `picking_id` (standard stock picking)
- `state` (draft/confirmed/done/cancelled)
- `dispensed_at`
- `notes`

### 11.4 `nexvora.dispense.line`

Fields:
- `dispense_id`
- `prescription_line_id`
- `product_id`
- `lot_id` (standard `stock.lot`, where tracked)
- `quantity_prescribed`
- `quantity_dispensed`
- `uom_id`
- `stock_move_id`
- `return_quantity`

Rules:
- Completed dispensing must be backed by stock moves.
- Batch/expiry validation follows product and clinic policy.
- Returns create proper reverse stock operations.
- Expiry and FEFO logic must be tested against actual Odoo stock configuration.

## 12. Laboratory domain

### 12.1 `nexvora.lab.test`

Fields:
- `name`
- `code`
- `category_id`
- `product_id` (optional billable product)
- `description`
- `sample_type`
- `container_type`
- `turnaround_minutes`
- `active`
- `company_id`

Unique code within company where appropriate.

### 12.2 `nexvora.lab.test.category`

Fields: `name`, `code`, `parent_id`, `active`.

### 12.3 `nexvora.lab.parameter`

Fields:
- `test_id`
- `name`
- `code`
- `data_type` (numeric/text/boolean/selection)
- `unit`
- `sequence`
- `is_required`
- `active`

### 12.4 `nexvora.lab.reference.range`

Fields:
- `parameter_id`
- `age_min`
- `age_max`
- `age_unit`
- `sex/category` where clinically applicable and approved
- `low_value`
- `high_value`
- `text_range`
- `unit`
- `method`
- `valid_from`
- `valid_to`
- `lab_id`/company scope if required

Reference ranges require clinical/laboratory governance. The model must permit method-specific and demographic-specific ranges.

### 12.5 `nexvora.lab.order`

Fields:
- `name`
- `patient_id`
- `encounter_id`
- `ordering_doctor_id`
- `branch_id`
- `company_id`
- `ordered_at`
- `priority`
- `state` (draft/confirmed/collecting/processing/partial/done/cancelled)
- `clinical_notes`
- `external_reference`

### 12.6 `nexvora.lab.order.line`

Fields:
- `order_id`
- `test_id`
- `state`
- `sample_required`
- `sample_state`
- `result_state`
- `verified_by`
- `verified_at`
- `released_at`
- `sequence`

### 12.7 `nexvora.lab.sample`

Fields:
- `order_line_id`
- `accession_number`
- `barcode`
- `sample_type`
- `container`
- `collected_at`
- `collected_by`
- `received_at`
- `received_by`
- `rejected_at`
- `rejection_reason`
- `state` (pending/collected/received/rejected/processed/disposed)

Unique accession/barcode within configured scope.

### 12.8 `nexvora.lab.result`

Fields:
- `order_line_id`
- `parameter_id`
- `value_numeric`
- `value_text`
- `value_boolean`
- `unit`
- `reference_range_snapshot`
- `flag` (low/normal/high/critical/not_applicable)
- `entered_by`
- `entered_at`
- `verified_by`
- `verified_at`
- `released_by`
- `released_at`
- `amendment_of_id`
- `amendment_reason`

Use one canonical value representation based on `data_type`, validated server-side. Do not permit result release without required verification. Preserve released results and create amendments for corrections.

## 13. Billing, payments and finance

### 13.1 Standard accounting models

| Requirement | Odoo model/workflow |
|---|---|
| Customer invoice | `account.move` customer invoice |
| Invoice lines | `account.move.line` |
| Credit note/refund | Credit note/reversal workflow |
| Payment registration | Odoo payment workflow |
| Reconciliation | Odoo receivable/payment reconciliation |
| Vendor bill | `account.move` vendor bill |
| Purchase | `purchase.order` |
| Expenses | Standard expense/accounting app if installed |
| Cash/bank | Odoo journals and payment methods |

### 13.2 Invoice extension fields

Add to `account.move` only where needed:
- `nexvora_patient_id` (Many2one patient)
- `nexvora_encounter_id` (Many2one encounter)
- `nexvora_appointment_id` (Many2one appointment)
- `nexvora_branch_id` (Many2one branch)
- `nexvora_invoice_source` (consultation/pharmacy/lab/other)

Add corresponding references to invoice lines only if line-level attribution is required.

### 13.3 Payment allocation

Do not create a parallel payment ledger if standard accounting reconciliation satisfies the requirement. If clinic-specific allocation reporting is needed, derive it from reconciliation records or add a controlled reference model linked to accounting payment and invoice.

### 13.4 Financial rules

- Invoice totals and taxes are computed by Odoo Accounting.
- Posted invoices are not edited as drafts; use credit notes/reversals.
- Refunds follow accounting and provider settlement state.
- Partial payments use payment registration and reconciliation.
- Use company currency and transaction currency correctly.
- Never store raw card data, CVV or payment credentials.

## 14. Documents and attachments

### 14.1 `nexvora.document`

Use `ir.attachment` for the actual file and a custom metadata model only if workflow/search/ownership needs exceed standard attachment behavior.

Fields:
- `name`
- `patient_id`
- `encounter_id`
- `document_type`
- `attachment_id` (Many2one `ir.attachment`)
- `uploaded_by`
- `uploaded_at`
- `document_date`
- `state` (draft/verified/released/archived)
- `version`
- `supersedes_document_id`
- `access_scope`

Security:
- Verify attachment access independently.
- Avoid public attachment links for clinical files.
- Use controlled download routes and record ownership checks.
- Record document export/access where required.
- Back up filestore with the database.

## 15. Consent and communication preferences

### 15.1 `nexvora.consent`

Fields:
- `patient_id`
- `consent_type` (care/communication/portal/data-sharing/other)
- `purpose`
- `status` (granted/withdrawn/declined/expired)
- `captured_at`
- `captured_by`
- `source`
- `policy_version`
- `evidence_attachment_id`
- `valid_until`
- `withdrawn_at`

Consent semantics and legal basis require review; do not assume every processing purpose relies on the same consent mechanism.

### 15.2 `nexvora.communication.preference`

Fields:
- `patient_id`
- `channel` (sms/email/whatsapp/phone)
- `purpose`
- `is_enabled`
- `updated_at`
- `source`

### 15.3 `nexvora.notification.outbox`

Fields:
- `patient_id` (optional)
- `recipient_reference` (restricted)
- `channel`
- `template_id`
- `language`
- `related_model`
- `related_record_id`
- `provider_message_id`
- `state` (queued/sent/delivered/failed/cancelled)
- `scheduled_at`
- `sent_at`
- `delivered_at`
- `failure_code`
- `attempt_count`
- `idempotency_key`

Do not put full clinical details in notification content or logs. Use minimal messages such as appointment reminders.

## 16. Audit and security event model

### 16.1 `nexvora.audit.event`

Fields:
- `user_id`
- `event_datetime`
- `event_type` (read/create/write/delete/export/sign/issue/refund/access_denied/config_change)
- `model_name`
- `record_id`
- `patient_id` (optional, protected)
- `company_id`
- `branch_id`
- `source` (web/portal/api/system)
- `request_correlation_id`
- `reason`
- `changed_field_names` (field names only where possible)
- `metadata` (strict allowlist, no secrets)

Audit records should be append-only for ordinary application users. Restrict audit log reading to designated roles. Generic create/write metadata alone is insufficient for sensitive read/export events.

## 17. Reports, equipment and future entities

### 17.1 Reports

Prefer Odoo reporting views, grouped ORM queries and computed dashboards. Avoid duplicating financial facts in report-specific tables. If a materialized reporting store is introduced later, define refresh, reconciliation and retention.

### 17.2 `nexvora.equipment` (optional)

Fields: `name`, `asset_code`, `category_id`, `branch_id`, `serial_number`, `manufacturer`, `purchase_date`, `warranty_end`, `state`, `maintenance_interval`, `last_service_date`, `next_service_date`, `active`.

### 17.3 Future module entities

| Feature | Candidate models |
|---|---|
| WhatsApp inbox | conversation, message, webhook event |
| Payment gateway | provider transaction, webhook event, reconciliation link |
| Telemedicine | session, participant, consent, session event |
| Home collection | collection request, assignment, route/slot |
| Vaccination | vaccine product, immunization event, schedule |
| Insurance/TPA | payer, policy, claim, authorization |
| Corporate patient | corporate account, membership/link |
| Equipment maintenance | maintenance request, service event, calibration |
| AI document extraction | extraction job, extracted field, human verification event |

Do not create these models in MVP until requirements are approved.

## 18. Indexing and constraints

Odoo ORM supports SQL constraints through model definitions and indexes through supported field/index options. Choose exact syntax supported by the pinned Odoo version.

Recommended indexes:
- Patient: `patient_code`, `partner_id`, `company_id`, `active`.
- Doctor: `doctor_code`, `employee_id`, `active`.
- Appointment: `(doctor_id, start_datetime, state)`, `(patient_id, start_datetime)`, `(branch_id, start_datetime, state)`.
- Queue: `(branch_id, queue_date, doctor_id, state)`, unique `(sequence_key, token_number)`.
- Encounter: `(patient_id, encounter_datetime)`, `(doctor_id, encounter_datetime)`.
- Prescription: `(patient_id, prescribed_at)`, `(encounter_id)`.
- Lab order: `(patient_id, ordered_at)`, `(branch_id, state)`.
- Sample: unique accession/barcode.
- Audit: `(event_datetime)`, `(model_name, record_id)`, `(user_id, event_datetime)`.

Use indexes only where query patterns justify them. Excessive indexes slow writes and consume storage.

## 19. Deletion, archival and retention

- Prefer `active=False` for master records where appropriate.
- Do not delete patients with clinical/financial history through ordinary UI actions.
- Use `ondelete='restrict'` where deletion would break clinical/financial traceability.
- Use `ondelete='set null'` only when losing the relationship is safe and history remains intelligible.
- Use `ondelete='cascade'` only for truly dependent draft/child data where deletion is approved.
- Signed clinical notes, issued prescriptions, released lab results and posted financial records must not be silently deleted.
- Define retention and secure disposal based on legal review and clinic policy.
- Patient merge/archive must preserve lineage and audit.

## 20. Data migration/import strategy

If migrating from older databases or spreadsheets:
1. Inventory source tables/files and data owners.
2. Map each source field to standard Odoo or NEXVORA fields.
3. Define transformation and validation rules.
4. Normalize phone numbers and dates without guessing missing values.
5. Detect duplicates and route ambiguous records for human review.
6. Import master data before dependent transactions.
7. Import historical clinical and financial records with provenance.
8. Reconcile record counts and financial totals.
9. Verify attachments and access rights.
10. Obtain clinic sign-off before production cutover.

Never import real patient data into a developer laptop or public test database without authorization and safeguards.

## 21. Model implementation checklist

For every custom model, document:
- Technical model name.
- Business purpose and owner.
- Fields, types and required/default behavior.
- Relations and deletion behavior.
- Company/branch scope.
- State machine and allowed transitions.
- ACL and record-rule matrix.
- SQL/Python constraints.
- Indexes and expected query patterns.
- Sensitive fields and export restrictions.
- Audit requirements.
- Retention/archive behavior.
- Tests and migration/upgrade behavior.

## 22. Addon-to-model ownership

| Addon | Main models |
|---|---|
| `nexvora_base` | branch, branch working hours, branch holiday, shared mixins |
| `nexvora_patient` | patient, patient identifier, patient merge request |
| `nexvora_doctor` | doctor, specialty, doctor schedule, doctor leave |
| `nexvora_appointment` | appointment, appointment event, waitlist |
| `nexvora_queue` | queue token |
| `nexvora_emr` | encounter, clinical note, vital, diagnosis, allergy, medical history, referral |
| `nexvora_prescription` | prescription, prescription line |
| `nexvora_pharmacy` | dispense, dispense line, product extensions |
| `nexvora_lab` | lab test, category, parameter, reference range, order, order line, sample, result |
| `nexvora_billing` | extensions to account.move/account.move.line; optional controlled allocation reference |
| `nexvora_documents` | document metadata linked to ir.attachment |
| `nexvora_consent` | consent, communication preference |
| `nexvora_notification` | outbox, template/provider config, delivery attempt |
| `nexvora_audit` | audit event |
| `nexvora_equipment` | equipment and maintenance records (optional) |
| `nexvora_integration` | webhook event, provider transaction and retry records |

## 23. Database acceptance criteria

The database design is ready for implementation when:
1. Standard Odoo model reuse is checked against exact installed apps/version.
2. Every custom model has an owner addon and explicit dependencies.
3. Field definitions and relationships are approved.
4. Company and branch rules are explicit.
5. Critical uniqueness and concurrency requirements are solved.
6. Clinical immutability/amendment rules are approved.
7. Accounting and inventory sources of truth are confirmed.
8. ACLs and record rules are tested for all roles.
9. Sensitive data collection and retention are approved.
10. Fresh-install and module-upgrade tests pass.

---

**Status:** Complete logical database design baseline for the defined NEXVORA scope. It is not an executable SQL schema or tested Odoo module migration.

**Companion:** `NEXVORA_Odoo_System_Architecture.md`
