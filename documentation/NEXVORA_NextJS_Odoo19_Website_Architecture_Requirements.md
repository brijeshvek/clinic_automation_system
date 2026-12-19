# NEXVORA Public Website

## Complete Website Architecture & Requirements

**Frontend:** Next.js + React + TypeScript\
**Backend:** Odoo 19.0\
**Integration:** Versioned REST API (`/api/v1`) using custom Odoo
controllers\
**Database:** PostgreSQL managed by Odoo ORM\
**Product:** NEXVORA --- General Clinic Automation System\
**Document status:** Architecture and requirements baseline\
**Version:** 1.0\
**Date:** 23 November 2026

------------------------------------------------------------------------

## 1. Executive Summary

NEXVORA will provide a public-facing clinic website built with Next.js
and connected to the Odoo 19 backend through a secured, custom REST API.
The website is the clinic's digital front door: visitors can learn about
the clinic, explore services and doctors, request appointments, find
contact information, and access the patient portal.

The public website, patient portal, and clinic ERP are separate user
experiences over a shared backend:

1.  **Public website:** public information, service discovery, doctor
    profiles, contact and appointment requests.
2.  **Patient portal:** authenticated patient access to their own
    appointments, released reports, prescriptions, bills, documents, and
    profile.
3.  **Clinic ERP:** staff-only workflows for reception, doctors,
    pharmacy, laboratory, billing, administration, and reporting.

Next.js owns presentation, routing, responsive layouts, SEO, and
browser-side interactions. Odoo remains the system of record for
operational and business data. The browser must never connect directly
to PostgreSQL or use privileged Odoo credentials.

This document defines the recommended architecture, functional
requirements, API contract boundaries, security controls, content model,
deployment approach, testing strategy, and release criteria. It is a
build specification, not a claim that the APIs or application have
already been implemented.

## 2. Goals and Non-Goals

### 2.1 Goals

-   Deliver a fast, accessible, responsive public website for desktop,
    tablet, and mobile.
-   Present accurate clinic, service, doctor, location, and contact
    information.
-   Allow visitors to submit appointment requests without creating
    duplicate bookings.
-   Provide a secure patient portal integrated with Odoo records.
-   Keep Odoo as the authoritative source for patients, doctors,
    appointments, clinical records, invoices, payments, and documents.
-   Support Gujarati, Hindi, and English content, with English as the
    initial default unless the clinic decides otherwise.
-   Support SEO, analytics with privacy controls, operational
    monitoring, and maintainable content updates.
-   Keep the website branch-ready while initially launching for one
    clinic/company.

### 2.2 Non-Goals for the initial release

-   Replacing Odoo ERP screens with the public website.
-   Exposing the Odoo backend or database directly to public browsers.
-   Building a complete telemedicine/video consultation platform.
-   Giving patients access to unreleased clinical notes, internal staff
    comments, or draft laboratory results.
-   Implementing insurance/TPA workflows, ABDM integrations, home sample
    collection, or IVR unless separately approved.
-   Treating an appointment request as a confirmed appointment without
    an explicit confirmation workflow.

## 3. Product Boundaries and User Journeys

### 3.1 Public website

Public pages are accessible without login:

-   Home
-   About the Clinic
-   Services
-   Service detail
-   Doctors
-   Doctor profile
-   Appointment booking/request
-   Contact and location
-   Frequently Asked Questions
-   Privacy Policy
-   Terms of Use
-   Patient Portal sign-in
-   Accessibility and error pages

### 3.2 Patient portal

Authenticated patients may access only records explicitly associated
with their verified patient identity:

-   Overview/dashboard
-   Personal profile and contact details
-   Upcoming and past appointments
-   Appointment request/cancellation request, subject to clinic policy
-   Prescriptions released to the patient
-   Laboratory reports marked as released
-   Bills, receipts, and payment status
-   Documents shared with the patient
-   Notification preferences
-   Sign out and account security

The portal must not expose internal encounter notes, draft reports,
internal messages, staff-only documents, or another patient's records.

### 3.3 Clinic ERP

Odoo remains the staff workspace and source of truth for:

-   Patient registration and identity resolution
-   Appointment approval, scheduling, rescheduling, and cancellation
-   Doctor availability and leave
-   Queue and visit workflows
-   Encounters, clinical notes, diagnoses, vitals, and allergies
-   Prescriptions and pharmacy operations
-   Laboratory orders, samples, results, and release
-   Invoices, payments, refunds, and accounting
-   Staff, roles, settings, audit trails, and reports

### 3.4 Core visitor-to-clinic journey

1.  Visitor opens the public website.
2.  Visitor views services, doctor profiles, and clinic information.
3.  Visitor submits an appointment request.
4.  Next.js validates the request and sends it to the website API layer.
5.  Odoo validates availability and business rules, creates a
    request/lead/appointment in the appropriate pending state, and
    returns a reference number.
6.  Reception reviews the request in Odoo and confirms, reschedules, or
    rejects it.
7.  Patient receives a confirmation through the clinic's configured
    communication channel.
8.  Patient can sign in to the portal to view eligible appointment
    details.

The UI must clearly distinguish **request submitted**, **pending
confirmation**, and **confirmed appointment**.

## 4. Recommended Technology Stack

  -----------------------------------------------------------------------
  Layer                   Recommended technology  Responsibility
  ----------------------- ----------------------- -----------------------
  Web framework           Next.js App Router      Routing, rendering,
                                                  server components,
                                                  metadata

  UI                      React + TypeScript      Reusable interface
                                                  components

  Styling                 Tailwind CSS or an      Responsive visual
                          agreed design system    system

  Forms                   React Hook Form + Zod   Client-side form state
                          (or equivalent)         and schema validation

  Server data access      Next.js server-side     Secure communication
                          API/service layer       with Odoo

  Backend                 Odoo 19.0 custom addons Business rules,
                                                  workflows, permissions

  API                     Custom versioned REST   Controlled web/portal
                          controllers             integration

  Database                PostgreSQL supported by Persistent storage
                          the pinned Odoo 19      through Odoo ORM
                          build                   

  File storage            Odoo-supported          Documents and media
                          attachment storage or   
                          approved object storage 

  Testing                 Vitest/Jest, React      Unit, integration,
                          Testing Library,        end-to-end tests
                          Playwright; Odoo tests  

  Deployment              Managed                 Runtime and release
                          Node.js/container       management
                          hosting + Odoo          
                          application hosting     

  Observability           Structured logs, error  Diagnostics and
                          tracking, uptime checks operational health
  -----------------------------------------------------------------------

