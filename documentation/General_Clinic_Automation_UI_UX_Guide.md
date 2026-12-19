# General Clinic Automation System

## Professional UI/UX Design Guide --- Figma

**Design level:** Professional SaaS\
**Primary tool:** Figma Design + FigJam\
**Product context:** General clinic in India; initially single-clinic,
with a structure that can support multiple branches later.\
**Languages to plan for:** English, Gujarati and Hindi.

------------------------------------------------------------------------

## 1. Purpose and design approach

This document is the working UI/UX design baseline for the General
Clinic Automation System. The objective is to create a usable,
consistent and role-aware clinic application---not simply an attractive
dashboard.

Follow this sequence:

1.  Product and user understanding
2.  Information Architecture (IA)
3.  User Flows
4.  Low-Fidelity Wireframes
5.  Design System
6.  High-Fidelity UI
7.  Interactive Prototype
8.  Usability Testing and iteration

Do not begin detailed visual styling before the main navigation, user
roles and critical workflows are understood and validated with clinic
stakeholders.

## 2. Product structure

The product can be organized into three connected experiences:

### 2.1 Staff Portal

The primary authenticated application for clinic employees: - Owner /
Admin - Doctor - Receptionist - Cashier / Accountant - Pharmacist (if
the clinic operates a pharmacy) - Laboratory Technician (if the clinic
operates a laboratory)

### 2.2 Patient Portal

A patient-facing experience for supported capabilities: - View or
request appointments - View appointment details and reminders - View
permitted prescriptions and reports - Update selected contact details -
View invoices or payment status, if enabled

### 2.3 Public Clinic Website

A public-facing website that may contain: - Clinic overview and contact
details - Doctors and services - Opening hours and location -
Appointment request or booking entry point

These experiences should share a consistent brand and design language
while using different navigation and permissions.

## 3. Information Architecture

### 3.1 Staff Portal navigation

Recommended primary navigation:

  -----------------------------------------------------------------------
  Group                   Module                  Main capabilities
  ----------------------- ----------------------- -----------------------
  Overview                Dashboard               KPIs, today's activity,
                                                  alerts, quick actions

  Patient Care            Patients                Patient list,
                                                  registration, profile,
                                                  medical history

  Patient Care            Appointments            Calendar, booking,
                                                  rescheduling,
                                                  cancellations

  Patient Care            Queue                   Tokens, waiting list,
                                                  patient calling, visit
                                                  status

  Clinical                Doctors                 Doctor profiles,
                                                  availability, schedules

  Clinical                Consultations           Clinical notes,
                                                  diagnosis, encounter
                                                  records

  Clinical                Prescriptions           Medication orders,
                                                  instructions,
                                                  print/share

  Operations              Pharmacy                Medicine catalogue,
                                                  stock, dispensing,
                                                  purchases

  Operations              Laboratory              Test catalogue, orders,
                                                  samples, results,
                                                  reports

  Operations              Inventory               Stock, suppliers,
                                                  purchase records,
                                                  expiry tracking

  Finance                 Billing                 Invoices, service
                                                  charges, discounts

  Finance                 Payments                Payment collection,
                                                  pending balances,
                                                  refunds

  Finance                 Expenses                Expense records and
                                                  categories

  Management              Staff                   Staff profiles, roles,
                                                  schedules

  Management              Reports                 Operational and
                                                  financial reports

  Communication           Notifications           WhatsApp/SMS/email
                                                  templates and delivery
                                                  status

  Administration          Settings                Clinic profile,
                                                  services, fees,
                                                  integrations,
                                                  permissions
  -----------------------------------------------------------------------

**Configuration rule:** Pharmacy, Laboratory and other operational
modules must be optional. If a clinic does not use a module, hide or
disable its navigation according to the clinic configuration and user
permissions.

