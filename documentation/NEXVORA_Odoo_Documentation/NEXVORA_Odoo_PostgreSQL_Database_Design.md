# NEXVORA --- PostgreSQL Database Design (Odoo 19)

**Product:** NEXVORA --- General Clinic Automation System\
**Application platform:** Odoo 19.0 (pin exact edition, patch and build
before deployment)\
**Database engine:** PostgreSQL version supported by the selected Odoo
19 build\
**Database design type:** Odoo-compatible logical data model and storage
architecture\
**Status:** Design specification; not a standalone SQL schema or
production-validated migration.

------------------------------------------------------------------------

## 1. Important architecture rule

NEXVORA uses Odoo as its application platform. Therefore, PostgreSQL is
managed through the Odoo ORM and module lifecycle.

-   Do not independently create or alter Odoo-owned tables with manual
    SQL in normal application development.
-   Do not create a second set of patient, invoice, stock, product or
    accounting tables that duplicates Odoo's source of truth.
-   Extend standard Odoo models through custom addons and define new
    business entities as Odoo models.
-   Use Odoo migrations/module upgrades for schema changes.
-   Direct SQL is restricted to carefully reviewed maintenance/reporting
    cases and must never bypass business rules, access rules, accounting
    workflows or stock workflows.
-   Actual physical table names and columns must be verified from the
    installed addons and the pinned Odoo build.

This document describes the logical entities, relationships, ownership,
constraints and indexing strategy that the NEXVORA addons should
implement. It does not claim that all tables already exist in Odoo.

------------------------------------------------------------------------

## 2. Database platform standards

  -----------------------------------------------------------------------
  Setting                             Design
  ----------------------------------- -----------------------------------
  DBMS                                PostgreSQL supported by selected
                                      Odoo build

  Application access                  Odoo ORM

  Initial operating model             One clinic/company, branch-ready

  Company boundary                    Odoo multi-company mechanisms

  Branch boundary                     NEXVORA branch model and record
                                      rules

  Timezone                            Store timestamps consistently;
                                      display in branch timezone,
                                      initially `Asia/Kolkata`

  Currency                            INR initially; use Odoo currency
                                      configuration

  Languages                           English, Gujarati and Hindi where
                                      translations are supplied

  Primary keys                        Odoo-managed IDs internally; opaque
                                      public API IDs externally

  Referential integrity               ORM relations plus PostgreSQL
                                      constraints

  Audit                               Odoo tracking where appropriate
                                      plus dedicated append-only audit
                                      events

  Files                               Odoo attachment/filestore storage;
                                      not large binary columns in
                                      business tables

  Schema changes                      Versioned addon upgrades/migrations

  Backups                             Database and filestore must be
                                      backed up and restored together
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 3. Data ownership principles

### 3.1 Reuse standard Odoo models

  -----------------------------------------------------------------------
  Business area           Standard Odoo source of NEXVORA extension
                          truth                   
  ----------------------- ----------------------- -----------------------
  Contacts and patient    `res.partner`           Patient-specific
  identity                                        extension and
                                                  identifier records

  Users and groups        `res.users`,            Clinic role mappings
                          `res.groups`            only if needed

  Employees               `hr.employee`           Doctor/staff clinical
                                                  profile

  Calendar                `calendar.event` where  Appointment domain
                          suitable                model and scheduling
                                                  rules

  Products/medicines      `product.template`,     Medicine-specific
                          `product.product`       attributes

  Lots and stock          `stock.lot`,            Dispensing workflow and
                          `stock.quant`,          traceability links
                          `stock.move`,           
                          `stock.picking`         

  Purchasing              `purchase.order`,       Clinic-specific
                          `purchase.order.line`   purchasing metadata if
                                                  required

  Accounting invoices     `account.move`,         Clinical/service
                          `account.move.line`     references

  Payments                Odoo payment and        Payment gateway
                          reconciliation models   transaction references

  Attachments             `ir.attachment`         Document
                                                  classification, consent
                                                  and visibility

  Website/portal          Odoo website/portal     Patient portal
                          models                  extensions
  -----------------------------------------------------------------------

### 3.2 Custom model conventions