### 4.1 Version pinning

Before implementation, record and lock:

-   Exact Odoo 19 edition, build, and patch level.
-   PostgreSQL version supported by that exact Odoo build.
-   Node.js LTS version supported by the selected Next.js release.
-   Exact Next.js, React, TypeScript, and package-manager versions.
-   Supported browser matrix.
-   Hosting region and data-residency requirements.

Do not assume that every Odoo edition or hosting plan provides the same
external API access. The selected Odoo deployment must support the
required custom addons and controller routes. Confirm this in the
technical proof of concept before committing to production.

## 5. High-Level Architecture

``` text
                         PUBLIC INTERNET
                                |
                         CDN / WAF / TLS
                                |
                         Next.js Website
                     (App Router, TypeScript)
                                |
                  Next.js Server-side API Layer
                  - Input validation
                  - Session handling
                  - CSRF protections
                  - Rate limiting hooks
                  - Response normalization
                                |
                    HTTPS + JSON REST API
                         /api/v1/*
                                |
                   Odoo 19 Custom Controllers
                   - Authentication
                   - Authorization / ACL
                   - Business validation
                   - Idempotency
                   - Audit events
                                |
                         Odoo ORM / Models
                                |
                            PostgreSQL
                                |
                  Odoo modules and workflows
          Patients | Appointments | Doctors | Billing
          Prescriptions | Lab | Documents | Notifications
```

### 5.1 Architectural principles

-   **Odoo is the system of record.** Do not duplicate clinic business
    data in a separate Next.js database.
-   **Server-to-server integration.** The browser calls the Next.js
    application; Next.js server code calls Odoo. Do not expose
    privileged Odoo API credentials to client-side JavaScript.
-   **Business rules live in Odoo.** Availability, patient identity,
    appointment state transitions, invoice status, and report release
    permissions must be enforced by Odoo.
-   **API contract first.** Define request/response schemas and error
    semantics before implementing pages.
-   **Least privilege.** Public endpoints must use a narrowly scoped
    public integration identity and must not inherit staff-level access.
-   **Fail safely.** If Odoo is unavailable, show a useful temporary
    error and do not claim a request was successfully booked.
-   **Explicit publication.** Only content marked
    published/website-visible in Odoo may be returned publicly.
-   **Branch context.** Every branch-sensitive request must be validated
    against an allowed clinic/branch context.

## 6. Application Structure

Recommended repository layout:

``` text
nexvora/
├── apps/
│   └── website/
│       ├── app/
│       │   ├── [locale]/
│       │   │   ├── (public)/
│       │   │   │   ├── page.tsx
│       │   │   │   ├── about/
│       │   │   │   ├── services/
│       │   │   │   ├── doctors/
│       │   │   │   ├── appointments/
│       │   │   │   ├── contact/
│       │   │   │   └── faq/
│       │   │   ├── (auth)/
│       │   │   │   └── portal/
│       │   │   └── (portal)/
│       │   │       └── portal/
│       │   ├── api/
│       │   │   └── auth/
│       │   ├── layout.tsx
│       │   ├── error.tsx
│       │   ├── not-found.tsx
│       │   └── globals.css
│       ├── components/
│       │   ├── layout/
│       │   ├── navigation/
│       │   ├── home/
│       │   ├── services/
│       │   ├── doctors/
│       │   ├── appointments/
│       │   ├── portal/
│       │   ├── forms/
│       │   └── ui/
│       ├── lib/
│       │   ├── odoo/
│       │   │   ├── client.ts
│       │   │   ├── endpoints.ts
│       │   │   ├── schemas.ts
│       │   │   └── errors.ts
│       │   ├── auth/
│       │   ├── validation/
│       │   ├── i18n/
│       │   └── security/
│       ├── types/
│       ├── public/
│       ├── tests/
│       ├── middleware.ts
│       └── package.json
├── odoo-addons/
│   ├── nexvora_base/
│   ├── nexvora_website_api/
│   ├── nexvora_patient_portal/
│   ├── nexvora_appointment/
│   └── ...
├── docs/
│   ├── website-architecture.md
│   ├── api-contract.md
│   └── deployment-runbook.md
└── README.md
```

This is a suggested structure. Adjust it to the actual repository and
Odoo addon organization; do not create empty modules solely to match the
tree.

## 7. Website Sitemap and Page Requirements

### 7.1 Global layout

Every public page should share:

-   Header with clinic logo, primary navigation, language selector, and
    prominent appointment action.
-   Responsive mobile navigation.
-   Breadcrumbs on nested pages.
-   Footer with address, phone, email, opening hours, quick links,
    emergency disclaimer, and legal links.
-   Consistent typography, spacing, colors, focus states, and button
    hierarchy.
-   Cookie/analytics controls only if tracking technologies requiring
    consent are enabled.
-   Clear loading, empty, validation, success, and failure states.

### 7.2 Home page

**Purpose:** Explain the clinic's value and direct visitors to the right
action.

Required sections:

-   Hero: clinic name, concise positioning statement, primary
    appointment CTA.
-   Clinic highlights: only verified facts.
-   Services preview.
-   Doctor/team preview.
-   Opening hours and location.
-   Appointment process.
-   Patient portal CTA.
-   Contact details and map/embed link.
-   Footer.

