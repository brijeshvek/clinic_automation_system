# General Clinic Automation System --- Product Requirements Document

**Version:** 1.0\
**Prepared on:** 20 November 2026\
**Format:** Markdown

PRODUCT REQUIREMENTS DOCUMENT

General Clinic Automation System

Comprehensive PRD covering clinic operations, pharmacy, laboratory,
finance, WhatsApp automation, patient portal and advanced capabilities.

| Document version \| 1.0 \|

| --- \| --- \|

| Prepared on \| 20 November 2026 \|

| Product type \| Web-based clinic management platform; responsive UI \|

| Intended audience \| Clinic owners, doctors, receptionists,
  pharmacists, lab staff, accountants, product/design and engineering
  teams \|

Planning baseline --- confirm clinic-specific workflows, applicable
regulations, tax rules and integrations before implementation.

# Document control

This PRD defines the product scope and expected behaviour. It is a
planning baseline, not a clinical protocol or legal compliance
certification. Clinic-specific policies and local regulatory
requirements must be validated before production use.

# Contents

-   1.  Product overview and objectives
-   2.  Users, roles and permissions
-   3.  Product scope and module catalogue
-   4.  Detailed functional requirements (30 modules)
-   5.  End-to-end workflows
-   6.  Core data model
-   7.  Non-functional requirements
-   8.  Integrations and external dependencies
-   9.  Reporting and analytics
-   10. MVP, subsequent releases and prioritisation
-   11. Acceptance criteria and definition of done
-   12. Risks, assumptions and open decisions

# 1. Product overview and objectives

The General Clinic Automation System (GCAS) is a modular platform to
manage the patient journey from registration and appointment booking
through consultation, prescription, pharmacy dispensing, laboratory
testing, billing, payment and follow-up. It should support a single
clinic initially, with a design that can later support multiple
branches.

## Product objectives

-   Centralise patient, appointment, clinical, pharmacy, laboratory and
    financial records.

-   Reduce manual data entry, duplicate records, missed appointments and
    billing errors.

-   Give each staff role access only to the functions and patient
    information required for its work.

-   Enable patients to request appointments through reception, website
    and WhatsApp, subject to availability.

-   Provide traceable clinical records, stock movements, payments and
    user actions.

-   Offer operational dashboards and reports for clinic management.

## Success measures (initial targets to validate)

-   At least 95% of appointments are recorded in the system.

-   Reception can locate an existing patient using patient ID or mobile
    number in under 10 seconds under normal load.

-   Every invoice, stock adjustment, prescription and lab result has an
    attributable user and timestamp.

-   Appointment reminders and WhatsApp message outcomes are logged and
    visible to authorised staff.

-   Daily collection and outstanding-balance reports reconcile with
    recorded payments.

# 2. Users, roles and permissions

| Role \| Typical permissions \|

| --- \| --- \|

| Clinic owner / Super Admin \| Full clinic configuration, users, roles,
  branches, financial and operational reports, audit access. \|

| Administrator \| Day-to-day configuration, staff accounts, master data
  and operational oversight; financial permissions configurable. \|

| Doctor \| Assigned patient records, consultation notes, diagnosis,
  prescriptions, test requests, referrals and follow-ups. \|

| Receptionist \| Patient registration, appointment booking, check-in,
  queue, basic billing and communication; no unrestricted clinical
  editing. \|

| Pharmacist \| Medicine master (as authorised), purchase, batch/expiry
  inventory, dispensing, sales and returns. \|

| Lab technician \| Lab worklist, sample collection, processing and
  result entry; verification/approval may require a separate authorised
  role. \|

| Accountant / Cashier \| Invoices, receipts, payment allocation,
  refunds (permission-controlled), expenses and finance reports. \|

| Patient \| Own profile, appointments, prescriptions, reports, invoices
  and payment history through a patient portal, if enabled. \|

## Permission principles

-   Use role-based access control with optional per-user overrides and
    branch-level scope.

-   Separate clinical authoring, clinical verification, dispensing,
    payment collection and refund permissions.

-   Restrict access to sensitive patient records; log viewing, editing,
    exporting and printing where appropriate.

-   Do not allow a user to approve their own high-risk action if clinic
    policy requires separation of duties.

# 3. Product scope and module catalogue

-   1.  Authentication and user management
-   2.  Dashboard and analytics
-   3.  Patient management
-   4.  Appointment management
-   5.  WhatsApp automation
-   6.  Queue and token management
-   7.  Doctor management
-   8.  Consultation and clinical management
-   9.  Prescription management
-   10. Pharmacy management
-   11. Laboratory management
-   12. Billing and invoices
-   13. Payment management
-   14. Supplier and purchase management
-   15. Expense and accounts management
-   16. Staff and HR management
-   17. Notifications and communication
-   18. Medical records / EMR
-   19. Reports and business analytics
-   20. Clinic settings and configuration
-   21. Document and print management
-   22. Security and data protection
-   23. Patient portal
-   24. Clinic website / public booking
-   25. Multi-branch management
-   26. Medical equipment management
-   27. General inventory and assets
-   28. Advanced automation and integrations
-   29. AI-assisted features
-   30. Advanced / future services