-   Prefix custom technical model names with `nexvora.`.
-   Use Odoo naming conventions and standard audit fields (`create_uid`,
    `create_date`, `write_uid`, `write_date`) through the ORM.
-   Use `company_id` where company isolation applies.
-   Use `branch_id` on branch-scoped operational records.
-   Use `active` for archival/deactivation only where appropriate; do
    not use it as a substitute for clinical or accounting state.
-   Use explicit state fields with controlled transitions.
-   Use `Many2one`, `One2many` and `Many2many` relations rather than
    storing relational IDs as arbitrary text.
-   Use `Selection` for stable, controlled state values; use reference
    models for clinic-configurable catalogues.
-   Store monetary amounts with Odoo currency-aware monetary fields.
-   Do not hard-delete legally or clinically significant records through
    normal UI/API workflows.

------------------------------------------------------------------------

## 4. High-level logical domains

``` mermaid
erDiagram
    RES_COMPANY ||--o{ NEXVORA_BRANCH : owns
    RES_PARTNER ||--o| NEXVORA_PATIENT : extends
    HR_EMPLOYEE ||--o| NEXVORA_DOCTOR : extends
    NEXVORA_BRANCH ||--o{ NEXVORA_APPOINTMENT : schedules
    NEXVORA_PATIENT ||--o{ NEXVORA_APPOINTMENT : books
    NEXVORA_DOCTOR ||--o{ NEXVORA_APPOINTMENT : attends
    NEXVORA_APPOINTMENT ||--o| NEXVORA_QUEUE_TOKEN : creates
    NEXVORA_PATIENT ||--o{ NEXVORA_ENCOUNTER : has
    NEXVORA_DOCTOR ||--o{ NEXVORA_ENCOUNTER : conducts
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_CLINICAL_NOTE : documents
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_VITAL : records
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_DIAGNOSIS : identifies
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_PRESCRIPTION : issues
    NEXVORA_PRESCRIPTION ||--o{ NEXVORA_PRESCRIPTION_LINE : contains
    NEXVORA_PRESCRIPTION ||--o{ NEXVORA_DISPENSE : fulfilled_by
    NEXVORA_ENCOUNTER ||--o{ NEXVORA_LAB_ORDER : requests
    NEXVORA_LAB_ORDER ||--o{ NEXVORA_LAB_SAMPLE : collects
    NEXVORA_LAB_ORDER ||--o{ NEXVORA_LAB_RESULT : returns
    RES_PARTNER ||--o{ ACCOUNT_MOVE : billed_to
    ACCOUNT_MOVE ||--o{ ACCOUNT_MOVE_LINE : contains
    ACCOUNT_MOVE ||--o{ ACCOUNT_PAYMENT : settled_by
    RES_PARTNER ||--o{ NEXVORA_CONSENT : grants
    RES_PARTNER ||--o{ NEXVORA_DOCUMENT : owns
```

This ER diagram is conceptual. It does not represent every Odoo relation
or exact physical foreign-key implementation.

------------------------------------------------------------------------

## 5. Core clinic and branch models

### 5.1 `nexvora.branch`

Purpose: physical/operational clinic branch. Initially one branch may be
configured, while the model supports future expansion.

  ----------------------------------------------------------------------------------
  Field               Type                          Required Notes
  ------------------- ---------------- --------------------- -----------------------
  `name`              Char                               Yes Branch display name

  `code`              Char                               Yes Unique clinic-defined
                                                             code

  `company_id`        Many2one                           Yes Company boundary
                      `res.company`                          

  `partner_id`        Many2one                            No Branch address/contact
                      `res.partner`                          

  `timezone`          Char                               Yes IANA timezone; default
                                                             `Asia/Kolkata`

  `phone`             Char                                No Contact number

  `email`             Char                                No Contact email

  `active`            Boolean                            Yes Archive branch, do not
                                                             delete historical data

  `operating_state`   Selection                          Yes `active`,
                                                             `temporarily_closed`,
                                                             `closed`
  ----------------------------------------------------------------------------------

Constraints: - Unique `(company_id, code)`. - Branch company must match
related operational records. - Deactivation must not invalidate
historical encounters, invoices or stock moves.