### 3.2 Role-based navigation

  -----------------------------------------------------------------------
  Role                                Main navigation
  ----------------------------------- -----------------------------------
  Owner / Admin                       Dashboard, Patients, Appointments,
                                      Queue, Staff, Finance, Reports,
                                      Settings

  Doctor                              Dashboard, My Queue, Patients
                                      (authorized records),
                                      Consultations, Prescriptions,
                                      relevant reports

  Receptionist                        Dashboard, Patients, Appointments,
                                      Queue

  Cashier                             Billing, Payments, Invoices,
                                      Refunds

  Pharmacist                          Pharmacy, Medicine Catalogue,
                                      Stock, Sales, Purchases, Suppliers

  Lab Technician                      Lab Orders, Samples, Results,
                                      Reports

  Patient                             Appointments, permitted
                                      Prescriptions/Reports, Profile,
                                      Billing (if enabled)
  -----------------------------------------------------------------------

**Security requirement:** Hiding a menu item is not authorization.
Enforce role and permission checks in the backend/API and at the
data-access layer. Apply least-privilege access, especially to clinical
records.

### 3.3 Module hierarchy

For each module, define: - List or overview screen - Create/add action -
Detail/profile screen - Edit action - Status and lifecycle - Search,
filters and sorting - Empty, loading and error states - Permission
rules - Relevant print/export actions

Example --- Patients: - Patient List - Search - Filters - Add Patient -
Patient Profile - Overview - Visits - Medical History - Prescriptions -
Lab Reports - Billing History - Edit Patient - Merge/resolve duplicate
(restricted workflow)

## 4. User Flows

A user flow describes the steps, decisions and outcomes involved in
completing a task. Create one diagram per major task rather than one
enormous diagram.

### 4.1 Core patient journey

``` mermaid
flowchart TD
    A([Patient arrives]) --> B{Existing patient?}
    B -->|Yes| C[Search patient]
    B -->|No| D[Register patient]
    C --> E[Verify patient details]
    D --> E
    E --> F{Appointment booked?}
    F -->|Yes| G[Confirm appointment]
    F -->|No| H[Create walk-in visit]
    G --> I[Check-in patient]
    H --> I
    I --> J[Generate queue token]
    J --> K[Doctor calls patient]
    K --> L[Consultation]
    L --> M{Lab test required?}
    M -->|Yes| N[Create lab order]
    M -->|No| O[Create prescription]
    N --> P[Record and verify results]
    P --> O
    O --> Q[Generate bill]
    Q --> R[Record payment]
    R --> S{Clinic pharmacy used?}
    S -->|Yes| T[Dispense medicines]
    S -->|No| U[Provide prescription]
    T --> V[Arrange follow-up if needed]
    U --> V
    V --> W([Visit completed])
```

This is a baseline flow, not a fixed clinical policy. Validate the
actual sequence with the clinic. For example, some clinics collect
consultation fees before the consultation.

### 4.2 Patient registration --- Receptionist

1.  Open Patient Management.
2.  Search using an approved identifier or patient details.
3.  Review possible duplicate matches.
4.  If a match exists, verify details and open the existing record.
5.  Otherwise, select Add Patient.
6.  Enter required demographic and contact information.
7.  Save the record.
8.  Open the patient profile or continue to appointment/visit creation.

Include alternate paths: - Possible duplicate found - Required field
missing - Invalid contact information - Save failure - User lacks
permission

### 4.3 Appointment booking --- Receptionist or Patient

1.  Open Appointments.
2.  Select doctor or service.
3.  Select date.
4.  View available slots.
5.  Select a slot.
6.  Find or register the patient.
7.  Review booking details.
8.  Confirm appointment.
9.  Trigger confirmation/reminder if the integration is enabled.

Decision points: - Is the slot still available? - Is the doctor
available? - Does the patient already have a record? - Is the
appointment cancelled or rescheduled? - Is confirmation delivery
successful?

### 4.4 Walk-in patient

1.  Receptionist selects New Walk-in Visit.
2.  Search for an existing patient.
3.  Register a new patient if no match is found.
4.  Select doctor/service, if applicable.
5.  Create visit and check-in.
6.  Generate queue token.
7.  Show the patient in the relevant queue.

### 4.5 Check-in and queue