# 4.1 Authentication and user management

Purpose: Provide secure access to the system and manage staff identities
and permissions.

## Functional requirements

-   Login/logout; password reset and change; optional OTP or two-factor
    authentication.

-   Create, edit, deactivate and reactivate staff accounts; assign role,
    branch and status.

-   Configure role permissions by module and action (view, create, edit,
    delete, approve, export, refund).

-   Record login history, failed login attempts, session activity and
    user actions.

-   Support staff profile, department, designation, attendance, shifts
    and leave records where HR is enabled.

## Business rules and validations

-   Passwords must be stored using a modern password-hashing algorithm;
    never store plaintext passwords.

-   Deactivated users cannot start new sessions; existing sessions
    should be revoked.

-   Permission checks must be enforced by the backend, not only hidden
    in the UI.

## Acceptance criteria

-   Unauthorised users cannot access protected pages or APIs.

-   An administrator can assign a role and verify the effective
    permissions.

# 4.2 Dashboard and analytics

Purpose: Show role-specific operational information and actionable
alerts.

## Functional requirements

-   Admin dashboard: patient counts, appointments, queue, collections,
    pending balances, pharmacy alerts and lab workload.

-   Doctor dashboard: today's schedule, waiting patients, assigned
    consultations and pending follow-ups.

-   Reception dashboard: bookings, check-ins, queue status,
    cancellations and no-shows.

-   Pharmacy dashboard: sales, purchase activity, low-stock and
    near-expiry batches.

-   Laboratory dashboard: requested, collected, processing, pending
    verification and completed tests.

-   Accountant dashboard: collections by payment method, refunds,
    expenses and outstanding balances.

-   Support date range, branch, doctor and department filters; charts
    and drill-down links.

## Business rules and validations

-   Dashboard figures must use the same definitions as their
    corresponding reports.

-   Users only see records permitted by their role and branch.

## Acceptance criteria

-   A user can open a dashboard metric and see the filtered source
    records.

# 4.3 Patient management

Purpose: Maintain a reliable longitudinal patient record.

## Functional requirements

-   Register a patient with unique patient ID, name, date of birth/age,
    gender, mobile, address and emergency contact.

-   Capture optional email, WhatsApp number, blood group, patient photo
    and identity/document attachments where lawful and necessary.

-   Search by patient ID, name, mobile number or other approved
    identifiers; provide filters and duplicate warnings.

-   Maintain allergies, existing conditions, past
    medical/surgical/family history, current medication and patient
    notes.

-   Show a chronological timeline of appointments, consultations,
    prescriptions, lab reports, invoices and payments.

-   Support profile updates, archive/deactivation, export and
    duplicate-record review/merge with audit history.

## Business rules and validations

-   Do not silently merge patients; require an authorised user to review
    and confirm.

-   Use a stable internal patient identifier; mobile number alone is not
    a safe unique key.

-   Capture consent and guardian details where applicable.

## Acceptance criteria

-   A receptionist can register a patient and retrieve the same record
    on a later visit.

-   Edits to important demographic and clinical fields are attributable
    to a user and timestamp.

# 4.4 Appointment management

Purpose: Manage appointment requests, schedules, availability and
booking lifecycle.

## Functional requirements

-   Create bookings from reception, walk-in, website, patient portal and
    WhatsApp channels.

-   Select patient, doctor/department, appointment type, date, time
    slot, reason and booking source.

-   Configure doctor working hours, breaks, holidays, slot duration,
    capacity and booking horizon.

-   Show calendar views by day, week, month, doctor and branch.

-   Confirm, reschedule, cancel, mark arrived, in consultation,
    completed or no-show.

-   Support waitlist, emergency/priority requests, recurring
    appointments and follow-up booking.

-   Send configurable confirmations and reminders; retain notification
    delivery status.

## Business rules and validations

-   Prevent double booking for the same doctor/resource and slot unless
    overbooking is explicitly enabled.

-   Store clinic-local time zone and display times consistently.

-   An appointment request is not confirmed until a valid slot is
    reserved and the booking policy is satisfied.

## Acceptance criteria

-   Two simultaneous requests cannot reserve the same capacity beyond
    configured limits.

-   Staff can see booking source and complete appointment status
    history.

# 4.5 WhatsApp automation

Purpose: Allow patients to interact with the clinic using the official
WhatsApp Business Platform.

## Functional requirements

-   Connect an approved WhatsApp Business number through the Cloud API
    or an approved provider.

-   Handle inbound webhooks, verify webhook authenticity and record
    message identifiers and delivery statuses.

-   Provide opt-in/consent capture and opt-out handling for
    non-essential messages.

-   Offer automated menu or conversational flows for appointment
    request, available slot enquiry, reschedule, cancellation, clinic
    hours, address and contact details.

-   Identify an existing patient using a verified phone number plus a
    safe confirmation step; allow new-patient intake.

-   Check live doctor schedules and create a pending request or
    confirmed appointment according to clinic policy.