Acceptance criteria: - Primary CTA is visible without excessive
scrolling on common mobile layouts. - No unsupported claims such as
guaranteed outcomes or unverified credentials. - All content is editable
through the approved content workflow.

### 7.3 About page

-   Clinic overview and mission.
-   Verified facilities and care approach.
-   Clinic photographs with appropriate permissions.
-   Address and operating hours.
-   Avoid publishing personal or sensitive staff information without
    authorization.

### 7.4 Services listing and detail pages

Service listing: - Search/filter only if the service catalog becomes
large. - Service title, short description, and relevant image/icon. -
Clear route to request an appointment.

Service detail: - Description, scope, preparation guidance if approved,
and relevant doctor links. - Medical content must be reviewed and
approved by the clinic's authorized clinical reviewer. - No diagnosis or
treatment promise; provide an emergency-care disclaimer where
appropriate.

### 7.5 Doctors listing and profile pages

Listing: - Published doctors only. - Name, approved photograph,
specialty, and profile link.

Profile: - Approved biography. - Qualifications and registration details
only after verification and approval. - Specialties, languages, clinic
location, and appointment CTA. - Do not expose private phone numbers,
personal email addresses, home addresses, or internal HR data.

### 7.6 Appointment request page

Fields (final fields must be approved by clinic policy):

-   Patient name.
-   Mobile number.
-   Email (optional if not required for the workflow).
-   Preferred service/department.
-   Preferred doctor (optional).
-   Preferred date.
-   Preferred time slot or time preference.
-   Short reason for visit (optional; discourage sensitive details in
    free text).
-   Consent acknowledgement and privacy notice link.

Functional requirements: - Validate required fields on client and
server. - Normalize phone numbers and validate country code. - Validate
date/time against clinic timezone and configured booking window. -
Re-check slot availability in Odoo at submission time. - Use an
idempotency key to prevent accidental duplicate submissions. - Return a
request reference and accurate pending/confirmed state. - Do not expose
whether a phone number or email already belongs to a patient. - Provide
an accessible confirmation page and next-step instructions. - Do not
promise an appointment until Odoo confirms it.

### 7.7 Contact page

-   Official clinic address.
-   Main contact number and email.
-   Opening hours and holiday notice.
-   Directions/map link.
-   Contact form with spam controls.
-   Emergency guidance appropriate to the clinic's approved policy.

### 7.8 FAQ page

-   Approved questions and answers.
-   Categorization only if needed.
-   Content review date and owner in the CMS/content workflow.
-   Do not use FAQ content as a substitute for individualized medical
    advice.

### 7.9 Patient portal sign-in

-   Minimal sign-in form.
-   Password reset or OTP flow only after the clinic selects and
    implements a verified identity strategy.
-   Generic authentication errors that do not reveal account existence.
-   Rate limiting and abuse detection.
-   Secure session cookie; no authentication token in localStorage.

## 8. Patient Portal Requirements

### 8.1 Identity and account linking

A portal account must be linked to a patient record through a verified
process. Do not link accounts solely because a user enters a matching
name or date of birth. Select a clinic-approved verification method,
such as a verified mobile OTP plus staff-assisted identity
reconciliation, and document recovery procedures.

### 8.2 Dashboard

Show only data the patient is authorized to see:

-   Upcoming confirmed appointments.
-   Recent released reports.
-   Outstanding bills or payment status where supported.
-   Recent prescriptions shared with the patient.
-   Important clinic notices.

### 8.3 Appointments

-   List upcoming and past appointments.
-   Display status, date/time, doctor, and clinic branch.
-   Allow cancellation requests only within configured policy.
-   Do not allow a patient to directly edit a confirmed appointment
    without server-side validation and workflow approval.

### 8.4 Prescriptions and laboratory reports

-   Show only finalized/released records.
-   Display issue/release date and issuing clinician/lab context.
-   Provide secure document access with authorization checks on every
    request.
-   Use short-lived signed URLs or authenticated streaming; never make
    private files public.
-   Provide a clear contact path if a report appears incorrect.

### 8.5 Billing and payments

-   Display invoice number, date, amount, due/paid status, and receipt
    where authorized.
-   Payment initiation must use an approved payment gateway integration.
-   Never store card numbers, CVV, UPI PIN, or payment credentials in
    NEXVORA.
-   Verify payment status server-to-server using the payment provider's
    signed callback/webhook and reconciliation process. A browser
    redirect alone is not proof of payment.

### 8.6 Profile and preferences

-   Show only necessary personal details.
-   Allow updates only to fields permitted by clinic policy.
-   Sensitive identity changes may require staff verification.
-   Record consent and notification preference changes with timestamps
    and audit context.

## 9. Odoo Backend and Addon Responsibilities

Recommended website-related addons (names are illustrative and must be
reconciled with the existing addon inventory):

  -----------------------------------------------------------------------
  Addon                               Responsibility
  ----------------------------------- -----------------------------------
  `nexvora_base`                      Shared configuration, branch
                                      context, common mixins

  `nexvora_website_api`               Public API controllers, DTO
                                      validation, response envelope,
                                      rate-limit integration

  `nexvora_website_content`           Published clinic, service, doctor,
                                      FAQ, and location content

  `nexvora_appointment`               Appointment requests, slot checks,
                                      state transitions

  `nexvora_patient_portal`            Patient identity linking and portal
                                      access rules

  `nexvora_documents`                 Private document authorization and
                                      download lifecycle

  `nexvora_notification`              Approved email/SMS/WhatsApp
                                      provider integration and templates

  `nexvora_audit`                     Security-sensitive access and
                                      change audit events
  -----------------------------------------------------------------------

### 9.1 Reuse standard Odoo models where appropriate

Use standard Odoo models for users, contacts, employees, calendar,
products, stock, accounting, attachments, and messaging when their
semantics fit. Custom clinic addons should extend these models rather
than create duplicate sources of truth.

### 9.2 Controller requirements

Every custom controller must:

-   Declare the intended route, HTTP method, authentication mode, and
    CSRF behavior explicitly.
-   Validate content type, payload size, schema, and allowed fields.
-   Enforce authorization and record-level ownership checks.
-   Apply branch/company context from trusted server-side configuration,
    not arbitrary client input.
-   Return stable, documented status codes and error codes.
-   Avoid returning ORM records or unrestricted `read()` output
    directly.
-   Avoid exposing internal model names, stack traces, SQL, server
    paths, or secrets.
-   Log security-relevant events without logging passwords, OTPs,
    tokens, or unnecessary clinical data.

Public routes should use public authentication only for genuinely public
information or appointment requests. Portal routes must authenticate the
patient and enforce ownership. Staff-only operations must remain in the
ERP or a separately authorized staff API.

## 10. REST API Contract

### 10.1 Base URL and versioning

Production base URL example:

``` text
https://api.example-clinic-domain.in/api/v1
```

The actual domain must be selected by the clinic. Do not hardcode
production hostnames in source code.

All endpoints use HTTPS and JSON unless a documented file-download
endpoint requires streaming.

### 10.2 Standard response envelope

Success example:

``` json
{
  "success": true,
  "data": {
    "id": "public-reference",
    "status": "pending_confirmation"
  },
  "meta": {
    "request_id": "server-generated-id"
  }
}
```

Error example:

``` json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please review the highlighted fields.",
    "fields": {
      "phone": "Enter a valid mobile number."
    }
  },
  "meta": {
    "request_id": "server-generated-id"
  }
}
```

Never return internal exception text to the client.

### 10.3 Public API endpoints

  --------------------------------------------------------------------------------------------------------------------
  Method            Endpoint                                            Purpose                      Access
  ----------------- --------------------------------------------------- ---------------------------- -----------------
  GET               `/public/site-config`                               Public clinic settings,      Public
                                                                        supported locales, contact   
                                                                        summary                      

  GET               `/public/branches`                                  Published clinic branches    Public

  GET               `/public/services`                                  Published service list       Public

  GET               `/public/services/{slug}`                           Published service detail     Public

  GET               `/public/doctors`                                   Published doctor directory   Public

  GET               `/public/doctors/{slug}`                            Published doctor profile     Public

  GET               `/public/faqs`                                      Published FAQs               Public

  GET               `/public/availability`                              Safe availability            Public, throttled
                                                                        information for a selected   
                                                                        branch/service/doctor/date   

  POST              `/public/appointment-requests`                      Submit appointment request   Public,
                                                                                                     throttled,
                                                                                                     idempotent

  POST              `/public/contact-requests`                          Submit contact enquiry       Public, throttled

  GET               `/public/appointment-requests/{reference}/status`   Limited request status       Restricted token
                                                                        lookup                       or verified flow
  --------------------------------------------------------------------------------------------------------------------

The status endpoint must not permit enumeration. Prefer a high-entropy
opaque reference plus an additional verification step, or require portal
authentication.

### 10.4 Authentication endpoints

Exact strategy is a decision gate. Preferred approach is a secure
server-managed session or short-lived access token with refresh
rotation, implemented and validated in Odoo/Next.js integration.

Potential endpoints:

  -------------------------------------------------------------------------
  Method                  Endpoint                  Purpose
  ----------------------- ------------------------- -----------------------
  POST                    `/auth/login`             Start portal
                                                    authentication

  POST                    `/auth/verify`            Verify OTP or second
                                                    factor if selected

  POST                    `/auth/refresh`           Rotate/refresh session
                                                    credentials

  POST                    `/auth/logout`            Revoke session

  POST                    `/auth/password/forgot`   Start recovery if
                                                    password auth is
                                                    selected

  POST                    `/auth/password/reset`    Complete verified
                                                    recovery
  -------------------------------------------------------------------------

Do not implement every alternative authentication method. Select one
approved flow and remove unused endpoints from the final OpenAPI
contract.

### 10.5 Patient portal endpoints

  ---------------------------------------------------------------------------------------------------
  Method                  Endpoint                                            Purpose
  ----------------------- --------------------------------------------------- -----------------------
  GET                     `/portal/me`                                        Current patient's
                                                                              permitted profile

  PATCH                   `/portal/me`                                        Update allowed profile
                                                                              fields

  GET                     `/portal/dashboard`                                 Patient dashboard
                                                                              summary

  GET                     `/portal/appointments`                              Patient's appointments

  GET                     `/portal/appointments/{id}`                         One owned appointment

  POST                    `/portal/appointments/{id}/cancellation-requests`   Request cancellation

  GET                     `/portal/prescriptions`                             Released prescriptions

  GET                     `/portal/lab-reports`                               Released laboratory
                                                                              reports

  GET                     `/portal/invoices`                                  Patient-visible
                                                                              invoices

  GET                     `/portal/documents`                                 Documents shared with
                                                                              patient

  POST                    `/portal/documents/{id}/download`                   Authorized short-lived
                                                                              download

  GET                     `/portal/notification-preferences`                  Current preferences

  PATCH                   `/portal/notification-preferences`                  Update preferences
  ---------------------------------------------------------------------------------------------------

All `/portal/*` routes require an authenticated patient session and
record-level ownership enforcement.

### 10.6 API behavior

-   Pagination: cursor-based or page-based pagination, consistently
    applied.
-   Filtering: allowlisted filters only; reject arbitrary ORM domain
    input from clients.
-   Sorting: allowlisted sort fields only.
-   Dates: ISO 8601 timestamps with explicit timezone handling.
-   Clinic timezone: `Asia/Kolkata` unless configured otherwise.
-   Currency: INR by default; amounts returned as numeric values plus
    ISO currency code.
-   Idempotency: required for appointment/contact submission and payment
    initiation where applicable.
-   Concurrency: state transitions must be validated against the current
    Odoo record state.
-   API errors: stable error codes and appropriate HTTP status codes.
-   Rate limits: stricter limits for authentication, availability,
    contact, and appointment endpoints.