### 5.2 `nexvora.branch.working.hour`

  Field          Type                          Required Notes
  -------------- --------------------------- ---------- -----------------------------
  `branch_id`    Many2one branch                    Yes Owning branch
  `weekday`      Selection/integer                  Yes 0--6, documented convention
  `start_time`   Float/time representation          Yes Local branch time
  `end_time`     Float/time representation          Yes Must be after start
  `is_closed`    Boolean                            Yes Closed day indicator

### 5.3 `nexvora.branch.holiday`

  Field         Type                Required Notes
  ------------- ----------------- ---------- ---------------------
  `branch_id`   Many2one branch          Yes Branch
  `name`        Char                     Yes Holiday label
  `date_from`   Date                     Yes Start
  `date_to`     Date                     Yes End
  `scope`       Selection                Yes `branch`, `company`
  `active`      Boolean                  Yes Enabled

------------------------------------------------------------------------

## 6. Patient and identity domain

### 6.1 `res.partner` extension

Use `res.partner` as the canonical contact/person record. Extend it with
patient-related relations and flags only where the contact is a patient.
Avoid a second independent patient master containing duplicate
name/address/contact data.

Recommended extension fields: - `is_patient` --- Boolean/indexed where
appropriate. - `nexvora_patient_number` --- clinic-generated patient
number; unique within defined scope. - `nexvora_patient_status` ---
controlled status. - `nexvora_preferred_language` --- supported language
code. - `nexvora_primary_branch_id` --- default branch. -
`nexvora_date_of_birth` --- use standard partner birthdate field if
supported by selected Odoo build. - `nexvora_emergency_contact_ids` ---
relation to emergency contact records. - `nexvora_patient_since` ---
registration date.

Use standard partner name, address, phone, email and company/contact
structure. Restrict access to sensitive fields through record rules and
response serializers.

### 6.2 `nexvora.patient.identifier`

  ---------------------------------------------------------------------------------
  Field                Type                               Required Notes
  -------------------- --------------------- --------------------- ----------------
  `patient_id`         Many2one                                Yes Patient
                       `res.partner`                               

  `identifier_type`    Selection/reference                     Yes Clinic ID or
                                                                   approved
                                                                   identifier
                                                                   category

  `identifier_value`   Char                                    Yes Store normalized
                                                                   value

  `issuer`             Char                                     No Issuing
                                                                   authority

  `valid_from`         Date                                     No Validity

  `valid_to`           Date                                     No Expiry

  `is_primary`         Boolean                                 Yes Primary
                                                                   identifier

  `verified_at`        Datetime                                 No Verification
                                                                   timestamp

  `verified_by`        Many2one `res.users`                     No Verifier
  ---------------------------------------------------------------------------------

Constraints: - Unique identifier according to issuer/type/scope
policy. - Do not treat a phone number as a globally unique patient
identifier. - Apply stricter access controls to government or highly
sensitive identifiers.

### 6.3 `nexvora.patient.emergency.contact`

Fields: `patient_id`, `name`, `relationship`, `phone`,
`alternate_phone`, `notes`, `priority`, `active`.

### 6.4 `nexvora.patient.merge.request`

Fields: `source_patient_id`, `target_patient_id`, `requested_by`,
`requested_at`, `reason`, `status`, `reviewed_by`, `reviewed_at`,
`review_notes`.

Patient merges must be reviewed, audited and reversible where feasible.
Never cascade-delete clinical or accounting history.

------------------------------------------------------------------------

## 7. Doctor, specialty and schedule domain

### 7.1 `hr.employee` extension / `nexvora.doctor`

Use `hr.employee` as the employee record. The custom doctor profile
references one employee.

Recommended doctor fields: - `employee_id` --- Many2one `hr.employee`,
unique when one employee has one doctor profile. - `registration_number`
--- professional registration reference, access restricted. -
`qualification_summary` --- approved display text. -
`consultation_duration_minutes` --- default duration. -
`is_consulting_doctor` --- active capability. - `branch_ids` ---
permitted branches. - `specialty_ids` --- relation to specialties.

### 7.2 `nexvora.specialty`