1.  Find the appointment or walk-in visit.
2.  Verify patient and visit details.
3.  Mark patient as checked in.
4.  Generate or assign token.
5.  Place patient in the correct queue.
6.  Update status as waiting, called, in consultation, completed or
    cancelled.

Avoid relying on color alone for status; pair colors with text and/or
icons.

### 4.6 Doctor consultation

1.  Doctor opens My Queue.
2.  Selects the next patient.
3.  Reviews relevant patient history and allergies where available.
4.  Records symptoms, observations and clinical notes.
5.  Adds diagnosis.
6.  Creates prescription if needed.
7.  Creates lab orders if needed.
8.  Saves the consultation.
9.  Updates visit status and follow-up plan.

Clinical fields and terminology must be validated by qualified clinic
staff. Do not invent medical defaults.

### 4.7 Billing and payment

1.  Cashier opens the visit or creates an invoice.
2.  Reviews consultation and service charges.
3.  Adds authorized charges or discounts.
4.  Reviews invoice total.
5.  Selects payment method.
6.  Records full or partial payment.
7.  Generates receipt.
8.  Updates outstanding balance.

Suggested invoice/payment states: - Draft - Unpaid - Partially paid -
Paid - Cancelled - Refund pending / Refunded

Define refund permissions and audit history separately.

### 4.8 Pharmacy

1.  Pharmacist opens the prescription/order.
2.  Reviews prescribed items.
3.  Checks stock availability.
4.  Records quantities dispensed.
5.  Records substitutions only according to clinic policy and authorized
    professional review.
6.  Updates stock and dispensing status.
7.  Produces a dispensing record/receipt as configured.

### 4.9 Laboratory

1.  Technician opens pending lab orders.
2.  Verifies patient and requested test.
3.  Records sample collection and status.
4.  Processes the test according to clinic workflow.
5.  Enters results.
6.  Completes required verification.
7.  Releases the report to authorized users/patient access, where
    enabled.

### 4.10 Follow-up

1.  Doctor records follow-up recommendation.
2.  System records the suggested date or interval.
3.  Authorized staff arrange the appointment if required.
4.  System sends a reminder only when consent, configuration and
    delivery rules allow it.
5.  Staff can view follow-up status.

## 5. Flowchart conventions

Use consistent visual notation in FigJam:

  Shape                      Meaning
  -------------------------- ------------------------------
  Rounded rectangle / oval   Start or end
  Rectangle                  Process or action
  Diamond                    Decision
  Document shape             Document or generated record
  Arrow                      Direction of flow

Recommended swimlanes: - Patient - Receptionist - System - Doctor -
Cashier - Pharmacist - Lab Technician

Use swimlanes to make handoffs and ownership visible. Label decision
branches (Yes/No or the relevant outcome). Include alternate paths,
error states, cancellation and recovery paths.

## 6. Figma file organization

Create one Figma Design file with these pages:

  -----------------------------------------------------------------------
  Page                                Purpose
  ----------------------------------- -----------------------------------
  00 --- Project Overview             Scope, objectives, assumptions,
                                      links

  01 --- Information Architecture     Product structure, navigation,
                                      module hierarchy

  02 --- User Flows                   Role-based workflows and swimlanes

  03 --- Wireframes                   Low-fidelity screen layouts

  04 --- Design System                Tokens, components, variants

  05 --- High-Fidelity UI             Final screen designs

  06 --- Prototype                    Connected interactive journeys

  07 --- Usability Testing            Tasks, feedback, findings,
                                      revisions
  -----------------------------------------------------------------------

Use FigJam for IA diagrams, user journeys and early collaboration. Use
Figma Design for wireframes, components, final screens and prototypes.

### Suggested frames on the IA page

-   Product Structure
-   Staff Portal Navigation
-   Role-Based Navigation
-   Module Hierarchy

### Suggested frames/sections on the User Flows page

-   Patient Registration
-   Appointment Booking
-   Walk-in Patient
-   Patient Check-in & Queue
-   Doctor Consultation
-   Billing & Payment
-   Pharmacy
-   Laboratory
-   Patient Follow-up

## 7. Design principles