-   Correlation: return a request ID for support and diagnostics.

### 10.7 API contract ownership

Maintain an OpenAPI 3.1 specification alongside the Odoo controller
implementation. Generate or validate client types from the specification
where practical. Contract tests must detect breaking changes before
deployment.

## 11. Next.js Integration Design

### 11.1 Server-side Odoo client

Create one typed Odoo API client in the Next.js server-only codebase. It
should provide:

-   Environment-based base URL.
-   Request timeout and bounded retry policy.
-   JSON serialization and response validation.
-   Correlation/request ID propagation.
-   Safe error normalization.
-   Authentication/session forwarding only where required.
-   No secret values in logs or error messages.

Mark modules containing Odoo secrets as server-only. Never import them
into client components.

### 11.2 Rendering strategy

Use rendering methods based on data sensitivity and freshness:

  -----------------------------------------------------------------------
  Page/data                           Recommended strategy
  ----------------------------------- -----------------------------------
  Home, about, FAQ, service           Static or revalidated server
  descriptions                        rendering

  Doctor directory and public         Server rendering with short
  profiles                            revalidation

  Availability                        Dynamic server request; do not rely
                                      on stale cached slots

  Appointment submission              Server action/route handler to
                                      backend service; no public caching

  Patient portal                      Dynamic, authenticated,
                                      private/no-store responses

  Private files                       Authenticated server-mediated
                                      download or secure short-lived URL
  -----------------------------------------------------------------------

Do not cache patient-specific data in a shared CDN cache. Set
appropriate private/no-store cache headers for authenticated pages and
sensitive API responses.

### 11.3 Environment variables

Example names (values must be supplied through the deployment secret
manager):

``` text
NEXT_PUBLIC_SITE_URL=
ODOO_API_BASE_URL=
ODOO_API_CLIENT_ID=
ODOO_API_CLIENT_SECRET=
SESSION_SECRET=
OTP_PROVIDER_API_KEY=
EMAIL_PROVIDER_API_KEY=
SMS_PROVIDER_API_KEY=
PAYMENT_PROVIDER_KEY=
PAYMENT_PROVIDER_WEBHOOK_SECRET=
```

Only variables prefixed with `NEXT_PUBLIC_` may be exposed to the
browser. Never place secrets in `NEXT_PUBLIC_*`. Do not commit `.env`
files or production credentials.

## 12. Data Ownership and Content Model

  --------------------------------------------------------------------------
  Data                    System of record         Public visibility
  ----------------------- ------------------------ -------------------------
  Clinic profile and      Odoo website/content     Published fields only
  contact details         configuration            

  Branches and opening    Odoo                     Published fields only
  hours                                            

  Services                Odoo service/content     Published records only
                          model                    

  Doctors and biographies Odoo                     Approved published fields
                          doctor/employee-linked   only
                          profile                  

  Appointment requests    Odoo appointment         Limited status only
                          workflow                 

  Patient identity        Odoo patient/contact     Never public
                          records                  

  Prescriptions           Odoo                     Released patient-owned
                          clinical/prescription    records only
                          models                   

  Lab reports             Odoo laboratory          Released patient-owned
                          models/attachments       records only

  Invoices and payments   Odoo accounting          Patient-owned permitted
                                                   summary only

  Website session         Next.js secure session   Private
                          layer and/or Odoo        
                          session                  

  Analytics events        Approved analytics       Minimized/pseudonymized
                          provider                 where possible
  --------------------------------------------------------------------------

Avoid creating a second patient, doctor, appointment, invoice, or
prescription database in Next.js. If a cache or search index is
introduced later, it must be treated as a derived, non-authoritative
store with a documented invalidation strategy.

## 13. Security, Privacy, and Compliance Requirements

This system handles personal and potentially sensitive health
information. Security and privacy must be designed into every layer and
reviewed before production.

### 13.1 Transport and secrets

-   Enforce HTTPS/TLS for all external traffic.
-   Use secure secret storage and rotation.
-   Keep Odoo credentials and signing secrets server-side.
-   Apply least-privilege service accounts.
-   Separate development, staging, and production credentials.

### 13.2 Authentication and session security

-   Use `HttpOnly`, `Secure`, and appropriate `SameSite` cookie
    attributes.
-   Protect state-changing requests against CSRF.
-   Rotate sessions after authentication and privilege changes.
-   Revoke sessions on logout, account recovery, and suspected
    compromise.
-   Rate-limit login, OTP, and recovery endpoints.
-   Avoid account enumeration in authentication responses.
-   Require stronger verification for sensitive account recovery and
    identity changes.

### 13.3 Authorization

-   Enforce authorization in Odoo, not only in Next.js UI.
-   Verify patient-to-record ownership on every portal request.
-   Use field allowlists and response DTOs.
-   Do not accept client-supplied Odoo model names, domains, record
    rules, company IDs, or unrestricted field lists.
-   Ensure public users cannot read clinical, accounting, HR, or
    internal operational records.
-   Test horizontal privilege escalation and insecure direct object
    reference scenarios.

### 13.4 Application security

-   Validate all inputs on the server.
-   Escape/encode untrusted content to mitigate XSS.
-   Use a restrictive Content Security Policy where compatible.
-   Apply request body size limits.
-   Protect contact and booking forms against spam and automated abuse.
-   Restrict CORS to explicitly approved origins; do not use wildcard
    origins with credentials.
-   Use security headers and dependency scanning.
-   Do not expose stack traces, internal hostnames, database details, or
    secrets.

### 13.5 Privacy and governance

-   Collect only information needed for the stated purpose.
-   Publish a clear privacy notice and terms.
-   Obtain and record appropriate consent for communications and
    optional analytics.
-   Define retention and deletion rules with clinic/legal stakeholders.
-   Maintain access and change audit trails for sensitive operations.
-   Restrict staff access by role and branch.
-   Establish incident response, breach escalation, backup, and recovery
    procedures.