Fields: `name`, `code`, `description`, `active`.

Unique: `code`.

### 7.3 `nexvora.doctor.schedule`

Fields: - `doctor_id` - `branch_id` - `weekday` - `start_time` -
`end_time` - `slot_duration_minutes` - `buffer_minutes` - `valid_from` -
`valid_to` - `active`

Validate schedule overlaps and doctor/branch eligibility.

### 7.4 `nexvora.doctor.leave`

Fields: `doctor_id`, `branch_id`, `date_from`, `date_to`, `reason`,
`state`, `approved_by`, `approved_at`.

------------------------------------------------------------------------

## 8. Appointment and queue domain

### 8.1 `nexvora.appointment`

  -------------------------------------------------------------------------------
  Field                   Type                          Required Notes
  ----------------------- ---------------- --------------------- ----------------
  `name`                  Char                               Yes Human-readable
                                                                 appointment
                                                                 reference

  `patient_id`            Many2one                           Yes Patient
                          `res.partner`                          

  `doctor_id`             Many2one doctor                    Yes Assigned doctor

  `branch_id`             Many2one branch                    Yes Booking branch

  `company_id`            Many2one company                   Yes Company

  `appointment_type_id`   Many2one                           Yes Visit type
                          catalogue                              

  `start_datetime`        Datetime                           Yes Stored
                                                                 consistently;
                                                                 display in
                                                                 branch timezone

  `end_datetime`          Datetime                           Yes Must be after
                                                                 start

  `duration_minutes`      Integer                            Yes Positive

  `reason`                Text                                No Minimum
                                                                 necessary
                                                                 information

  `state`                 Selection                          Yes `draft`,
                                                                 `confirmed`,
                                                                 `checked_in`,
                                                                 `in_progress`,
                                                                 `completed`,
                                                                 `cancelled`,
                                                                 `no_show`

  `source`                Selection                          Yes `reception`,
                                                                 `portal`,
                                                                 `phone`,
                                                                 `integration`

  `cancel_reason`         Text                                No Required by
                                                                 cancellation
                                                                 policy

  `encounter_id`          Many2one                            No Linked encounter
                          encounter                              

  `external_reference`    Char                                No Integration
                                                                 reference
  -------------------------------------------------------------------------------

Constraints and behavior: - Validate doctor/branch schedule, leave,
holidays and working hours. - Prevent overlapping active bookings using
transactional checks and suitable database-level strategy. - Do not
assume a simple unique constraint can enforce arbitrary time-range
non-overlap in every supported configuration. - State transitions must
occur through model methods. - Preserve cancelled/no-show history.

### 8.2 `nexvora.appointment.type`

Fields: `name`, `code`, `default_duration_minutes`, `requires_doctor`,
`active`.

### 8.3 `nexvora.queue.token`

Fields: - `appointment_id` (optional for walk-in) - `patient_id` -
`doctor_id` - `branch_id` - `queue_date` - `token_number` -
`display_token` - `priority` - `state`: `waiting`, `called`, `recalled`,
`in_progress`, `completed`, `skipped`, `cancelled` - `called_at`,
`started_at`, `completed_at` - `skip_reason`

Uniqueness: token number within the configured branch/queue/date scope.
Generate token numbers server-side under transaction/locking strategy.

------------------------------------------------------------------------

## 9. Encounter and clinical record domain

### 9.1 `nexvora.encounter`

Fields: - `name` --- encounter reference. - `patient_id` --- patient. -
`doctor_id` --- responsible clinician. - `branch_id`, `company_id`. -
`appointment_id` --- optional appointment. - `encounter_datetime`. -
`encounter_type` --- consultation/follow-up/emergency/etc. as
configured. - `state` --- `draft`, `in_progress`, `completed`, `closed`,
`cancelled`. - `chief_complaint` --- controlled clinical access. -
`clinical_summary` --- controlled clinical access. - `signed_at`,
`signed_by` --- where encounter-level signing is required.

### 9.2 `nexvora.clinical.note`

Fields: - `encounter_id` - `patient_id` - `author_id` (`res.users`) -
`note_type` - `content` - `state`: `draft`, `signed`, `amended` -
`signed_at`, `signed_by` - `supersedes_note_id` (optional) -
`amendment_reason`