-   Send confirmation, reminder, cancellation and reschedule messages
    using approved templates where required.

-   Allow handover to a receptionist, show conversation history and
    record staff responses.

-   Support Gujarati, Hindi and English message content; configure
    language preference per patient.

-   Provide message logs, retry/error handling, template management,
    delivery reports and webhook monitoring.

## Business rules and validations

-   Never expose another patient's information in a WhatsApp
    conversation.

-   Do not treat an inbound message as sufficient proof of identity for
    sensitive medical records.

-   Follow WhatsApp template, opt-in, messaging-window and platform
    policy requirements.

-   Do not confirm a booking until slot availability and database
    reservation succeed.

## Acceptance criteria

-   A patient can request a slot and receive an accurate
    pending/confirmed response.

-   Reception can take over a conversation and see the booking context.

-   Failed messages are visible for authorised staff to investigate.

# 4.6 Queue and token management

Purpose: Coordinate patient arrival and consultation order.

## Functional requirements

-   Check in an appointment or register a walk-in patient; generate a
    branch/doctor/day token.

-   Show waiting, called, in consultation, completed, skipped and
    cancelled states.

-   Provide doctor-wise queue, priority handling, emergency override and
    queue display screen.

-   Record called time, consultation start/end and waiting duration.

-   Allow authorised queue reorder with a reason and audit record.

## Business rules and validations

-   Token numbers must be unique within the configured token scope.

-   Priority and emergency handling must follow clinic policy and remain
    auditable.

## Acceptance criteria

-   Reception can check in a patient and doctor can call the next
    eligible patient.

# 4.7 Doctor management

Purpose: Maintain doctor profiles and schedule configuration.

## Functional requirements

-   Store doctor name, photo, qualifications, specialisation,
    experience, registration number and contact details.

-   Configure consultation fees, appointment types, branch association
    and availability.

-   Manage working days, shifts, breaks, leave, holidays and temporary
    schedule overrides.

-   Show doctor appointment list, consultation history and operational
    performance reports.

## Business rules and validations

-   Registration and qualification fields should be verified by clinic
    administrators before publication.

-   Schedule changes must update future slot availability without
    altering completed appointments.

# 4.8 Consultation and clinical management

Purpose: Provide structured documentation of clinical encounters.

## Functional requirements

-   Open a consultation from a checked-in appointment or permitted
    walk-in visit.

-   Capture chief complaints, symptom duration, history of present
    illness, past/family history and examination findings.

-   Record vitals: blood pressure, pulse, temperature, respiratory rate,
    SpO2, height and weight; calculate BMI where valid.

-   Record diagnosis, differential diagnosis, assessment, plan, clinical
    notes, referrals and follow-up date.

-   Support SOAP note structure and reusable templates.

-   Display relevant allergies, current medicines, previous diagnoses,
    prescriptions and test reports during consultation.

-   Save draft, sign/finalise and amend through an auditable
    addendum/version process.

## Business rules and validations

-   Clinical fields must be distinguishable from administrative notes.

-   Only authorised clinicians can finalise or amend clinical
    documentation.

-   AI-generated content, if introduced, must be clearly labelled as
    draft and clinician-reviewed.

## Acceptance criteria

-   A doctor can review prior history, document a visit and finalise the
    encounter with attribution.

# 4.9 Prescription management

Purpose: Create clear, printable and traceable medication instructions.

## Functional requirements

-   Create a prescription linked to patient, encounter and prescribing
    doctor.

-   Add medicine, generic/brand, strength, dosage, route, frequency,
    duration, quantity and food instructions.

-   Add diagnosis, advice, investigations, follow-up and special
    instructions.

-   Search clinic medicine catalogue and optionally show formulary/stock
    availability without forcing a substitution.

-   Save draft, sign, print, download PDF and share through an
    authorised communication channel.

-   View prescription history and reprint; preserve version history for
    amendments.

## Business rules and validations

-   Only authorised prescribers can issue/finalise prescriptions.

-   Substitution or dispensing changes must be recorded by the
    pharmacist and follow applicable rules.

-   Prescription data must not be silently overwritten after issue.

# 4.10 Pharmacy management

Purpose: Control medicine catalogue, procurement, batch inventory,
dispensing and sales.

## Functional requirements

-   Maintain medicine master: name, generic, brand, category,
    composition, form, strength, manufacturer, unit, barcode, HSN/tax
    configuration and pricing.

-   Record purchase orders, supplier invoices, batch number, quantity,
    purchase cost, MRP, expiry and tax.

-   Track stock by medicine, batch, branch and storage location; record
    stock-in, stock-out, transfer, adjustment, damage and expiry.

-   Configure reorder thresholds, low-stock and near-expiry alerts.

-   Dispense against a prescription or process walk-in sales; record
    quantity, batch, discount, tax and cashier.

-   Support POS search, barcode scanning, invoice/receipt, sales return
    and purchase return.

-   Provide stock ledger, batch traceability, stock valuation and
    sales/purchase/profit reports.

## Business rules and validations