-   Obtain qualified legal/compliance review for applicable Indian data
    protection, health-record, medical, and payment requirements before
    launch. This document is not legal advice or a compliance
    certification.

### 13.6 Clinical information publication

-   A qualified clinic-authorized reviewer must approve medical content.
-   Show report/prescription information only after the relevant Odoo
    workflow marks it released.
-   Keep publication/release events auditable.
-   Do not display draft clinical information or internal staff comments
    in the portal.
-   Include a clear route for patients to contact the clinic about
    record discrepancies.

## 14. Localization and Accessibility

### 14.1 Localization

-   Initial locales: English (`en`), Gujarati (`gu`), Hindi (`hi`).
-   Use locale-aware routes, for example `/en/services`, `/gu/services`,
    `/hi/services`.
-   Keep UI labels, validation messages, metadata, and content
    translatable.
-   Store timestamps consistently and display them in the clinic's
    configured timezone.
-   Format currency using locale-aware formatting with INR.
-   Provide a fallback locale when a translation is missing.
-   Do not machine-publish medical translations without human review.

### 14.2 Accessibility

Target WCAG 2.2 AA as the design and test baseline, subject to a formal
accessibility review.

-   Semantic HTML and logical heading hierarchy.
-   Keyboard-accessible navigation and forms.
-   Visible focus indicators.
-   Labels and accessible error messages for every form field.
-   Sufficient color contrast.
-   Alternative text for meaningful images.
-   Reduced-motion support.
-   Accessible dialogs, menus, and status announcements.
-   Do not communicate status using color alone.

## 15. SEO, Performance, and Analytics

### 15.1 SEO

-   Unique title and meta description for public pages.
-   Canonical URLs and clean slugs.
-   XML sitemap and robots configuration.
-   Open Graph and social sharing metadata.
-   Structured data only for verified clinic/business information and
    eligible content.
-   Local SEO with consistent name, address, and phone details.
-   No indexing of portal pages, authentication pages, private reports,
    or sensitive query results.
-   Avoid putting patient names, phone numbers, appointment IDs, or
    health details in URLs.

### 15.2 Performance

Proposed launch targets (measure on representative mobile devices and
real network conditions):

-   Core Web Vitals: aim for LCP ≤ 2.5 seconds, INP ≤ 200 ms, CLS ≤ 0.1
    at the 75th percentile when sufficient field data exists.
-   Optimize images and use responsive formats.
-   Lazy-load below-the-fold media.
-   Keep client-side JavaScript limited; prefer server components for
    content pages.
-   Use caching only for public, non-sensitive content.
-   Avoid caching live availability and authenticated portal data.
-   Set timeouts and bounded retries for Odoo API calls.

### 15.3 Analytics

-   Choose an analytics provider only after privacy review.
-   Track high-level events such as page view, service view, appointment
    form start, appointment request submitted, and contact request
    submitted.
-   Do not send patient names, phone numbers, email addresses, clinical
    reasons, report details, or other health information to analytics.
-   Respect applicable consent choices and retention policies.

## 16. Error Handling and Resilience

Required user-facing states:

-   Loading/skeleton.
-   Empty state.
-   Validation error.
-   Submission success.
-   Temporary backend unavailable.
-   Session expired.
-   Permission denied.
-   Not found.
-   Unexpected error with support reference.

Integration behavior:

-   Use explicit connection and response timeouts.
-   Retry only safe/idempotent requests or requests carrying a valid
    idempotency key.
-   Do not blindly retry appointment creation or payment initiation.
-   Use circuit-breaking/backoff at the integration layer if needed.
-   Record request IDs for troubleshooting.
-   Never report success until Odoo has confirmed persistence.
-   If the result is uncertain due to a network timeout, provide a safe
    way to check request status instead of creating another request
    automatically.

## 17. Notifications and External Integrations

Potential providers, subject to clinic selection:

-   Transactional email.
-   SMS/OTP.
-   WhatsApp Business messaging.
-   Payment gateway.
-   Maps/directions.
-   Analytics and error monitoring.

Requirements:

-   Send notifications from an Odoo-controlled workflow or a clearly
    owned integration service.
-   Use approved templates and opt-in/consent rules.
-   Do not include unnecessary clinical details in SMS, email, or
    messaging notifications.
-   Verify provider webhooks cryptographically.
-   Make webhook processing idempotent.
-   Keep delivery status and provider references for operational
    troubleshooting.
-   Do not treat a message delivery receipt as proof that a patient read
    or understood clinical information.

## 18. Deployment and Environments

### 18.1 Environments

Maintain separate environments:

-   Local development.
-   Shared development/integration.
-   Staging/UAT.
-   Production.

Each environment must have separate databases, credentials, API secrets,
storage, and external-provider test/live settings.

### 18.2 Production topology

Recommended logical deployment:

-   DNS and TLS.
-   CDN/WAF for public static assets and edge protections.
-   Next.js application runtime.
-   Odoo application runtime with custom addons.
-   PostgreSQL managed and backed up according to the Odoo deployment
    design.
-   Private attachment/object storage if approved.
-   Centralized logs, metrics, error tracking, and alerting.

Do not expose PostgreSQL to the public internet. Restrict Odoo
administrative interfaces and database access to trusted networks and
authorized operators.

### 18.3 Release process

1.  Merge reviewed changes into the release branch.
2.  Run formatting, linting, type checks, unit tests, and security
    scans.
3.  Run Next.js build and Odoo addon tests.
4.  Deploy to staging.
5.  Run API contract tests and end-to-end smoke tests.
6.  Complete clinic UAT and content approval.
7.  Take/verify a production backup and confirm rollback procedure.
8.  Deploy using a controlled release plan.
9.  Run post-deployment smoke tests and monitor errors.
10. Record release version, migration status, and approver.

### 18.4 Backup and disaster recovery