Immutability: - Signed notes cannot be edited through normal write
operations. - Corrections must be appended as addenda/amendments. -
Preserve author, signer and timestamps. - Do not delete signed notes
through ordinary application roles.

### 9.3 `nexvora.vital`

Fields: - `encounter_id`, `patient_id`, `recorded_by`, `recorded_at` -
`systolic_bp`, `diastolic_bp`, `pulse_rate`, `temperature`,
`temperature_unit` - `respiratory_rate`, `spo2`, `height`,
`height_unit`, `weight`, `weight_unit` - `bmi` --- computed from valid
height/weight when appropriate; retain source measurements - `notes`

Use appropriate decimal precision and validate plausible ranges without
silently altering supplied observations. Preserve units and measurement
time.

### 9.4 `nexvora.diagnosis`

Fields: `encounter_id`, `patient_id`, `code_system`, `code`, `display`,
`diagnosis_type`, `is_primary`, `recorded_by`, `recorded_at`, `status`.

Prefer a controlled terminology catalogue and preserve
code-system/version metadata.

### 9.5 `nexvora.allergy`

Fields: `patient_id`, `substance`, `reaction`, `severity`, `status`,
`recorded_by`, `recorded_at`, `verified_by`, `verified_at`, `notes`.

### 9.6 `nexvora.patient.history`

Use separate related models or a governed clinical-history structure for
medical, surgical, family and social history. Store author, timestamp,
source and status. Avoid a single unstructured blob if structured
retrieval/reporting is required.

------------------------------------------------------------------------

## 10. Prescription domain

### 10.1 `nexvora.prescription`

Fields: - `name` - `encounter_id` - `patient_id` - `doctor_id` -
`branch_id` - `prescribed_at` - `state`: `draft`, `signed`,
`partially_dispensed`, `dispensed`, `cancelled` - `signed_by`,
`signed_at` - `instructions` - `valid_until`

### 10.2 `nexvora.prescription.line`

Fields: - `prescription_id` - `product_id` (`product.product`) -
`dose` - `route` - `frequency` - `duration_value`, `duration_unit` -
`quantity` - `quantity_uom_id` - `instructions` -
`substitution_allowed` - `dispensed_quantity` (computed/controlled from
dispensing records)

Prescription signing must be a controlled operation. After signing,
edits require cancellation/reissue or a documented amendment process.

------------------------------------------------------------------------

## 11. Pharmacy and inventory domain

### 11.1 Reuse Odoo stock and product models

Use: - `product.template` / `product.product` for products and
medicines. - `stock.lot` for batch/lot and expiry. - `stock.quant` for
on-hand quantities. - `stock.move`, `stock.move.line`, `stock.picking`
for stock movements. - `stock.location` for storage and dispensing
locations.

Do not create custom `medicine_stock_balance` tables that duplicate Odoo
stock quantities.

### 11.2 `nexvora.medicine.profile`

Optional extension to `product.template` or `product.product`: -
`is_medicine` - `generic_name` - `strength` - `dosage_form` - `route` -
`schedule_category` where legally/operationally applicable -
`manufacturer_partner_id` - `storage_instruction` -
`requires_prescription`

### 11.3 `nexvora.dispense`

Fields: - `name` - `prescription_id` - `patient_id` - `branch_id` -
`dispensed_by` - `dispensed_at` - `state`: `draft`, `done`, `reversed` -
`stock_picking_id` - `invoice_id` (optional) - `reversal_reason`

### 11.4 `nexvora.dispense.line`

Fields: - `dispense_id` - `prescription_line_id` - `product_id` -
`lot_id` (`stock.lot`) - `source_location_id` -
`destination_location_id` - `quantity` - `uom_id` - `stock_move_line_id`

Stock movement must be performed through Odoo stock workflows. Preserve
lot/expiry traceability and prevent unauthorized direct quant updates.

------------------------------------------------------------------------

## 12. Laboratory domain

### 12.1 `nexvora.lab.test`