-   Prevent dispensing more than available stock unless a controlled
    negative-stock policy is approved.

-   Use batch/expiry-aware dispensing (for example, FEFO where
    configured).

-   Returns must reference the original sale and follow a defined
    restock/quarantine policy.

-   Tax and invoice rules must be configured and verified for the
    clinic's jurisdiction.

## Acceptance criteria

-   A sale reduces the correct batch stock and creates a traceable
    invoice.

-   An authorised user can reconcile physical stock against system
    stock.

# 4.11 Laboratory management

Purpose: Manage test catalogues, orders, samples, results, verification
and reports.

## Functional requirements

-   Maintain test catalogue, category, code, price, sample type,
    preparation instructions and turnaround target.

-   Configure test parameters, units and reference ranges, including
    age/sex-specific ranges where clinically appropriate.

-   Create lab orders from consultation or billing; assign sample
    collection and processing tasks.

-   Generate sample/accession ID and barcode; track requested,
    collected, received, processing, completed, verified and delivered
    states.

-   Record results manually or import from supported analysers in a
    later integration phase.

-   Support result validation, critical-result flagging and authorised
    verification/approval.

-   Generate branded reports, print/download PDF and share securely with
    the patient.

-   Retain prior reports, amendments, comments and audit history.

## Business rules and validations

-   Reference ranges and units must be reviewed by the responsible
    laboratory professional.

-   Critical result alerts must follow an approved clinic escalation
    protocol.

-   Only authorised users can verify/finalise reports; corrections must
    preserve the original result and reason.

## Acceptance criteria

-   A test order can be tracked from request to report delivery.

-   An unverified report cannot be presented as a final approved report.

# 4.12 Billing and invoice management

Purpose: Create itemised bills for consultation, pharmacy, laboratory
and other services.

## Functional requirements

-   Create bills from appointments, consultations, pharmacy sales and
    lab orders.

-   Support combined invoices, itemised charges, discounts, tax,
    deposits, partial and full payments.

-   Generate sequential invoice numbers according to configured
    branch/financial-year rules.

-   Print/download invoices and receipts; record credit/debit notes and
    adjustments where applicable.

-   Track draft, issued, partially paid, paid, cancelled, refunded and
    overdue states.

-   Show outstanding balance and billing history.

## Business rules and validations

-   Issued invoices must not be silently edited; use controlled
    adjustment/credit-note workflows.

-   Tax rules, invoice fields and numbering must be validated for the
    applicable jurisdiction.

# 4.13 Payment management

Purpose: Record and reconcile patient and supplier payments.

## Functional requirements

-   Accept cash, UPI, card, bank transfer and configured online payment
    gateway transactions.

-   Record amount, currency, date/time, payer, method,
    transaction/reference ID and invoice allocation.

-   Support split tender and partial payments.

-   Track pending, successful, failed, reversed and refunded
    transactions.

-   Record refund request, approval, reason and payment reference.

-   Provide daily collection and payment-method reconciliation.

## Business rules and validations

-   Do not mark an online payment successful based only on a browser
    redirect; verify server-side gateway status/webhook.

-   Refund permissions must be separate and auditable.

# 4.14 Supplier and purchase management

Purpose: Manage medicine and consumable vendors and procurement records.

## Functional requirements

-   Create supplier profiles with legal name, contacts, address, tax
    identifiers and payment terms.

-   Create purchase orders, receive goods, record supplier invoice and
    batch/expiry details.

-   Track partial deliveries, purchase returns, supplier payments and
    outstanding balances.

-   Maintain supplier ledger, purchase history and supplier performance
    data.

## Business rules and validations

-   Receiving goods should update inventory only after an authorised
    goods-received action.

-   Purchase return must reference the relevant purchase/stock batch.

# 4.15 Expense and accounts management

Purpose: Record clinic operating costs and provide basic financial
visibility.

## Functional requirements

-   Create expense categories and expense records with date, amount,
    payment method, vendor, description and receipt attachment.

-   Track rent, utilities, salaries, maintenance, supplies and other
    configurable expenses.

-   Maintain cashbook, income/expense ledger, receivables, payables and
    daily cash closing.

-   Provide period-based income, expense and profit/loss summaries.

## Business rules and validations

-   Define whether the product provides operational summaries or full
    accounting; do not represent basic reports as statutory accounting
    without validation.

-   Restrict financial exports and adjustments by role.

# 4.16 Staff and HR management

Purpose: Maintain staff details and optional attendance/payroll
workflows.

## Functional requirements

-   Store staff profile, role, department, designation, employment
    status and documents.

-   Record attendance, check-in/out, shifts, leave requests and
    approvals.

-   Optionally manage salary components, payroll periods and payslip
    generation.

-   Provide staff activity and attendance reports.

## Business rules and validations

-   Payroll and statutory deductions require jurisdiction-specific
    configuration and validation.

# 4.17 Notifications and communication

Purpose: Send operational messages through approved channels.

## Functional requirements

-   Support in-app notifications, WhatsApp, SMS and email through
    configurable providers.