1.  **Consistency:** Reuse components and interaction patterns.
2.  **Clarity:** Use familiar labels and clear page hierarchy.
3.  **Efficiency:** Optimize frequent tasks, especially registration,
    booking, check-in and billing.
4.  **Error prevention:** Validate forms, warn about duplicates and
    confirm destructive actions.
5.  **Accessibility:** Do not rely on color alone; maintain readable
    contrast, labels and keyboard focus.
6.  **Localization:** Plan for English, Gujarati and Hindi text
    expansion and suitable fonts.
7.  **Responsive behavior:** Prioritize desktop for staff workflows,
    while supporting practical tablet/mobile use.
8.  **Privacy:** Show only the information needed for each role and
    task.
9.  **Traceability:** Important clinical and financial changes should
    have appropriate audit history.
10. **Real-world validation:** Confirm workflows with actual clinic
    staff before treating them as final requirements.

## 8. Suggested visual direction (for later phases)

Use a modern, light healthcare SaaS visual language. Treat these as
starting tokens, not final decisions:

  Token             Suggested value   Usage
  ----------------- ----------------- -------------------------------
  Primary blue      `#2563EB`         Primary actions, links
  Healthcare teal   `#0F766E`         Secondary emphasis
  Soft mint         `#F0FDFA`         Subtle highlighted surfaces
  White             `#FFFFFF`         Main surfaces
  Deep navy         `#0F172A`         Primary text
  Soft gray         `#E2E8F0`         Borders and dividers
  Success           `#16A34A`         Successful states
  Warning           `#D97706`         Pending / attention
  Error             `#DC2626`         Errors and destructive states
  Neutral           `#64748B`         Secondary text

Typography starting point: - English: Inter - Gujarati: Noto Sans
Gujarati - Hindi: Noto Sans Devanagari

Validate font rendering, contrast and line wrapping in Figma before
finalizing the system.

## 9. Recommended next steps

### Step 1 --- Validate the business workflow

Confirm with clinic stakeholders: - Does the clinic accept appointments,
walk-ins or both? - Is consultation billing done before or after the
doctor visit? - Are pharmacy and laboratory services available
in-house? - Can a patient visit multiple doctors in one visit? - Who can
edit or finalize clinical records? - What are the real queue and
appointment status values? - Which notifications are sent, and through
which channels?

### Step 2 --- Complete IA

-   Confirm modules and submodules.
-   Confirm optional modules.
-   Confirm role-based navigation.
-   Confirm terminology used by clinic staff.

### Step 3 --- Complete User Flows

-   Draw each major flow separately.
-   Add swimlanes.
-   Include alternate and error paths.
-   Review with representative users.

### Step 4 --- Begin wireframes

Start with: 1. Admin Dashboard 2. Patient List 3. Add Patient 4. Patient
Profile 5. Appointment Calendar 6. Appointment Booking 7. Queue
Management 8. Billing

Do not finalize high-fidelity visuals until the critical flows have been
reviewed.

## 10. Completion checklist

### Information Architecture

-   [ ] Product areas defined
-   [ ] Staff modules listed
-   [ ] Module hierarchy drafted
-   [ ] Optional modules identified
-   [ ] Role-based navigation drafted
-   [ ] Permissions and sensitive-data boundaries reviewed

### User Flows

-   [ ] Patient registration
-   [ ] Appointment booking
-   [ ] Walk-in patient
-   [ ] Check-in and queue
-   [ ] Doctor consultation
-   [ ] Billing and payment
-   [ ] Pharmacy
-   [ ] Laboratory
-   [ ] Follow-up
-   [ ] Alternate, error and cancellation paths
-   [ ] Stakeholder review completed

### Figma setup

-   [ ] Project pages created
-   [ ] IA diagrams added
-   [ ] User flow diagrams added
-   [ ] Naming conventions applied
-   [ ] Review comments and open questions documented

------------------------------------------------------------------------

## Important note

This guide is a professional starting point for design work, not a
validated specification of every clinic's workflow. Actual workflows,
clinical terminology, permissions, billing rules and regulatory
requirements must be confirmed with the clinic and appropriate
professionals before implementation.