Fields: `name`, `code`, `category_id`, `sample_type_id`,
`turnaround_minutes`, `price_product_id`, `active`.

### 12.2 `nexvora.lab.test.parameter`

Fields: `test_id`, `name`, `code`, `data_type`, `unit_id`,
`reference_range_text`, `critical_low`, `critical_high`, `sequence`,
`required`.

Reference ranges may vary by age, sex, method and lab. Model this
explicitly if clinically required; do not assume one universal range.

### 12.3 `nexvora.lab.order`

Fields: - `name` - `patient_id` - `encounter_id` - `doctor_id` -
`branch_id` - `ordered_at` - `priority` - `state`: `draft`, `ordered`,
`collected`, `processing`, `resulted`, `verified`, `released`,
`cancelled` - `invoice_id` (optional)

### 12.4 `nexvora.lab.order.line`

Fields: `order_id`, `test_id`, `state`, `sample_id`, `result_id`,
`price`, `currency_id`.

### 12.5 `nexvora.lab.sample`

Fields: `name`, `order_id`, `patient_id`, `sample_type_id`,
`collected_at`, `collected_by`, `received_at`, `received_by`, `state`,
`rejection_reason`, `barcode`.

### 12.6 `nexvora.lab.result`

Fields: - `order_id` - `order_line_id` - `parameter_id` - `value_text` /
typed value fields according to parameter type - `unit_id` -
`reference_range_snapshot` - `flag` - `entered_by`, `entered_at` -
`verified_by`, `verified_at` - `released_by`, `released_at` - `state`:
`draft`, `entered`, `verified`, `released`, `amended`

Verified/released results must not be overwritten. Corrections must
preserve prior values, author, reason and timestamps.

------------------------------------------------------------------------

## 13. Billing and accounting domain

### 13.1 Use Odoo Accounting as the source of truth

Use: - `account.move` for invoices, bills and credit notes. -
`account.move.line` for invoice lines. - Odoo payment models and
reconciliation mechanisms for payments. - Odoo journals, taxes, fiscal
positions and currencies.

NEXVORA may extend accounting records with: - `nexvora_patient_id` -
`nexvora_encounter_id` - `nexvora_branch_id` - `nexvora_service_type` -
external payment transaction references

Do not build a parallel invoice/payment ledger.

### 13.2 `nexvora.payment.transaction`

Optional integration transaction record: - `provider_code` -
`provider_transaction_id` - `invoice_id` - `payment_id` - `amount` -
`currency_id` - `state`: `initiated`, `pending`, `succeeded`, `failed`,
`reversed` - `request_reference` - `verified_at` -
`raw_payload_reference` (securely stored, minimized and
access-restricted)

Unique provider transaction identity must be enforced per
provider/account scope. Never store card PAN or CVV.

### 13.3 `nexvora.expense.category`

If clinic-specific expense categorization is needed, prefer Odoo
accounting accounts/analytic dimensions. Add a custom category model
only when it adds a real domain capability not already provided by Odoo.

------------------------------------------------------------------------

## 14. Documents and consent domain

### 14.1 `ir.attachment` + `nexvora.document`

Use `ir.attachment` for file storage and link it to a custom document
metadata model.

`nexvora.document` fields: - `name` - `attachment_id` - `patient_id` -
`encounter_id` - `branch_id` - `document_type` - `visibility`:
internal/clinician/patient-portal - `uploaded_by` - `uploaded_at` -
`status` - `retention_category` - `checksum` where useful

Do not expose filestore paths. Enforce access checks at download time.
Configure size limits, type allow-lists and malware scanning.

### 14.2 `nexvora.consent`

Fields: - `patient_id` - `consent_type` - `purpose` - `status`:
`granted`, `withdrawn`, `expired`, `rejected` - `policy_version` -
`channel` - `source` - `granted_at` - `withdrawn_at` - `recorded_by` -
`evidence_document_id` (optional)

Consent history is append-oriented. Withdrawal changes current status
but must not erase historical evidence.

### 14.3 `nexvora.communication.preference`

Fields: `patient_id`, `channel`, `purpose`, `is_allowed`, `updated_at`,
`source`, `consent_id`.

------------------------------------------------------------------------