-   Configure templates for appointment confirmation/reminder,
    cancellation, follow-up, payment, lab report and internal staff
    alerts.

-   Track queued, sent, delivered, failed and read states where provider
    supports them.

-   Provide retry rules, delivery logs, quiet hours, language
    preferences and opt-out controls.

## Business rules and validations

-   Use approved templates and consent rules for each communication
    channel.

-   Do not include sensitive clinical details in generic notification
    previews.

# 4.18 Medical records / EMR

Purpose: Provide a longitudinal, auditable view of a patient's health
information.

## Functional requirements

-   Combine encounters, diagnoses, prescriptions, allergies,
    medications, vitals, lab reports, referrals and uploaded documents.

-   Show patient timeline and filters by record type/date/doctor.

-   Support medical certificates, referral letters and discharge
    summaries where relevant.

-   Provide controlled access, export and record amendment history.

## Business rules and validations

-   Preserve source, author, timestamp and status for clinical records.

-   Patient access and disclosure must follow consent and applicable
    privacy requirements.

# 4.19 Reports and business analytics

Purpose: Enable operational, clinical and financial monitoring.

## Functional requirements

-   Patient reports: new/returning patients, demographics and visit
    history.

-   Appointment reports: booked, completed, cancelled, no-show,
    doctor-wise and source-wise.

-   Doctor reports: consultations, follow-ups and configured revenue
    measures.

-   Pharmacy reports: sales, purchases, batch stock, expiry, returns and
    margins.

-   Laboratory reports: test volumes, pending work, turnaround time and
    revenue.

-   Finance reports: collections, payment modes, expenses, outstanding
    balances, refunds and tax summaries.

-   Support filters, export to PDF/CSV/XLSX and permission-controlled
    scheduled reports.

## Business rules and validations

-   Report definitions must be documented and consistent across
    dashboards and exports.

-   Exports must respect the same access controls as on-screen data.

# 4.20 Clinic settings and configuration

Purpose: Allow authorised administrators to configure the clinic without
code changes.

## Functional requirements

-   Configure clinic name, logo, address, contact details, registration
    details and branches.

-   Set working hours, holidays, appointment slot rules, consultation
    fees and service catalogue.

-   Configure invoice, prescription, lab report and print templates.

-   Set currency, locale, time zone, tax settings, numbering sequences
    and language options.

-   Configure notification providers, WhatsApp connection, backup policy
    and user-defined lists.

## Business rules and validations

-   Changes to financial, clinical or communication settings must be
    logged.

-   Sensitive API credentials must be stored securely and never shown in
    full after saving.

# 4.21 Document and print management

Purpose: Generate and manage clinic documents.

## Functional requirements

-   Generate registration slips, appointment/token slips, prescriptions,
    lab reports, invoices and payment receipts.

-   Generate certificates and referral letters using approved templates.

-   Support PDF download, printer-friendly layout, clinic branding and
    digital signatures.

-   Upload and categorise patient/staff/supplier documents with access
    restrictions.

-   Maintain document metadata, upload source and version history.

## Business rules and validations

-   Templates must be tested on common paper sizes and printers.

-   Digital signatures must not be represented as legally valid unless
    the selected method meets applicable requirements.

# 4.22 Security and data protection

Purpose: Protect patient, clinical, financial and operational data.

## Functional requirements

-   Enforce HTTPS, secure authentication, backend authorisation and
    least-privilege access.

-   Encrypt sensitive data in transit and apply suitable encryption at
    rest and to backups.

-   Maintain audit trails for create/update/delete, view/export,
    approval, refund and stock adjustment actions.

-   Configure session expiry, rate limits, account lockout controls and
    secure secrets management.

-   Provide backup, restore testing, disaster recovery and
    data-retention controls.

-   Support consent records, access/correction workflows and secure data
    export/deletion where legally permitted.

## Business rules and validations

-   Do not store payment card details unless the system is specifically
    certified and designed to do so; use a compliant payment provider.

-   Production security requires independent testing and a documented
    incident response process.

# 4.23 Patient portal

Purpose: Allow patients to access their own information through a secure
web experience.

## Functional requirements

-   Register/verify patient account using approved identity
    verification.

-   View and request appointments; cancel/reschedule within clinic
    policy.

-   View own prescriptions, released lab reports, invoices, receipts and
    visit summaries.

-   Update permitted contact details and communication preferences.

-   Make online payments through a supported gateway.

-   Download documents and submit non-emergency administrative queries.

## Business rules and validations

-   Patient accounts must only access records linked through a verified
    identity-matching process.

-   Clearly state that the portal is not an emergency service.

# 4.24 Clinic website and public booking

Purpose: Provide a public-facing clinic information and
appointment-request channel.

## Functional requirements

-   Display clinic profile, services, doctor profiles, timings,
    location/map, contact and FAQs.

-   Provide appointment request form and WhatsApp contact link.

-   Show only approved availability information; booking must be
    confirmed by the scheduling service.

-   Support responsive design, accessibility, SEO metadata, privacy
    notice and terms.

## Business rules and validations

-   Do not expose internal schedules, patient names or operational data
    publicly.