-   Back up PostgreSQL and Odoo filestore/attachments consistently.
-   Encrypt backups at rest and in transit.
-   Keep protected off-site backups.
-   Define and approve RPO and RTO.
-   Test restoration periodically; a successful backup job alone is not
    proof of recoverability.
-   Document recovery ownership and escalation contacts.

## 19. Testing Strategy

### 19.1 Frontend tests

-   Component tests for navigation, forms, cards, tables, and portal
    states.
-   Validation tests for all public forms.
-   Accessibility checks for critical flows.
-   Responsive tests at mobile, tablet, and desktop breakpoints.
-   Browser tests for supported browsers.

### 19.2 API and Odoo tests

-   Schema and validation tests.
-   Authentication and authorization tests.
-   Patient record ownership tests.
-   Branch/company boundary tests.
-   Appointment availability race-condition tests.
-   Idempotency and duplicate-submission tests.
-   Released-versus-draft document access tests.
-   Rate-limit and abuse tests.
-   Error and timeout behavior tests.
-   Audit event tests.

### 19.3 End-to-end scenarios

1.  Visitor can browse public pages and switch languages.
2.  Visitor submits a valid appointment request and receives a
    reference.
3.  Duplicate submission does not create duplicate requests.
4.  Invalid or unavailable slot is rejected with a useful message.
5.  Staff confirms a request in Odoo and the correct status is shown.
6.  Unauthenticated visitor cannot access portal data.
7.  Patient A cannot access Patient B's appointments, bills, or
    documents.
8.  Patient can access only released reports and prescriptions.
9.  Expired sessions are rejected and safely redirected.
10. Odoo outage does not produce false success.
11. Mobile navigation and forms work with keyboard and assistive
    technology.
12. Payment state is updated only after verified provider confirmation,
    if payments are enabled.

## 20. Functional Requirements Catalogue

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  WEB-001                 Responsive global       Must
                          layout across mobile,   
                          tablet, desktop         

  WEB-002                 Public home, about,     Must
                          contact, FAQ, services  
                          pages                   

  WEB-003                 Published doctor        Must
                          directory and profile   
                          pages                   

  WEB-004                 Public appointment      Must
                          request workflow        

  WEB-005                 Appointment             Must
                          availability checked by 
                          Odoo                    

  WEB-006                 Appointment request     Must
                          reference and clear     
                          pending status          

  WEB-007                 Patient portal          Must for portal launch
                          authentication and      
                          verified account        
                          linking                 

  WEB-008                 Patient-owned           Must for portal launch
                          appointment list and    
                          details                 

  WEB-009                 Released prescription   Must for portal launch
                          and lab report access   

  WEB-010                 Patient-visible         Should
                          invoice/receipt         
                          information             

  WEB-011                 Multi-language UI:      Should
                          English, Gujarati,      
                          Hindi                   

  WEB-012                 CMS-managed published   Must
                          website content         

  WEB-013                 SEO metadata, sitemap,  Must
                          canonical URLs          

  WEB-014                 Contact form with spam  Should
                          protection              

  WEB-015                 Notification provider   Should
                          integration             

  WEB-016                 Payment gateway         Later phase unless
                          integration             approved

  WEB-017                 Multi-branch discovery  Should
                          and branch-aware        
                          booking                 

  WEB-018                 Analytics with privacy  Should
                          safeguards              
  -----------------------------------------------------------------------

## 21. Non-Functional Requirements

  -----------------------------------------------------------------------
  ID                      Area                    Requirement
  ----------------------- ----------------------- -----------------------
  NFR-001                 Security                No direct
                                                  browser-to-database
                                                  access

  NFR-002                 Security                No privileged Odoo
                                                  secrets in browser
                                                  bundles

  NFR-003                 Authorization           Server-side record
                                                  ownership checks on
                                                  every portal resource

  NFR-004                 Privacy                 Minimize collection and
                                                  disclosure of
                                                  personal/health data

  NFR-005                 Performance             Meet agreed Core Web
                                                  Vitals targets on
                                                  representative devices

  NFR-006                 Availability            Define production SLO
                                                  and maintenance windows
                                                  before launch

  NFR-007                 Resilience              Bounded
                                                  timeouts/retries and
                                                  safe failure states

  NFR-008                 Maintainability         Typed API client and
                                                  versioned API contract

  NFR-009                 Accessibility           WCAG 2.2 AA as target
                                                  baseline

  NFR-010                 Localization            English, Gujarati, and
                                                  Hindi support

  NFR-011                 Auditability            Log sensitive access
                                                  and business state
                                                  changes

  NFR-012                 Recoverability          Tested database and
                                                  attachment restore
                                                  process
  -----------------------------------------------------------------------

## 22. Delivery Phases

### Phase 0 --- Decisions and technical proof of concept

-   Confirm Odoo 19 edition/build and hosting constraints.
-   Confirm custom controller and addon deployment capability.
-   Confirm patient identity and authentication strategy.
-   Confirm appointment workflow and whether public requests create
    pending appointments or a separate request record.
-   Confirm content ownership and approval workflow.
-   Confirm hosting, domain, privacy, retention, and provider choices.
-   Prove one public read endpoint and one appointment request
    end-to-end.

### Phase 1 --- Public website foundation

-   Design system and responsive shell.
-   Home, about, services, doctors, contact, FAQ, legal pages.
-   CMS/content API integration.
-   SEO and localization foundation.
-   Monitoring and deployment pipeline.

### Phase 2 --- Appointment request

-   Availability endpoint.
-   Appointment request form.
-   Validation, idempotency, spam protection.
-   Odoo reception workflow and status notifications.
-   UAT for booking edge cases.

### Phase 3 --- Patient portal

-   Verified account linking.
-   Secure authentication/session lifecycle.
-   Patient dashboard and appointments.
-   Released prescriptions, reports, and documents.
-   Authorization and privacy penetration testing.

### Phase 4 --- Optional enhancements