## 15. Notification and integration domain

### 15.1 `nexvora.notification.outbox`

Fields: - `event_key` - `recipient_partner_id` - `channel` -
`template_code` - `payload_reference` (avoid unnecessary sensitive
content) - `state`: `pending`, `processing`, `sent`, `failed`,
`cancelled` - `attempt_count` - `next_attempt_at` -
`provider_message_id` - `last_error_code` - `created_at`, `sent_at`

Use a transactional outbox pattern for reliable delivery. Provider calls
should run asynchronously and be retry-safe.

### 15.2 `nexvora.integration.endpoint`

Fields: `name`, `provider_code`, `direction`, `active`,
`credential_reference`, `allowed_event_types`, `rate_limit_policy`.

Secrets must be stored in a secure secret manager or protected
configuration mechanism, not in plain text.

### 15.3 `nexvora.integration.event`

Fields: `provider_code`, `external_event_id`, `event_type`,
`received_at`, `signature_verified`, `processing_state`, `processed_at`,
`failure_code`, `correlation_id`.

Unique event identity per provider prevents webhook replay duplication.

------------------------------------------------------------------------

## 16. Audit and security domain

### 16.1 `nexvora.audit.event`

Fields: - `event_uuid` - `actor_user_id` - `actor_partner_id`
(optional) - `action` - `resource_model` - `resource_reference` -
`company_id` - `branch_id` - `request_id` - `event_datetime` -
`outcome` - `reason` - `source_ip` subject to privacy policy -
`metadata_json` minimized and schema-controlled

Requirements: - Append-only for ordinary application roles. - No full
clinical note or sensitive payload copies in audit metadata. - Restrict
audit browsing to authorized administrators/auditors. - Log sensitive
reads when required by policy. - Protect audit export and retention.

### 16.2 Access policy

Use Odoo ACLs and record rules for: - Company isolation. - Branch
access. - Doctor/patient care relationships. - Patient portal
ownership. - Role-specific field access. - Document visibility.

Do not treat a custom `role` string on a patient or appointment row as
an authorization mechanism. Use Odoo users, groups, ACLs, record rules
and explicit service checks.

------------------------------------------------------------------------

## 17. Equipment and asset domain

Use Odoo Maintenance where it satisfies requirements. Add NEXVORA
extensions only as needed.

Optional `nexvora.equipment.profile` fields: - `equipment_id` (link to
Odoo maintenance equipment) - `branch_id` - `asset_tag` -
`serial_number` - `category` - `purchase_date` - `warranty_end_date` -
`calibration_due_date` - `status`

Optional `nexvora.equipment.service.log` fields: - `equipment_id` -
`service_type` - `performed_at` - `performed_by` - `next_due_date` -
`document_id` - `notes`

------------------------------------------------------------------------

## 18. Indexing and constraints strategy

Indexes must be derived from real query patterns and verified with
PostgreSQL query plans. Avoid indiscriminate indexing of every field.

Recommended logical indexes: - Patient number: unique within the chosen
company/clinic scope. - Patient identifier: unique according to
identifier type, issuer and normalized value policy. - Appointment:
`(branch_id, start_datetime)`, `(doctor_id, start_datetime)`,
`(patient_id, start_datetime)`, and state filters as justified. - Queue:
`(branch_id, queue_date, state, token_number)`. - Encounter:
`(patient_id, encounter_datetime DESC)`,
`(doctor_id, encounter_datetime DESC)`. - Clinical notes:
`(encounter_id, create_date)` with access controls. - Prescription:
`(patient_id, prescribed_at DESC)`, `(encounter_id)`. - Lab order:
`(patient_id, ordered_at DESC)`, `(branch_id, state, ordered_at)`. - Lab
sample barcode: unique where barcode is present and active. - Dispense:
`(prescription_id, dispensed_at)`. - Audit:
`(resource_model, resource_reference, event_datetime DESC)`,
`(actor_user_id, event_datetime DESC)`. - Integration event: unique
`(provider_code, external_event_id)`.

Use partial indexes only when supported by the selected Odoo migration
approach and justified by query plans. Use PostgreSQL constraints for
simple uniqueness and check constraints where compatible with Odoo's ORM
and module upgrade strategy.