# 4.25 Multi-branch management

Purpose: Extend the platform from one clinic to multiple locations.

## Functional requirements

-   Create branches with separate address, time zone (if applicable),
    hours and contact details.

-   Assign doctors, staff, services, stock and resources to branches.

-   Support branch-level appointments, queues, invoices, inventory and
    reports.

-   Provide central administration and consolidated reporting.

-   Support controlled inter-branch stock transfer.

## Business rules and validations

-   Every branch-scoped record must carry a branch identifier.

-   Cross-branch patient visibility must follow configured policy and
    consent.

# 4.26 Medical equipment management

Purpose: Track clinic equipment and maintenance lifecycle.

## Functional requirements

-   Register equipment with category, serial number, purchase date,
    vendor, warranty and location.

-   Record maintenance, repair, calibration and service schedules.

-   Track equipment availability, downtime, service history and costs.

-   Generate upcoming-maintenance and warranty-expiry alerts.

## Business rules and validations

-   Calibration and service records must be maintained by authorised
    staff.

# 4.27 General inventory and assets

Purpose: Track non-pharmacy supplies and clinic assets.

## Functional requirements

-   Maintain consumables, stationery, PPE and other supply catalogue.

-   Record receipts, issues, transfers, adjustments, reorder levels and
    stock audits.

-   Register fixed assets, assign custodians and track location/status.

-   Generate inventory valuation and asset register reports.

## Business rules and validations

-   Keep general supplies separate from regulated medicine inventory and
    dispensing records.

# 4.28 Advanced automation and integrations

Purpose: Connect the platform to external services and supported
devices.

## Functional requirements

-   Expose documented, authenticated REST APIs for approved
    integrations.

-   Use webhooks for payment status, messaging events and other
    supported external updates.

-   Integrate WhatsApp Business Platform, SMS, email, payment gateway,
    cloud storage and calendar where required.

-   Support barcode/QR scanners and common printers.

-   Plan optional integrations with laboratory analysers, accounting
    tools and external labs.

-   Maintain integration health, error logs, retries and credential
    rotation.

## Business rules and validations

-   All external callbacks must be authenticated and idempotent where
    possible.

-   Integration failures must not silently create duplicate bookings,
    invoices or payments.

# 4.29 AI-assisted features

Purpose: Provide optional productivity support without replacing
professional judgement.

## Functional requirements

-   AI FAQ assistant for clinic timings, location, services and booking
    guidance.

-   AI appointment-intent classification and routing to booking flow.

-   Draft summaries of patient-provided documents or historical records
    for clinician review.

-   Voice-to-text draft clinical notes with explicit clinician approval.

-   Extract structured fields from uploaded documents for human
    verification.

-   Inventory demand forecasting and operational trend summaries.

-   Clearly label AI-generated suggestions, retain source/context and
    allow correction.

## Business rules and validations

-   AI must not autonomously diagnose, prescribe, change a medical
    record or release a lab result.

-   Clinical outputs require review and approval by an appropriately
    qualified professional.

-   Do not send identifiable patient data to an AI provider unless the
    data-processing, consent and security requirements have been
    reviewed.

# 4.30 Advanced and future services

Purpose: Provide optional expansion modules for clinics that need
broader services.

## Functional requirements

-   Telemedicine/video consultation with consent and appointment
    linkage.

-   Home sample collection scheduling, route/assignment and collection
    status.

-   Vaccination and immunisation scheduling where applicable.

-   Health-checkup packages and preventive-care reminders.

-   Insurance/TPA and corporate patient workflows, subject to insurer
    requirements.

-   Referral management, medical camps, loyalty/membership plans and
    patient feedback.

-   IVR/voice booking and offline-first data capture with controlled
    synchronisation.

## Business rules and validations

-   Each optional service needs its own operational, consent, billing
    and regulatory review before activation.

# 5. End-to-end workflows

## 5.1 In-clinic patient journey

1.  Reception searches for an existing patient or registers a new
    patient.

2.  Reception creates/checks in an appointment or walk-in visit.

3.  System generates a token and adds the patient to the appropriate
    queue.

4.  Doctor reviews relevant history, records vitals and documents the
    consultation.

5.  Doctor finalises diagnosis, prescription and any lab requests.

6.  Pharmacy dispenses prescribed medicines; laboratory processes
    ordered tests.

7.  Cashier creates or completes the invoice and records payment.

8.  System stores the encounter and schedules follow-up/reminders as
    configured.

## 5.2 WhatsApp appointment journey

1.  Patient messages the clinic's official WhatsApp number.

2.  Webhook receives the message and routes it to the configured booking
    flow.

3.  Bot explains available options and captures minimum booking details.

4.  System matches or creates a patient record using a safe verification
    process.

5.  Patient chooses doctor/service and requests an available slot.

6.  Scheduling service checks and reserves capacity atomically.

7.  Patient receives pending or confirmed status; receptionist can take
    over if needed.

8.  Reminder and status messages are logged and sent according to
    consent and platform rules.

## 5.3 Laboratory journey