-   Payment gateway.
-   Additional notification channels.
-   Multi-branch enhancements.
-   Advanced analytics and conversion reporting.
-   Additional integrations after security and business review.

## 23. Decisions Required Before Development

The following are genuine product decisions and must not be silently
assumed:

1.  **Public booking behavior:** Is a submitted request pending
    receptionist approval, or may the system instantly confirm a slot?
2.  **Portal authentication:** Verified mobile OTP, password, or a
    combination?
3.  **Patient identity linking:** Which verification and recovery
    process will the clinic approve?
4.  **Content management:** Will staff edit public content in Odoo, or
    will a separate editorial workflow be used?
5.  **Languages:** Launch with all three languages or start with English
    and add Gujarati/Hindi after content review?
6.  **Branches:** Is the first release limited to one clinic location,
    while keeping the model branch-ready?
7.  **Payments:** Are online payments in scope for the first release?
8.  **Notifications:** Which approved email/SMS/WhatsApp providers will
    be used?
9.  **Domain and hosting:** What domain, hosting region, and operational
    owner are selected?
10. **Privacy/legal review:** Who approves privacy notices, consent
    wording, retention, and medical content?

## 24. Definition of Done

The public website release is ready only when:

-   All Must requirements in the agreed release scope are implemented.
-   Public content is reviewed and approved by the clinic.
-   Odoo remains the source of truth for clinic business records.
-   All public and portal endpoints are documented in OpenAPI.
-   Authentication, authorization, patient ownership, and branch
    boundary tests pass.
-   No critical/high unresolved security findings remain without an
    explicitly approved mitigation.
-   No secrets are exposed in source control, logs, or browser bundles.
-   Appointment submissions are idempotent and accurately report pending
    versus confirmed status.
-   Private reports and documents cannot be accessed without
    authorization.
-   Responsive, accessibility, performance, and cross-browser checks
    pass against agreed acceptance thresholds.
-   Backups and restoration have been tested.
-   Monitoring, alerting, incident ownership, and rollback steps are
    documented.
-   Clinic UAT sign-off is recorded.

## 25. Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Odoo external           Integration blocked     Validate edition,
  API/hosting limitations                         hosting, and custom
                                                  addon support in Phase
                                                  0

  Duplicate appointment   Reception workload and  Idempotency,
  requests                patient confusion       server-side state
                                                  checks, duplicate
                                                  detection

  Patient account linked  Serious privacy breach  Verified identity
  to wrong record                                 linking and
                                                  staff-assisted recovery

  Portal exposes          Clinical/privacy risk   Release-state checks
  unreleased records                              and record-level access
                                                  tests

  Stale availability      Booking conflicts       Dynamic availability
                                                  lookup and final Odoo
                                                  validation

  Odoo downtime           Website actions         Safe error states,
                          unavailable             monitoring, bounded
                                                  retries

  Unreviewed medical      Misinformation risk     Clinical content
  content                                         approval workflow

  Third-party             Missed notifications or Webhook verification,
  messaging/payment       payment mismatch        reconciliation, retry
  failure                                         queues

  Sensitive data sent to  Privacy risk            Data minimization,
  analytics                                       event allowlist,
                                                  privacy review
  -----------------------------------------------------------------------

## 26. Final Architecture Recommendation

Build NEXVORA as a **Next.js public website and patient portal connected
to Odoo 19 through custom, versioned REST controllers**.

Keep the responsibilities clear:

-   Next.js: public UX, responsive pages, SEO, localization, portal UI,
    secure server-side integration.
-   Odoo: authentication/authorization enforcement, patient and clinic
    business data, workflows, appointment rules, clinical and financial
    records, audit.
-   PostgreSQL: Odoo-managed persistence; no independent website
    database for core clinic records.
-   REST API: explicit, versioned, typed, documented, rate-limited, and
    tested integration boundary.

Start with a technical proof of concept and public website foundation.
Do not launch patient access to clinical or financial information until
identity verification, record-level authorization, document release
controls, and security testing have passed.

------------------------------------------------------------------------

## Appendix A --- Suggested API Acceptance Checklist

-   [ ] Every endpoint has an owner, purpose, method, auth mode, request
    schema, response schema, and error contract.
-   [ ] Public responses contain only explicitly approved fields.
-   [ ] Portal endpoints verify authenticated patient ownership.
-   [ ] Branch/company context is derived and validated server-side.
-   [ ] Appointment submission supports idempotency.
-   [ ] Availability is revalidated at write time.
-   [ ] Sensitive responses use private/no-store cache policy.
-   [ ] Rate limits and abuse controls are configured.
-   [ ] Logs contain request IDs but no credentials or unnecessary
    clinical data.
-   [ ] OpenAPI contract tests run in CI.

## Appendix B --- Suggested Design System Tokens

Define tokens in the design system after brand approval:

-   Brand primary and secondary colors.
-   Semantic colors for success, warning, error, and informational
    states.
-   Typography scale with Gujarati and Hindi font fallback.
-   Spacing scale and responsive breakpoints.
-   Border radius, shadows, and focus ring.
-   Button variants and disabled/loading states.
-   Form field, validation, and helper-text patterns.
-   Cards, tables, badges, dialogs, toast, and navigation patterns.

Do not select colors or typography solely from this document; align them
with the approved NEXVORA brand identity and verify multilingual
readability.

## Appendix C --- Reference Documentation to Verify During Implementation

-   Next.js official documentation: https://nextjs.org/docs
-   React official documentation: https://react.dev/learn
-   Odoo 19 developer documentation:
    https://www.odoo.com/documentation/19.0/developer.html
-   Odoo 19 web controllers documentation:
    https://www.odoo.com/documentation/19.0/developer/reference/backend/http.html
-   Odoo 19 security documentation:
    https://www.odoo.com/documentation/19.0/developer/reference/backend/security.html
-   PostgreSQL documentation: https://www.postgresql.org/docs/

Verify version-specific details against the exact deployed Odoo and
Next.js releases before implementation.