------------------------------------------------------------------------

## 19. Deletion, retention and archival

  -----------------------------------------------------------------------
  Data class                          Recommended handling
  ----------------------------------- -----------------------------------
  Patient master                      Archive/deactivate; no ordinary
                                      hard delete after
                                      clinical/financial activity

  Appointments                        Preserve history; cancel/no-show
                                      rather than delete

  Encounters                          Preserve; closed records protected

  Signed clinical notes               Immutable; amend through addenda

  Prescriptions                       Preserve signed versions and
                                      dispensing history

  Lab results                         Preserve verified/released values;
                                      amendments append history

  Invoices/payments                   Use accounting reversal/credit-note
                                      workflows

  Stock moves                         Reverse through stock workflows; do
                                      not delete posted movements

  Consent                             Preserve evidence and withdrawal
                                      history

  Documents                           Retain/delete under approved
                                      retention and legal-hold policy

  Audit events                        Append-only and
                                      retention-controlled

  Notifications                       Minimize stored payload; retain
                                      delivery metadata per policy
  -----------------------------------------------------------------------

Define a formal retention schedule with qualified compliance/legal
review before production. Support legal holds and controlled exports
where required.

------------------------------------------------------------------------

## 20. Data migration and upgrade strategy

1.  Pin Odoo edition, patch/build and addon dependencies.
2.  Version every custom addon.
3.  Use Odoo module upgrade scripts/migrations for schema changes.
4.  Add fields in backward-compatible stages where possible.
5.  Backfill data in bounded batches.
6.  Validate foreign-key relations and business invariants after
    migration.
7.  Rebuild or validate indexes using supported deployment procedures.
8.  Test migration on a production-like database copy.
9.  Verify database and filestore consistency.
10. Maintain rollback/restore procedures; do not assume every migration
    is safely reversible.
11. Never modify Odoo core tables manually as a shortcut.
12. Keep a migration log and record schema/addon versions.

------------------------------------------------------------------------

## 21. Backup, restore and operational requirements

-   Back up PostgreSQL and the Odoo filestore together.
-   Encrypt backups in transit and at rest.
-   Define RPO and RTO with clinic stakeholders.
-   Keep protected off-site copies.
-   Test restores regularly in an isolated environment.
-   Monitor database size, connection saturation, slow queries, locks,
    deadlocks and replication/backup health where applicable.
-   Restrict database superuser credentials to infrastructure
    administrators.
-   Application users must not have superuser database privileges.
-   Use supported Odoo deployment guidance for connection pooling and
    worker configuration.
-   Do not expose PostgreSQL directly to public networks.

------------------------------------------------------------------------

## 22. Production readiness checklist

-   [ ] Odoo 19 edition, patch/build and PostgreSQL compatibility are
    pinned.
-   [ ] All custom addons have explicit model ownership and
    dependencies.
-   [ ] Standard Odoo models are reused instead of duplicated.
-   [ ] Company and branch record rules are tested.
-   [ ] Patient identity and duplicate merge policies are approved.
-   [ ] Signed clinical notes and lab results are protected from
    overwrite.
-   [ ] Stock operations use Odoo stock workflows.
-   [ ] Invoices/payments use Odoo accounting workflows.
-   [ ] Required uniqueness and validation constraints are implemented.
-   [ ] Indexes are justified by query plans and workload tests.
-   [ ] Migration/upgrade tests pass.
-   [ ] Database and filestore backup/restore tests pass.
-   [ ] Audit, retention and access policies are reviewed.
-   [ ] Security and performance tests pass.
-   [ ] Clinic user acceptance testing is signed off.

------------------------------------------------------------------------

## 23. Final note

This document is the PostgreSQL logical database design for the NEXVORA
Odoo 19 architecture. It is intentionally not a standalone
`CREATE TABLE` script: Odoo's ORM, installed addons and module upgrade
system own the physical schema.

Before production, verify every model and field against the actual
installed addon code, pin the exact Odoo/PostgreSQL versions, implement
access rules and constraints, test migrations and validate the complete
system with realistic clinic workflows.