1.  Doctor or authorised staff creates a test order.

2.  Billing/payment policy is applied and sample collection is
    scheduled.

3.  Lab staff collect and label the sample with a unique accession ID.

4.  Technician records processing and results.

5.  Authorised professional verifies and releases the report.

6.  Patient/doctor is notified and the report is made available through
    an approved channel.

## 5.4 Pharmacy journey

1.  Medicine is procured and received against a supplier invoice.

2.  Batch, expiry, quantity and cost are recorded into stock.

3.  Pharmacist opens a prescription or walk-in sale.

4.  System selects/records batch and validates available quantity.

5.  Invoice is issued and stock is reduced.

6.  Returns, adjustments and expiry disposal are recorded with audit
    trail.

# 6. Core data model (conceptual)

The final schema should be normalised and reviewed during technical
design. Suggested primary entities and relationships:

| Entity group \| Purpose \|

| --- \| --- \|

| User, Role, Permission, UserRole \| Authentication, access control and
  audit attribution. \|

| Branch, Department, Service, ClinicSetting \| Clinic structure and
  configurable operations. \|

| Patient, PatientContact, PatientConsent, PatientDocument \| Patient
  identity, preferences, consent and files. \|

| Doctor, DoctorBranch, DoctorSchedule, DoctorLeave \| Doctor profiles
  and availability. \|

| Appointment, AppointmentStatusHistory, QueueToken \| Booking lifecycle
  and queue operations. \|

| Encounter, Vital, Diagnosis, ClinicalNote, Referral \| Clinical
  consultation records. \|

| Prescription, PrescriptionItem, MedicationCatalog \| Prescribing and
  medicine instructions. \|

| Medicine, Manufacturer, Supplier, PurchaseOrder, PurchaseInvoice \|
  Medicine catalogue and procurement. \|

| StockBatch, StockMovement, StockAdjustment, StockTransfer \| Batch
  inventory and traceability. \|

| PharmacySale, PharmacySaleItem, SalesReturn \| Dispensing and retail
  transactions. \|

| LabTest, LabParameter, LabOrder, Sample, LabResult, LabReport \|
  Laboratory workflow and results. \|

| Invoice, InvoiceItem, Payment, Refund, Expense \| Billing, collection
  and expenses. \|

| Notification, MessageLog, WhatsAppConversation, WebhookEvent \|
  Communication and integration tracking. \|

| AuditLog, FileAsset, BackupJob, IntegrationCredential \| Security,
  files, backup and integration operations. \|

# 7. Non-functional requirements

| Quality attribute \| Requirement \|

| --- \| --- \|

| Security \| Backend-enforced RBAC, HTTPS, secure password hashing,
  secrets management, audit logs, rate limiting and vulnerability
  management. \|

| Privacy \| Collect only necessary personal/health data; define
  consent, retention, disclosure and access policies. \|

| Availability \| Define target uptime and recovery objectives before
  production; monitor service health and dependencies. \|

| Performance \| Common patient search and appointment views should
  respond quickly under expected clinic load; establish measurable
  load-test targets. \|

| Scalability \| Support growth in patients, appointments, branches,
  files and message volume without redesigning core entities. \|

| Reliability \| Use transactions for appointment slot reservation,
  invoice issuance, stock deduction and payment allocation. \|

| Usability \| Responsive desktop/tablet/mobile UI, clear status labels,
  validation messages and accessible form controls. \|

| Accessibility \| Aim for WCAG 2.1 AA for key patient and staff
  workflows. \|

| Interoperability \| Document APIs, stable identifiers, export formats
  and integration contracts. \|

| Auditability \| Record actor, action, entity, timestamp and
  before/after values for sensitive changes. \|

| Backup and recovery \| Automated backups, retention policy, restore
  drills and documented recovery procedure. \|

| Localisation \| Support configurable date/time formats, clinic time
  zone, currency and Gujarati/Hindi/English UI/message content. \|

# 8. Integrations and external dependencies

WhatsApp Business Platform: Inbound/outbound messaging, approved
templates, webhooks, consent and delivery status.

SMS / Email provider: Transactional notifications, OTP and fallback
messaging.

Payment gateway: Hosted checkout, signed webhooks, refunds and
reconciliation.

Cloud storage: Private storage for patient documents and generated PDFs
with access-controlled links.

Maps / location: Clinic location and directions on public pages.

Barcode / QR devices: Patient, sample and medicine identification.

Printers: A4 reports/invoices and optional thermal receipts.

Calendar: Optional doctor schedule synchronisation; define source of
truth and conflict policy.

External lab / analyser: Optional result exchange using a documented
vendor interface.

# 9. Reporting and analytics

-   Operational: patient visits, appointments, wait times, no-shows,
    doctor workload and service volumes.

-   Clinical operations: encounter counts, follow-up due lists and lab
    turnaround; clinical quality metrics require carefully defined
    governance.

-   Pharmacy: sales, purchases, stock on hand, batch expiry, returns,
    adjustments and gross margin.

-   Laboratory: test volumes, pending samples, turnaround time, amended
    results and revenue.

-   Finance: gross collections, net collections, refunds, outstanding
    invoices, expenses and payment-mode totals.

-   Administration: user activity, access logs, integration failures,
    backup status and audit events.

-   All reports should support a defined date range, relevant branch
    filters, role-based access and controlled export.

# 10. MVP, subsequent releases and prioritisation

| Release \| Included scope \|

| --- \| --- \|

| MVP / Release 1 \| Authentication and roles; patient registration;
  doctor profiles and schedules; appointment booking; queue/token;
  consultation; prescription; basic billing and payment; basic
  dashboard; audit trail and backup. \|

| Release 2 \| Pharmacy catalogue, batch inventory, purchase and sales;
  lab catalogue, sample workflow and reports; expenses; operational and
  financial reports; WhatsApp appointment requests and reminders. \|

| Release 3 \| Patient portal, public website booking, online payments,
  multi-branch, advanced notifications, supplier ledger, HR, equipment
  and general assets. \|

| Future / optional \| Telemedicine, home collection, IVR,
  insurance/TPA, corporate workflows, AI-assisted summaries, forecasting
  and advanced integrations. \|

Prioritisation labels: P0 = required for safe core operation; P1 =
important operational capability; P2 = optional/advanced. Final
priorities depend on clinic size, staffing, whether pharmacy/lab are
in-house, and budget.

# 11. Acceptance criteria and definition of done

-   Each feature has an approved user story, validation rules,
    permission rules and error states.

-   Core workflows pass end-to-end tests using realistic test data.

-   Patient, appointment, encounter, prescription, lab, stock, invoice
    and payment records are linked correctly.

-   Concurrent appointment requests cannot overbook capacity
    unintentionally.

-   Stock movements and financial transactions are atomic, traceable and
    reversible only through controlled workflows.

-   Clinical records and lab reports cannot be finalised by unauthorised
    users.

-   WhatsApp messages are consent-aware, correctly templated and safely
    handled when delivery fails.

-   Audit events are created for sensitive actions and are searchable by
    authorised administrators.

-   Automated tests, integration tests, security checks and user
    acceptance testing are completed.

-   Backup restoration is tested; production monitoring and support
    ownership are documented.

-   User training, admin guide, release notes and rollback plan are
    prepared.

# 12. Risks, assumptions and open decisions

## Key risks

-   Incorrect patient matching can expose private information or create
    duplicate records.

-   Double booking can occur without atomic slot reservation and clear
    schedule rules.

-   Incorrect batch/expiry handling can create pharmacy stock and
    patient-safety issues.

-   Unverified lab results or uncontrolled clinical edits can undermine
    record integrity.

-   WhatsApp, payment and SMS providers can change pricing, templates,
    limits or policies.

-   Tax, medical-record, privacy, retention and professional
    requirements vary by jurisdiction and must be reviewed by qualified
    local advisers.

## Assumptions

-   Initial deployment is for a general outpatient clinic;
    inpatient/ward management is not part of the core scope.

-   Pharmacy and laboratory modules are optional deployments and may be
    disabled if the clinic does not operate them.

-   One clinic/branch is the initial target; multi-branch is a later
    release.

-   WhatsApp integration uses the official WhatsApp Business Platform or
    an approved provider, not unofficial automation.

-   Online patient access and AI features are optional and require
    separate security/privacy review.

## Open decisions to resolve before implementation

-   Which clinic workflows and services are in scope (OPD only,
    procedures, vaccination, home collection, etc.)?

-   Will pharmacy and laboratory be operated by the clinic or integrated
    with external providers?

-   Which roles can create, approve and amend prescriptions, lab
    reports, refunds and stock adjustments?

-   What are appointment slot duration, booking horizon, cancellation
    window, no-show and emergency rules?

-   Which WhatsApp Business number/provider, languages, templates and
    opt-in process will be used?

-   Which payment gateway, tax/invoice rules, accounting expectations
    and printer types are required?

-   What hosting region, backup retention, uptime, recovery time and
    data-retention policy are required?

-   Which local legal, privacy, medical-record, pharmacy and laboratory
    standards apply?

# Appendix A --- Suggested primary navigation

-   Dashboard

-   Patients

-   Appointments

-   Queue / Tokens

-   Doctors & Staff

-   Consultations

-   Prescriptions

-   Pharmacy

-   Laboratory

-   Billing & Payments

-   Suppliers & Purchases

-   Expenses & Accounts

-   Reports

-   Notifications / WhatsApp

-   Documents

-   Patient Portal (optional)

-   Website (optional)

-   Settings

-   Audit & Security

# Appendix B --- Suggested development artefacts after PRD approval

-   User stories and use-case diagrams for each module.

-   Role-permission matrix and field-level access rules.

-   Information architecture, screen inventory and responsive
    wireframes.

-   ER diagram, database dictionary, indexes and retention design.

-   API specification (OpenAPI), webhook contracts and error model.

-   State-transition diagrams for appointments, prescriptions, lab
    orders, invoices, payments and stock batches.

-   Test plan, sample data, UAT scripts and release checklist.
