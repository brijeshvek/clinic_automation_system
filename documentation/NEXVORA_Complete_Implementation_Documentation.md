NEXVORA

# Complete Implementation

Documentation

Public Website • Patient Portal • Clinic ERP

Next.js + Odoo 19 + Custom REST APIs + PostgreSQL

Implementation blueprint \| Version 1.0 \| 23 November 2026

Prepared as a development specification. This document defines what to
build, how components interact, and how to verify readiness; it is not a
claim that software has already been implemented.

## Document Control

  -----------------------------------------------------------------------
  Field                               Value
  ----------------------------------- -----------------------------------
  Product                             NEXVORA --- General Clinic
                                      Automation System

  Document                            Complete Implementation
                                      Documentation

  Architecture decision               Next.js public website + Next.js
                                      patient portal + Odoo 19 ERP

  Integration                         Custom, versioned REST API
                                      controllers in Odoo

  Database                            PostgreSQL, schema and migrations
                                      managed by Odoo ORM

  Initial operating model             One company/clinic initially;
                                      branch-ready design

  Default timezone                    Asia/Kolkata; configurable

  Default currency                    INR; configurable

  Languages                           English, Gujarati and Hindi planned

  Status                              Implementation baseline; version
                                      and policy decisions listed in
                                      Section 4

  Audience                            Product owner, frontend,
                                      Odoo/backend, QA, DevOps, clinic
                                      operations and security reviewers
  -----------------------------------------------------------------------

## How to Use This Document

-   Treat the architecture and data ownership rules as the baseline for
    implementation.

-   Convert each requirement and acceptance criterion into a tracked
    development issue.

-   Freeze exact framework, Odoo build, database and hosting versions
    during the discovery gate.

-   Maintain OpenAPI, ERD, addon manifests, migration scripts, test
    cases and runbooks in source control.

-   Do not interpret illustrative endpoint names or logical entities as
    already deployed production APIs/tables.

-   Require clinic approval for clinical workflows, patient identity
    verification, consent, retention and public medical content.

## Table of Contents

-   1.  Executive Summary and Product Goals
-   2.  Scope, Actors and Application Boundaries
-   3.  Architecture Principles and System Context
-   4.  Decisions and Assumptions to Freeze
-   5.  Technology Stack and Version Strategy
-   6.  Repository and Source-Control Structure
-   7.  Next.js Website Implementation
-   8.  Next.js Patient Portal Implementation
-   9.  Odoo 19 ERP Functional Architecture
-   10. Odoo Addon Design and Dependencies
-   11. Data Architecture and Logical Entity Model
-   12. REST API Standards and Endpoint Catalogue
-   13. Authentication, Authorization and RBAC
-   14. Critical Business Workflows and State Machines
-   15. UI/UX, Responsive Design and Accessibility
-   16. Security, Privacy and Clinical Data Governance
-   17. Integrations and Notifications
-   18. Reporting and Analytics
-   19. Environments, Deployment and Infrastructure
-   20. CI/CD and Release Management
-   21. Logging, Monitoring and Operations
-   22. Backup, Restore and Disaster Recovery
-   23. Testing and Quality Engineering
-   24. Non-Functional Requirements
-   25. Implementation Roadmap and Work Breakdown
-   26. Acceptance Criteria and Definition of Done
-   27. Risks, Controls and Open Decisions
-   Appendices: API examples, configuration, checklists and references

## 1. Executive Summary and Product Goals

NEXVORA is a clinic automation platform composed of three connected
applications with distinct user experiences and trust boundaries:

-   Public Website (Next.js): clinic discovery, published services and
    doctors, location/contact information, FAQs and appointment
    requests.

-   Patient Portal (Next.js): authenticated patient access to their own
    appointments and explicitly released prescriptions, laboratory
    reports, bills and documents.

-   Clinic ERP (Odoo 19): staff operations including patient
    registration, appointments, queue, encounters, prescriptions,
    pharmacy, laboratory, billing, accounting, HR, settings and reports.

Odoo 19 is the system of record for clinic business data. Custom Odoo
controllers expose a documented REST API. Next.js communicates with Odoo
through server-side code; the browser never connects directly to
PostgreSQL and never receives privileged Odoo credentials.

### 1.1 Business goals

-   Reduce manual reception and appointment coordination work.

-   Provide a consistent patient-facing digital experience.

-   Keep clinical and financial records governed by role-based access
    and audit trails.

-   Connect appointment, consultation, prescription, laboratory and
    billing workflows.

-   Support future branch expansion without duplicating core data.

-   Enable maintainable delivery through modular Odoo addons and a typed
    Next.js codebase.

### 1.2 Success measures

  -----------------------------------------------------------------------
  Area                                Example measure (targets set by
                                      clinic)
  ----------------------------------- -----------------------------------
  Appointment operations              Request-to-confirmation time;
                                      duplicate request rate; no-show
                                      rate

  Patient experience                  Portal task completion; appointment
                                      form completion; support contacts

  Clinical operations                 Encounter completion; prescription
                                      release turnaround; report release
                                      turnaround

  Pharmacy                            Stock accuracy; near-expiry
                                      inventory; stock-out frequency

  Laboratory                          Sample-to-result turnaround;
                                      rejected sample rate

  Finance                             Invoice collection time;
                                      outstanding balance; refund
                                      reconciliation

  Platform                            Availability, API latency, error
                                      rate, security incidents, backup
                                      restore success
  -----------------------------------------------------------------------

## 2. Scope, Actors and Application Boundaries

### 2.1 User groups

  -----------------------------------------------------------------------
  Actor                   Primary capabilities    Application
  ----------------------- ----------------------- -----------------------
  Public visitor          Read published content; Public Website
                          submit                  
                          appointment/contact     
                          requests                

  Patient                 View own authorized     Patient Portal
                          information; manage     
                          allowed preferences;    
                          request appointment     
                          actions                 

  Owner / Super Admin     Clinic configuration,   Odoo ERP
                          access governance,      
                          oversight, reports      

  Clinic Admin            Operational             Odoo ERP
                          configuration, staff    
                          and workflow            
                          administration          

  Receptionist            Patient registration,   Odoo ERP
                          appointments, queue,    
                          check-in, billing       
                          handoff                 

  Doctor                  Assigned patient        Odoo ERP
                          encounters, clinical    
                          notes, diagnosis,       
                          prescriptions and       
                          follow-up               

  Pharmacist              Prescription            Odoo ERP
                          fulfilment, medicine    
                          stock and dispensing    
                          workflow                

  Lab Technician          Lab orders, sample      Odoo ERP
                          tracking, result entry  
                          and processing          

  Accountant / Cashier    Invoices, payments,     Odoo ERP
                          refunds, expenses and   
                          financial reports       

  HR / Staff Manager      Staff records,          Odoo ERP
                          attendance and leave if 
                          HR scope is enabled     
  -----------------------------------------------------------------------

### 2.2 In-scope modules

-   Clinic profile, branches, departments, operating hours and holidays

-   Users, roles, access groups, audit and configuration

-   Patients, contacts, emergency contacts, documents, allergies and
    history

-   Doctors, specialties, schedules, availability and leave

-   Appointments, queue, check-in and visit lifecycle

-   Encounters, clinical notes, vitals, diagnoses and follow-up

-   Prescriptions and medicine catalog

-   Pharmacy inventory, batches/lots, expiry, suppliers and purchasing

-   Laboratory catalog, orders, samples, results and report release

-   Billing, invoices, payments, refunds, expenses and accounting
    integration

-   Notifications, consent, documents, patient portal and public website
    content

-   Reports, equipment, integrations, backup/operational visibility

### 2.3 Explicitly out of scope unless separately approved

-   Telemedicine/video consultation platform

-   Insurance/TPA claim adjudication

-   ABDM/ABHA integration

-   Home sample collection and route optimization

-   IVR/call-center automation

-   Advanced AI diagnosis or clinical decision support

-   Independent accounting or inventory ledgers outside Odoo

## 3. Architecture Principles and System Context

### 3.1 Logical architecture

PATIENTS / VISITORS CLINIC STAFF

|                                 \|

v v

Next.js Public Website Odoo 19 Web Client

Next.js Patient Portal (ERP interface)

| 

v

Next.js Server-side Integration Layer

-   request validation / DTOs

-   secure session handling

-   CSRF and origin controls

-   request IDs / idempotency

-   response normalization

| 

| HTTPS + JSON, /api/v1/\*

v

Odoo 19 Custom REST Controllers

-   authentication and authorization

-   branch/company context validation

-   business service invocation

-   record rules and audit

| 

v

Odoo ORM + Standard Apps + NEXVORA Addons

| 

v

PostgreSQL + Odoo attachment/filestore

### 3.2 Responsibilities by layer

  -----------------------------------------------------------------------
  Layer                   Owns                    Must not own
  ----------------------- ----------------------- -----------------------
  Next.js UI              Routes, layouts, forms, Authoritative
                          presentation, SEO,      appointment, clinical,
                          localization            stock or accounting
                                                  business rules

  Next.js server          Secure integration,     Direct SQL access or
                          session boundary, input bypass of Odoo
                          validation, API         ACL/business logic
                          orchestration           

  Odoo controllers        REST contract,          Unrestricted ORM
                          authentication context, serialization or
                          DTO mapping, throttling arbitrary
                          hooks                   client-controlled
                                                  model/domain access

  Odoo models/services    Business rules,         Assumptions that
                          transactions, state     frontend validation is
                          transitions, access     sufficient
                          control, audit          

  PostgreSQL              Durable persistence for Direct access from
                          Odoo-managed models     public browser or
                                                  Next.js application
  -----------------------------------------------------------------------

### 3.3 Key architecture rules

-   One source of truth: do not create duplicate patient, appointment,
    prescription, invoice or stock databases in Next.js.

-   Business rules must execute in Odoo even if the same checks are also
    performed in the UI.

-   Portal data is private and must be fetched dynamically with
    private/no-store cache behavior.

-   Public content must be explicitly published/approved before API
    exposure.

-   Branch/company context must be resolved and validated server-side.

-   All sensitive read/write operations must be authorized and
    auditable.

## 4. Decisions and Assumptions to Freeze

These decisions materially affect code and deployment. The team must
record them in architecture decision records (ADRs) before production
build.

  -----------------------------------------------------------------------
  Decision                Baseline recommendation Owner / gate
  ----------------------- ----------------------- -----------------------
  Odoo edition and        Select an Odoo 19       Product owner + Odoo
  hosting                 deployment that permits lead; Phase 0
                          required custom         
                          addons/controllers      

  Exact Odoo build        Pin edition, build and  Odoo lead
                          patch; validate upgrade 
                          path                    

  PostgreSQL version      Use the version         DevOps + Odoo lead
                          supported by the pinned 
                          Odoo build              

  Next.js/React/Node      Pin mutually compatible Frontend lead
                          supported releases and  
                          lockfile                

  Appointment behavior    Default to pending      Clinic operations
                          receptionist            
                          confirmation until      
                          clinic approves instant 
                          booking                 

  Patient authentication  Select verified mobile  Product/security owner
                          OTP/password strategy   
                          and recovery procedure  

  Patient identity        Verified process; never Clinic operations
  linking                 link solely by name or  
                          DOB                     

  Content management      Use Odoo-managed        Product owner
                          published content       
                          unless editorial needs  
                          require otherwise       

  Languages               Plan en/gu/hi; confirm  Clinic owner
                          launch content and      
                          translation reviewers   

  Branches                One clinic/company      Product owner
                          initially; model        
                          branch-aware from day   
                          one                     

  Online payments         Separate phase unless   Finance owner
                          provider and            
                          reconciliation workflow 
                          approved                

  Messaging providers     Select approved         Operations
                          SMS/email/WhatsApp      
                          providers               

  Privacy and retention   Legal/compliance review Clinic management
                          and documented          
                          retention schedule      

  RPO/RTO and SLO         Set business-approved   Operations
                          recovery and            
                          availability objectives 
  -----------------------------------------------------------------------

## 5. Technology Stack and Version Strategy

  -----------------------------------------------------------------------
  Area                    Technology              Implementation note
  ----------------------- ----------------------- -----------------------
  Public site             Next.js App Router,     Server Components by
                          React, TypeScript       default; client
                                                  components only for
                                                  interactive UI

  Portal                  Next.js App Router,     Separate route
                          React, TypeScript       group/layout and
                                                  authenticated
                                                  server-side data access

  UI                      Tailwind CSS or         Brand tokens,
                          approved component      responsive grid,
                          system                  accessible primitives

  Forms                   React Hook Form + Zod   Shared schemas where
                          (or equivalent)         appropriate; server
                                                  validation
                                                  authoritative

  ERP                     Odoo 19.0               Custom Python addons;
                                                  standard apps reused
                                                  where suitable

  API                     Custom Odoo REST        Versioned /api/v1;
                          controllers             OpenAPI 3.1 contract

  Database                PostgreSQL supported by Odoo ORM owns schema
                          exact Odoo build        and migrations

  Attachments             Odoo filestore or       No public bucket for
                          approved private object patient records
                          storage                 

  Tests                   Playwright, frontend    CI must run contract
                          unit/component tests,   and security tests
                          Odoo test framework     

  Operations              Container/managed       Select providers after
                          hosting, CI/CD, logs,   cost, region and
                          metrics, alerting       support review
  -----------------------------------------------------------------------

### 5.1 Version pinning checklist

-   Record exact Odoo 19 edition/build/patch and required apps.

-   Confirm PostgreSQL compatibility for that exact Odoo release.

-   Choose a supported Node.js LTS and compatible Next.js/React
    releases.

-   Pin TypeScript, package manager and all direct dependencies.

-   Commit lockfiles and use reproducible builds.

-   Record Python version and Python dependencies for Odoo deployment.

-   Document supported browsers and mobile breakpoints.

-   Verify custom controller deployment is permitted by selected Odoo
    hosting.

## 6. Repository and Source-Control Structure

nexvora/

├── apps/

│ └── web/

│ ├── app/

│ │ ├── \[locale\]/

│ │ │ ├── (public)/

│ │ │ │ ├── page.tsx

│ │ │ │ ├── about/page.tsx

│ │ │ │ ├── services/page.tsx

│ │ │ │ ├── services/\[slug\]/page.tsx

│ │ │ │ ├── doctors/page.tsx

│ │ │ │ ├── doctors/\[slug\]/page.tsx

│ │ │ │ ├── appointments/page.tsx

│ │ │ │ ├── contact/page.tsx

│ │ │ │ └── locations/page.tsx

│ │ │ ├── (portal-auth)/

│ │ │ │ └── portal/login/page.tsx

│ │ │ └── (portal)/

│ │ │ └── portal/

│ │ │ ├── dashboard/page.tsx

│ │ │ ├── appointments/page.tsx

│ │ │ ├── prescriptions/page.tsx

│ │ │ ├── lab-reports/page.tsx

│ │ │ ├── invoices/page.tsx

│ │ │ └── documents/page.tsx

│ │ ├── api/ \# same-origin auth/session handlers

│ │ ├── components/

│ │ │ ├── ui/

│ │ │ ├── layout/

│ │ │ ├── public/

│ │ │ ├── portal/

│ │ │ └── forms/

│ │ ├── lib/

│ │ │ ├── odoo/ \# server-only API client

│ │ │ ├── auth/

│ │ │ ├── validation/

│ │ │ ├── security/

│ │ │ └── i18n/

│ │ ├── types/

│ │ ├── tests/

│ │ └── middleware.ts

│ └── package.json

├── odoo-addons/

│ ├── nexvora_base/

│ ├── nexvora_patient/

│ ├── nexvora_appointment/

│ ├── nexvora_emr/

│ ├── nexvora_pharmacy/

│ ├── nexvora_lab/

│ ├── nexvora_billing/

│ ├── nexvora_patient_portal/

│ └── nexvora_website_api/

├── contracts/

│ └── openapi-v1.yaml

├── infra/

│ ├── docker/

│ ├── proxy/

│ └── ci/

├── docs/

│ ├── architecture/

│ ├── runbooks/

│ └── decisions/

└── README.md

### 6.1 Repository rules

-   Keep Odoo addon code version-controlled and deploy it through the
    same release discipline as Next.js.

-   Separate environment configuration from code; never commit .env or
    production secrets.

-   Use feature branches, reviewed pull requests and protected release
    branches.

-   Keep generated API types synchronized with the OpenAPI contract.

-   Store ADRs for decisions that affect data, security, API
    compatibility or deployment.

## 7. Next.js Website Implementation

### 7.1 Public page inventory

  ----------------------------------------------------------------------------
  Page                    Route                        Rendering guidance
  ----------------------- ---------------------------- -----------------------
  Home                    /                            Static/revalidated

  About Us                /about                       Static/revalidated

  Services                /services                    Revalidated published
                                                       content

  Service details         /services/\[slug\]           Revalidated by slug

  Doctors                 /doctors                     Short revalidation

  Doctor profile          /doctors/\[slug\]            Short revalidation

  Book appointment        /appointments                Dynamic form;
                                                       API-backed availability

  Confirmation            /appointments/confirmation   No sensitive details in
                                                       URL

  Locations               /locations                   Revalidated published
                                                       branch data

  Contact                 /contact                     Static content +
                                                       server-side form
                                                       submission

  FAQ                     /faq                         Revalidated

  Privacy policy          /privacy-policy              Published legal content

  Terms                   /terms                       Published legal content

  404                     /not-found                   Static
  ----------------------------------------------------------------------------

### 7.2 Shared components

-   SiteHeader, DesktopNavigation, MobileNavigation, LocaleSwitcher and
    SiteFooter.

-   Breadcrumbs, PageHero, SectionHeading, ServiceCard, DoctorCard,
    BranchCard and CTASection.

-   AppointmentRequestForm, ContactForm, FormField, FieldError,
    ConsentCheckbox and SubmitState.

-   LoadingSkeleton, EmptyState, ErrorState, Toast/Alert and accessible
    Dialog.

-   SEO metadata helpers, JSON-LD helpers and image optimization
    wrappers.

### 7.3 Appointment form data contract

  -----------------------------------------------------------------------
  Field                   Required?               Validation / handling
  ----------------------- ----------------------- -----------------------
  patient_name            Yes                     Trimmed,
                                                  length-limited; do not
                                                  accept markup

  mobile                  Yes                     Normalize to E.164 or
                                                  clinic-approved format;
                                                  do not reveal account
                                                  existence

  email                   Policy-based            Valid email if provided

  branch_id               Yes if multi-branch     Must be a
                                                  published/allowed
                                                  branch

  service_id              Yes                     Must be published and
                                                  bookable

  doctor_id               Optional                Must be active,
                                                  eligible for
                                                  service/branch

  preferred_date          Yes                     Within configured
                                                  booking window; clinic
                                                  timezone

  preferred_slot          Yes or preference       Revalidate in Odoo at
                                                  write time

  reason_summary          Optional                Short, length-limited;
                                                  warn not to submit
                                                  sensitive details

  privacy_acknowledged    Yes                     Record
                                                  consent/version/time as
                                                  policy requires
  -----------------------------------------------------------------------

### 7.4 Submission behavior

-   Use client-side validation for usability and repeat all validation
    on the server.

-   Create an idempotency key per logical submission; retain it for safe
    retry of an uncertain response.

-   Send the request from a Next.js server route/service to Odoo, not
    directly from browser to privileged Odoo endpoint.

-   Return a generic confirmation reference; avoid exposing patient
    identifiers.

-   Render pending_confirmation or confirmed only as returned by Odoo.

-   On timeout, do not auto-create a new request; provide a safe
    status-check/retry path using the same idempotency key.

## 8. Next.js Patient Portal Implementation

### 8.1 Portal page inventory

  --------------------------------------------------------------------------------
  Page                    Route                            Access
  ----------------------- -------------------------------- -----------------------
  Login                   /portal/login                    Public auth route

  Forgot password         /portal/forgot-password          Public auth route

  Dashboard               /portal/dashboard                Authenticated patient

  Profile                 /portal/profile                  Authenticated patient

  Appointments            /portal/appointments             Authenticated patient

  Appointment detail      /portal/appointments/\[id\]      Owner only

  Prescriptions           /portal/prescriptions            Released patient-owned
                                                           records

  Prescription detail     /portal/prescriptions/\[id\]     Released patient-owned
                                                           record

  Lab reports             /portal/lab-reports              Released patient-owned
                                                           records

  Lab report detail       /portal/lab-reports/\[id\]       Released patient-owned
                                                           record

  Documents               /portal/documents                Shared patient-owned
                                                           documents

  Invoices                /portal/invoices                 Patient-visible records

  Invoice detail          /portal/invoices/\[id\]          Owner and permitted
                                                           fields

  Payment history         /portal/payments                 Patient-visible records

  Notifications           /portal/notifications            Authenticated patient

  Notification            /portal/settings/notifications   Authenticated patient
  preferences                                              

  Security settings       /portal/settings/security        Authenticated patient
  --------------------------------------------------------------------------------

### 8.2 Session and route protection

-   Prefer secure server-managed sessions with HttpOnly, Secure and
    suitable SameSite cookies.

-   Do not store access or refresh tokens in
    localStorage/sessionStorage.

-   Protect portal routes at the server boundary; middleware can improve
    navigation but is not the sole authorization control.

-   Every data request must revalidate the session and patient ownership
    in Odoo.

-   Use private, no-store cache headers for portal pages and sensitive
    API responses.

-   On logout/recovery, revoke server-side sessions and clear cookies.

-   Use generic login/recovery responses to reduce account enumeration.

### 8.3 Patient record visibility matrix

  -----------------------------------------------------------------------
  Record                              Portal visibility condition
  ----------------------------------- -----------------------------------
  Appointment                         Authenticated patient owns the
                                      record; permitted status/fields
                                      only

  Prescription                        Finalized and released to patient;
                                      ownership verified

  Lab report                          Reviewed and released; ownership
                                      verified

  Invoice                             Patient relationship and permitted
                                      disclosure verified

  Document                            Shared with patient, not
                                      revoked/expired, ownership verified

  Clinical notes                      Hidden by default; expose only
                                      under separately approved policy

  Internal comments                   Never exposed to patient portal
  -----------------------------------------------------------------------

## 9. Odoo 19 ERP Functional Architecture

Odoo is the staff interface and the authoritative business backend.
Prefer standard Odoo apps/models for contacts, users, employees,
calendar, products, stock, purchases, accounting, attachments and
messaging where they meet requirements. Custom addons should add
clinic-specific entities and workflows without duplicating standard
ledgers.

### 9.1 Users, roles and dashboards

User lifecycle, groups, menu visibility, dashboard actions, branch
access, session policy and audit.

### 9.2 Patient management

Patient registration, duplicate detection, contact data, emergency
contacts, identifiers, allergies, history, document metadata and patient
timeline.

### 9.3 Doctor management

Doctor-linked employee/contact profile, specialties, branches, working
hours, availability, leaves and public profile publication.

### 9.4 Appointment management

Requests, appointment slots, confirmation, reschedule, cancellation,
no-show and reminders.

### 9.5 Queue management

Token assignment, waiting/called/in-consultation/completed states,
priority policy and display board.

### 9.6 EMR and encounters

Encounter lifecycle, clinical notes, vitals, diagnosis, allergies
review, follow-up, amendment and signature/release policy.

### 9.7 Prescription management

Prescription header/lines, product references,
dose/frequency/duration/instructions, draft/finalized/released states.

### 9.8 Pharmacy and inventory

Odoo products, stock locations, lots/batches, expiry, stock moves,
purchase orders, receipts and dispensing.

### 9.9 Laboratory

Test catalog, lab order, sample identifier, collection, processing,
result entry, verification, release and report document.

### 9.10 Billing and accounting

Service charges, invoice generation, payment registration, receipts,
refunds, reconciliation and accounting reports.

### 9.11 Expenses and HR

Expense categories/records and standard HR attendance/leave where
licensed/installed.

### 9.12 Reports and analytics

Operational and financial dashboards, filters, exports, access rules and
scheduled reporting.

### 9.13 Settings and administration

Clinic, branch, departments, hours, holidays, tax, pricing,
invoice/prescription sequences, templates and integrations.

### 9.14 Documents, consent and equipment

Private attachments, consent records, equipment register, maintenance
schedule and audit.

## 10. Odoo Addon Design and Dependencies

  --------------------------------------------------------------------------
  Addon                     Responsibility           Indicative dependencies
  ------------------------- ------------------------ -----------------------
  nexvora_base              Common clinic            Base for clinic addons
                            configuration, branch    
                            model/context, mixins,   
                            reference data           

  nexvora_patient           Patient extensions,      nexvora_base + contacts
                            identity link, emergency 
                            contact,                 
                            allergies/history links  

  nexvora_doctor            Doctor profile,          nexvora_base +
                            specialty, schedule and  HR/Calendar as selected
                            public publication       
                            fields                   

  nexvora_appointment       Appointment requests,    patient + doctor +
                            slots, booking lifecycle calendar
                            and constraints          

  nexvora_queue             Queue token and state    appointment
                            lifecycle                

  nexvora_emr               Encounter, vitals,       patient + doctor +
                            diagnosis, notes and     appointment
                            follow-up                

  nexvora_prescription      Prescription records and EMR + product
                            lines,                   
                            finalization/release     

  nexvora_pharmacy          Clinic dispensing        prescription + stock
                            workflow integrated with 
                            stock                    

  nexvora_lab               Test catalog, order,     patient +
                            sample, result and       appointment/EMR
                            release                  

  nexvora_billing           Clinic charge/workflow   appointment/EMR +
                            extensions integrated    account
                            with accounting          

  nexvora_documents         Document metadata,       patient + documents
                            consent, release and     
                            access policy            

  nexvora_notification      Template routing,        mail + integration
                            provider adapters and    
                            delivery event tracking  

  nexvora_patient_portal    Patient account linking  patient + portal
                            and portal access policy 

  nexvora_website_content   Published branches,      base + doctor
                            services, doctor bios,   
                            FAQ and public content   

  nexvora_website_api       REST controllers,        relevant business
                            schemas, response DTOs,  addons
                            rate-limit/idempotency   
                            hooks                    

  nexvora_audit             Sensitive access and     base
                            workflow event audit     

  nexvora_reports           Clinic-specific reports  relevant business
                            and dashboard aggregates addons

  nexvora_equipment         Equipment registry and   maintenance if selected
                            maintenance extensions   

  nexvora_integration       External provider        base + notification
                            settings, webhooks and   
                            integration logs         
  --------------------------------------------------------------------------

Dependency names are conceptual. The Odoo technical lead must define
actual manifest dependencies against installed Odoo 19 modules and test
install/upgrade order. Avoid circular addon dependencies.

### 10.1 Odoo model implementation rules

-   Use explicit \_name, \_inherit, \_description, \_order and SQL
    constraints where appropriate.

-   Use Many2one/One2many/Many2many relationships deliberately; define
    ondelete behavior.

-   Use company_id/branch_id fields and record rules where
    multi-company/branch isolation is required.

-   Use create/write constraints and service methods to enforce state
    transitions.

-   Use access.csv plus record rules; menu invisibility is not
    authorization.

-   Use tracked fields/chatter selectively; do not place sensitive
    clinical details in broad-access chatter.

-   Define sequences for human-readable references but use opaque
    references for public status lookup.

-   Use Odoo migrations/upgrade scripts and ORM; do not hand-maintain a
    separate SQL schema.

-   Keep audit history for sensitive clinical, identity, financial and
    release-state changes.

## 11. Data Architecture and Logical Entity Model

The following is a logical domain model. It is not a standalone
PostgreSQL DDL script. Odoo models and installed standard apps determine
the physical schema. Reuse standard Odoo entities instead of creating
duplicate tables.

  -----------------------------------------------------------------------
  Domain                  Logical entities        Design notes
  ----------------------- ----------------------- -----------------------
  Organization            Clinic/Company, Branch, Company and branch
                          Department, Working     context
                          Hours, Holiday          

  Identity                Patient profile,        Patient record linked
                          Emergency Contact,      to standard
                          Patient Identifier,     contact/user as
                          Portal Link             designed

  Workforce               Doctor Profile,         Employee/user/partner
                          Specialty, Doctor       links
                          Specialty, Schedule,    
                          Leave                   

  Scheduling              Appointment Request,    Stateful booking and
                          Appointment, Slot,      visit coordination
                          Queue Token             

  Clinical                Encounter, Clinical     Restricted clinical
                          Note, Vital             access and amendments
                          Observation, Diagnosis, 
                          Allergy, Follow-up      

  Medication              Prescription,           Odoo product/stock
                          Prescription Line,      integration
                          Medicine/Product,       
                          Dispense Record         

  Pharmacy                Supplier, Purchase      Use standard Odoo
                          Order, Stock Move,      stock/purchase models
                          Lot/Batch, Stock Quant, 
                          Stock Location          

  Laboratory              Test Catalog, Lab       Released result
                          Order, Sample, Result,  visibility
                          Report Release          

  Finance                 Service Charge,         Use standard Odoo
                          Invoice, Payment,       account models
                          Refund, Expense         

  Documents               Document Metadata,      Private attachment
                          Attachment, Consent,    access
                          Release Event           

  Communications          Notification Template,  Provider-neutral
                          Notification Event,     integration
                          Delivery Attempt,       
                          Preference              

  Governance              Audit Event, API        Security and operations
                          Client, Webhook Event,  
                          Integration Log         
  -----------------------------------------------------------------------

### 11.1 Core relationships

Company 1---N Branch

Branch 1---N Appointment / Doctor Schedule / Queue

Patient 1---N Appointment

Doctor 1---N Appointment

Appointment 0..1---1 Encounter (clinic policy dependent)

Encounter 1---N Clinical Note / Vital / Diagnosis / Prescription

Prescription 1---N Prescription Line

Prescription Line N---1 Product (Odoo product)

Patient 1---N Lab Order

Lab Order 1---N Sample / Result

Patient 1---N Invoice (Odoo account.move relationship)

Patient 1---N Portal Identity Link

Patient 1---N Shared Document / Consent

### 11.2 Data integrity rules

-   Patient and doctor relationships must be valid and active for the
    selected branch.

-   Appointment slot must be revalidated transactionally before
    confirmation; prevent conflicting bookings according to clinic
    policy.

-   Clinical records should not be silently overwritten after
    signing/release; use amendment/version events.

-   Prescription lines must reference valid products and enforce
    required dose/instruction fields according to clinic policy.

-   Stock dispensing must use Odoo stock transactions; never decrement a
    custom quantity field as the stock ledger.

-   Lab result release requires required review/verification status and
    an authorized actor.

-   Invoice/payment status must follow Odoo accounting workflow and
    reconciliation.

-   Portal link must be unique and verified; no patient can be linked to
    another patient's records.

-   Use database constraints for uniqueness and referential integrity
    where possible, plus ORM validation for business rules.

### 11.3 Indexing and query strategy

-   Index frequent search keys: patient reference, normalized phone
    (with privacy controls), appointment date/status/branch,
    doctor/date, queue branch/status, lab order status and invoice
    partner/date.

-   Use Odoo ORM domains with bounded pagination and allowlisted
    filters.

-   Avoid unbounded list endpoints and N+1 query patterns; profile slow
    queries before adding indexes.

-   Do not create indexes manually without migration ownership and
    review.

-   Consider archive/retention strategy for large audit and notification
    tables.

## 12. REST API Standards and Endpoint Catalogue

### 12.1 Base conventions

  --------------------------------------------------------------------------
  Concern                             Standard
  ----------------------------------- --------------------------------------
  Base URL                            https://`<api-domain>`{=html}/api/v1
                                      (actual domain configured per
                                      environment)

  Transport                           HTTPS only

  Content type                        application/json for normal requests

  Versioning                          Major API version in path; additive
                                      changes preferred

  Time                                ISO 8601; explicit timezone; clinic
                                      default Asia/Kolkata

  Currency                            Numeric amount + ISO currency code,
                                      default INR

  Pagination                          Consistent page/cursor model; maximum
                                      page size

  Filtering                           Allowlisted query parameters only

  Errors                              Stable error code, safe message,
                                      optional field errors, request_id

  Idempotency                         Required for appointment creation and
                                      retry-sensitive writes

  Caching                             Public content may be revalidated;
                                      portal/private responses no-store

  Tracing                             Request/correlation ID propagated
                                      across Next.js and Odoo
  --------------------------------------------------------------------------

### 12.2 Public endpoints

  ---------------------------------------------------------------------------------
  Method                  Endpoint                       Purpose
  ----------------------- ------------------------------ --------------------------
  GET                     /public/site-config            Published clinic
                                                         branding/contact/locales

  GET                     /public/branches               Published branches

  GET                     /public/services               Published services

  GET                     /public/services/{slug}        Service details

  GET                     /public/doctors                Published doctor directory

  GET                     /public/doctors/{slug}         Published doctor profile

  GET                     /public/faqs                   Published FAQs

  GET                     /public/availability           Safe availability options

  POST                    /public/appointment-requests   Create appointment request

  POST                    /public/contact-requests       Create contact enquiry
  ---------------------------------------------------------------------------------

### 12.3 Authentication endpoints

  -----------------------------------------------------------------------
  Method                  Endpoint                Purpose
  ----------------------- ----------------------- -----------------------
  POST                    /auth/login             Start selected portal
                                                  login flow

  POST                    /auth/verify            Verify OTP or second
                                                  factor if selected

  POST                    /auth/refresh           Rotate/refresh session
                                                  credentials if token
                                                  strategy selected

  POST                    /auth/logout            Revoke current session

  POST                    /auth/password/forgot   Start recovery if
                                                  password auth is
                                                  selected

  POST                    /auth/password/reset    Complete verified
                                                  recovery
  -----------------------------------------------------------------------

### 12.4 Patient portal endpoints

  -------------------------------------------------------------------------------------------------
  Method                  Endpoint                                          Purpose
  ----------------------- ------------------------------------------------- -----------------------
  GET                     /portal/me                                        Current patient
                                                                            permitted profile

  PATCH                   /portal/me                                        Update allowed profile
                                                                            fields

  GET                     /portal/dashboard                                 Patient dashboard
                                                                            summary

  GET                     /portal/appointments                              Patient appointment
                                                                            list

  GET                     /portal/appointments/{id}                         Owned appointment
                                                                            detail

  POST                    /portal/appointments/{id}/cancellation-requests   Request cancellation

  GET                     /portal/prescriptions                             Released prescriptions

  GET                     /portal/prescriptions/{id}                        Released prescription
                                                                            detail

  GET                     /portal/lab-reports                               Released lab reports

  GET                     /portal/lab-reports/{id}                          Released report detail

  GET                     /portal/invoices                                  Patient-visible
                                                                            invoices

  GET                     /portal/payments                                  Patient-visible payment
                                                                            history

  GET                     /portal/documents                                 Documents shared with
                                                                            patient

  POST                    /portal/documents/{id}/download                   Authorize private
                                                                            document access

  GET                     /portal/notification-preferences                  Read preferences

  PATCH                   /portal/notification-preferences                  Update preferences
  -------------------------------------------------------------------------------------------------

### 12.5 Example appointment request

POST /api/v1/public/appointment-requests

Idempotency-Key: `<unique-random-key>`{=html}

Content-Type: application/json

{

"patient_name": "Example Patient",

"mobile": "+91XXXXXXXXXX",

"email": "patient@example.invalid",

"branch_id": "public-branch-ref",

"service_id": "public-service-ref",

"doctor_id": null,

"preferred_date": "2026-12-01",

"preferred_slot": "slot-reference",

"privacy_acknowledged": true

}

201 Created

{

"success": true,

"data": {

"reference": "opaque-request-reference",

"status": "pending_confirmation"

},

"meta": { "request_id": "server-generated-id" }

}

### 12.6 Example error contract

{

"success": false,

"error": {

"code": "VALIDATION_ERROR",

"message": "Please review the submitted information.",

"fields": {

"mobile": "Enter a valid mobile number."

}

},

"meta": { "request_id": "server-generated-id" }

}

### 12.7 HTTP status guidance

  -----------------------------------------------------------------------
  Status                              Use
  ----------------------------------- -----------------------------------
  200                                 Successful read or update

  201                                 Resource/request created

  202                                 Accepted for asynchronous
                                      processing

  204                                 Successful action with no response
                                      body

  400                                 Malformed request or invalid
                                      request semantics

  401                                 Authentication required/invalid

  403                                 Authenticated but not authorized

  404                                 Resource not found or deliberately
                                      concealed

  409                                 Conflict, duplicate idempotency
                                      mismatch or invalid state
                                      transition

  422                                 Field/business validation failure
                                      (if adopted consistently)

  429                                 Rate limit exceeded

  500                                 Unexpected server failure; return
                                      safe message and request ID

  502/503/504                         Upstream unavailable, service
                                      unavailable or gateway timeout
  -----------------------------------------------------------------------

### 12.8 API implementation rules

-   Use explicit controller route declarations and authentication mode.

-   Validate body schema, content type, size, allowed fields and values.

-   Never accept arbitrary Odoo model names, record IDs without
    ownership checks, domains or field lists.

-   Return DTOs, not raw ORM objects.

-   Apply ACLs and record rules on every request; public controller code
    must not casually use elevated sudo access.

-   If sudo is necessary for a narrow public operation, validate every
    input, scope the recordset, return allowlisted fields and add
    audit/abuse controls.

-   Apply timeouts, safe retries, idempotency and request IDs.

-   Keep OpenAPI spec and contract tests synchronized with deployed
    code.

## 13. Authentication, Authorization and RBAC

### 13.1 Identity domains

-   Staff identity: Odoo users and groups; staff authenticate through
    Odoo's configured identity/session controls.

-   Patient identity: verified portal identity linked to a patient
    record; do not assume every patient must be an Odoo internal user.

-   Public visitor: anonymous; access only to published public data and
    narrowly scoped submission endpoints.

### 13.2 Suggested role matrix

  -------------------------------------------------------------------------------------------------------
  Permission          Owner   Admin     Reception   Doctor     Pharmacy   Lab       Cashier   Patient
  ------------------- ------- --------- ----------- ---------- ---------- --------- --------- -----------
  All clinic          ✓       ✓         ---         ---        ---        ---       ---       ---
  oversight                                                                                   

  Patient             ✓       ✓         ✓           Read       ---        Limited   Limited   Own profile
  registration                                      assigned                                  

  Appointment         ✓       ✓         ✓           Assigned   ---        ---       ---       Own
  management                                                                                  requests

  Clinical encounter  ✓       Limited   ---         Assigned   ---        ---       ---       Released
                                                                                              summary
                                                                                              only

  Prescription        ✓       Limited   ---         Create     Dispense   ---       ---       Released
                                                    assigned                                  only

  Pharmacy stock      ✓       ✓         ---         Read       ✓          ---       ---       ---
                                                    relevant                                  

  Lab results         ✓       Limited   ---         Read       ---        ✓         ---       Released
                                                    assigned                                  only

  Invoices/payments   ✓       ✓         Limited     Read       ---        ---       ✓         Own
                                                    relevant                                  permitted
                                                                                              summary

  Staff and access    ✓       ✓         ---         ---        ---        ---       ---       ---
  config                                                                                      

  Reports             ✓       ✓         Limited     Clinical   Stock      Lab       Finance   Own portal
                                                    assigned                                  
  -------------------------------------------------------------------------------------------------------

This is a starting matrix, not an Odoo ACL file. Refine each model,
operation (read/create/write/unlink), field group, branch scope and
record rule with clinic owners. Default deny.

### 13.3 Authorization implementation

-   Use Odoo groups, ACLs and record rules for staff access.

-   Portal controllers must derive patient identity from the
    authenticated session, never from a patient_id supplied by the
    browser.

-   Verify record ownership for every appointment, invoice,
    prescription, lab report and document.

-   Use branch/company restrictions in record rules and server-side
    context.

-   Protect sensitive fields separately where needed.

-   Test horizontal privilege escalation: patient A must never access
    patient B's record by changing an ID.

## 14. Critical Business Workflows and State Machines

### 14.1 Appointment workflow

REQUESTED

\|-- staff confirms and slot remains available --\> CONFIRMED

\|-- staff proposes another time -------------\> RESCHEDULE_PENDING

\|-- staff rejects ----------------------------\> REJECTED

CONFIRMED

\|-- patient/staff cancellation approved -----\> CANCELLED

\|-- patient arrives --------------------------\> CHECKED_IN

CHECKED_IN

\|-- queue token assigned ---------------------\> WAITING

WAITING

\|-- doctor starts visit ----------------------\> IN_CONSULTATION

IN_CONSULTATION

\|-- visit completed --------------------------\> COMPLETED

CONFIRMED

\|-- patient does not arrive by policy --------\> NO_SHOW

Rules: transitions must be validated in Odoo; retain actor, timestamp
and reason where relevant. Re-check availability transactionally before
confirmation. Cancellation/rescheduling policies are configurable and
approved by clinic management.

### 14.2 Queue workflow

WAITING -\> CALLED -\> IN_CONSULTATION -\> COMPLETED

|         \|

+------\> SKIPPED / RECALLED (policy-controlled)

### 14.3 Encounter workflow

DRAFT -\> IN_PROGRESS -\> READY_FOR_REVIEW -\> SIGNED/FINALIZED

| 

+-\> AMENDED (new version/event; never silent overwrite)

Exact clinical sign-off states and amendment policy must be approved by
the clinic's clinical governance owner.

### 14.4 Prescription workflow

DRAFT -\> FINALIZED -\> RELEASED_TO_PATIENT

-\> CANCELLED/VOIDED (reason + audit)

RELEASED prescriptions should be corrected through a controlled
amendment/reissue process.

### 14.5 Laboratory workflow

ORDERED -\> SAMPLE_COLLECTED -\> RECEIVED -\> PROCESSING

-\> RESULT_ENTERED -\> VERIFIED -\> RELEASED

Invalid/rejected samples and amended results require reason, actor and
audit trail.

### 14.6 Billing and payment workflow

1.  Generate invoice through Odoo accounting workflow using approved
    charge rules.

2.  Register payments using approved Odoo payment methods and
    reconciliation.

3.  Refunds require permission, reason, source payment reference and
    audit.

4.  If a payment gateway is integrated, verify signed provider webhook
    server-to-server; browser redirect is not proof of payment.

5.  Reconcile gateway settlements and Odoo payment records on a defined
    schedule.

## 15. UI/UX, Responsive Design and Accessibility

### 15.1 Design system

-   Define brand colors, typography, spacing, radii, shadows,
    breakpoints and semantic status tokens.

-   Provide reusable buttons, inputs, selects, date/time pickers, cards,
    tables, dialogs, tabs, badges and alerts.

-   Use consistent loading, empty, error, success and disabled states.

-   Use a separate visual hierarchy for public website, patient portal
    and ERP; maintain shared brand identity.

-   Support Gujarati and Hindi font glyphs, line wrapping and text
    expansion.

### 15.2 Responsive behavior

  -----------------------------------------------------------------------
  Viewport                            Expected behavior
  ----------------------------------- -----------------------------------
  Mobile                              Single-column content, accessible
                                      menu, touch-friendly controls,
                                      forms in logical order, no
                                      horizontal overflow

  Tablet                              Adaptive two-column layouts where
                                      useful; compact navigation; tables
                                      may use responsive cards

  Desktop                             Full navigation, multi-column
                                      dashboards, readable data tables
                                      and contextual sidebars
  -----------------------------------------------------------------------

### 15.3 Accessibility

-   Target WCAG 2.2 AA as the baseline.

-   Use semantic HTML, logical heading levels and landmarks.

-   Ensure keyboard access, visible focus and proper focus management in
    dialogs.

-   Associate labels and validation messages with fields.

-   Announce dynamic success/error states to assistive technology.

-   Maintain sufficient contrast and never use color alone to
    communicate status.

-   Respect reduced-motion preferences and provide meaningful alt text.

## 16. Security, Privacy and Clinical Data Governance

  -----------------------------------------------------------------------
  Control                             Implementation requirement
  ----------------------------------- -----------------------------------
  Transport                           TLS for all public and internal API
                                      traffic; HSTS where appropriate

  Secrets                             Managed secret store, rotation,
                                      environment separation, no secrets
                                      in Git or client bundles

  Sessions                            HttpOnly, Secure, SameSite cookies;
                                      rotation, revocation, expiry and
                                      CSRF controls

  Authorization                       Odoo ACLs, record rules, patient
                                      ownership checks and branch scope

  Input safety                        Server-side schema validation,
                                      output encoding, safe rich-text
                                      sanitization, request-size limits

  API abuse                           Rate limits, CAPTCHA/bot controls
                                      where appropriate, OTP attempt
                                      limits

  Files                               Private storage, authorization on
                                      each download, short-lived links,
                                      file-type/size checks

  Audit                               Identity linking, clinical changes,
                                      releases, sensitive access,
                                      payment/refund events

  Logging                             Request IDs and safe metadata;
                                      redact credentials, OTPs, tokens
                                      and unnecessary health data

  Analytics                           Event allowlist; never send patient
                                      names, contact details, diagnosis
                                      or clinical text

  Retention                           Clinic-approved retention and
                                      deletion schedule; legal review

  Incident response                   Named owner, triage, containment,
                                      investigation, recovery and
                                      notification procedure
  -----------------------------------------------------------------------

Obtain qualified legal/compliance review for applicable Indian data
protection, health-record, medical and payment requirements. This
document is an engineering specification, not legal advice or a
compliance certification.

### 16.1 Sensitive data rules

-   Collect only information necessary for the requested clinic
    workflow.

-   Do not request detailed clinical history in a public free-text
    booking field.

-   Do not include diagnosis, report values or patient identifiers in
    SMS/email subject lines unless specifically approved.

-   Do not expose draft clinical notes, internal comments or unreleased
    lab results in the portal.

-   Record consent version, timestamp, channel and purpose where
    required by clinic policy.

-   Use synthetic or anonymized data in development and test
    environments.

## 17. Integrations and Notifications

  -----------------------------------------------------------------------
  Integration             Trigger/use             Required controls
  ----------------------- ----------------------- -----------------------
  Email                   Appointment             Approved templates,
                          request/confirmation,   consent/preferences,
                          account notices,        delivery status
                          receipts                

  SMS/OTP                 Patient verification    OTP expiry, attempt
                          and appointment alerts  limits, provider
                                                  webhook validation;
                                                  never log OTP

  WhatsApp Business       Optional approved       Opt-in, approved
                          patient communications  templates, provider
                                                  policy and audit

  Payment gateway         Optional online invoice Signed webhook,
                          payment                 idempotency,
                                                  reconciliation; no
                                                  card/CVV/UPI PIN
                                                  storage

  Maps                    Branch directions       Public address only;
                                                  avoid sharing sensitive
                                                  patient data

  Analytics               Aggregate website usage Consent review, event
                          and conversion          allowlist, minimization

  Error monitoring        Frontend/backend        Scrub headers, tokens,
                          diagnostics             patient identifiers and
                                                  clinical payloads
  -----------------------------------------------------------------------

### 17.1 Notification event model

1.  Business event created in Odoo (e.g. appointment confirmed).

2.  Notification service selects approved template and recipient
    preference.

3.  Provider adapter submits message with an idempotent event key.

4.  Delivery attempt and provider message reference are stored.

5.  Webhook updates delivery status after signature verification.

6.  Failures enter a retry/dead-letter workflow with bounded retries and
    operational visibility.

## 18. Reporting and Analytics

  -----------------------------------------------------------------------
  Report group            Examples                Access
  ----------------------- ----------------------- -----------------------
  Operations              Daily appointments,     Owner/Admin/Reception
                          cancellation, no-show,  as configured
                          queue wait              

  Clinical                Encounter counts,       Authorized
                          follow-up status,       clinical/admin roles
                          doctor workload         

  Pharmacy                Stock on hand, low      Pharmacist/Admin
                          stock, expiry,          
                          purchase/dispense       

  Laboratory              Orders, sample status,  Lab/Admin
                          turnaround, pending     
                          verification            

  Finance                 Revenue, outstanding    Finance/Owner/Admin
                          invoices, collections,  
                          refunds, expenses       

  Patient portal          Patient's own activity  Individual patient only
                          and available records   
  -----------------------------------------------------------------------

Reports must respect record rules and branch/company scope. Exports must
be permission-checked, logged where sensitive, and protected from
accidental public sharing.

## 19. Environments, Deployment and Infrastructure

### 19.1 Environments

  -----------------------------------------------------------------------
  Environment             Purpose                 Rules
  ----------------------- ----------------------- -----------------------
  Local                   Developer workstation   Synthetic data; local
                                                  secrets; no production
                                                  integrations

  Development             Shared integration      Isolated DB/storage;
                                                  sandbox providers

  Staging/UAT             Production-like         Separate secrets and
                          validation              data; clinic acceptance

  Production              Live clinic operations  Restricted admin
                                                  access, monitoring,
                                                  backups and change
                                                  control
  -----------------------------------------------------------------------

### 19.2 Production topology

Internet

| 

DNS + TLS + CDN/WAF

| 

Next.js runtime ---------------------+

|                                   \|

| HTTPS REST \| Static assets

v v

Odoo 19 application runtime CDN cache (public assets only)

| 

Odoo ORM

| 

Private PostgreSQL

| 

Private attachment storage / filestore

Monitoring + centralized logs + alerting across services

Backups: PostgreSQL + filestore, encrypted and isolated

### 19.3 Network/security boundaries

-   PostgreSQL must not be publicly reachable.

-   Odoo admin and database management interfaces must be restricted to
    trusted operators/networks.

-   Only approved origins and service identities may call API endpoints.

-   Use TLS between Next.js and Odoo; validate certificates.

-   Separate secrets and external-provider live credentials by
    environment.

-   Portal/private responses must never enter shared CDN caches.

### 19.4 Deployment checklist

1.  Pin runtime and dependency versions.

2.  Provision DNS, TLS, WAF/CDN and private network boundaries.

3.  Provision Odoo runtime and supported PostgreSQL.

4.  Deploy custom addons and install/update in dependency order.

5.  Configure Next.js server environment and secret references.

6.  Configure attachment storage and permissions.

7.  Configure email/SMS/payment sandbox or production credentials.

8.  Run migrations/upgrade scripts in staging and validate rollback
    plan.

9.  Run smoke tests, security checks and monitoring verification before
    release.

## 20. CI/CD and Release Management

### 20.1 Pull request gates

-   Formatting, lint and type checks.

-   Frontend unit/component tests.

-   Odoo addon tests and module install/upgrade checks.

-   OpenAPI lint and contract tests.

-   Dependency and secret scanning.

-   Build artifacts created reproducibly.

-   Code review by relevant frontend/Odoo/security owner.

### 20.2 Release sequence

1.  Create release candidate and record included changes.

2.  Run full automated suite and staging deployment.

3.  Apply database/addon migration in staging and test upgrade/rollback.

4.  Complete clinic UAT and content approval.

5.  Verify production backup and recovery readiness.

6.  Deploy during approved release window.

7.  Run post-deploy smoke tests for public pages, API, appointment
    workflow and portal login.

8.  Monitor error rate, latency, failed jobs and support reports.

9.  Record release version, approver, migration and rollback details.

## 21. Logging, Monitoring and Operations

  -----------------------------------------------------------------------
  Signal                  Monitor                 Alert example
  ----------------------- ----------------------- -----------------------
  Availability            Website, Odoo, API      Repeated failed checks
                          health checks           

  Latency                 API p50/p95/p99, Odoo   Threshold breach over
                          response time           sustained window

  Errors                  5xx, validation spikes, Sudden error-rate
                          failed jobs             increase

  Security                Failed login, OTP       Anomalous access
                          abuse, 403/IDOR         attempts
                          patterns                

  Integration             Email/SMS/payment       Queue backlog or
                          webhook failures        repeated provider
                                                  failure

  Database                Connections, storage,   Capacity/connection
                          slow queries, backup    pressure
                          status                  

  Backups                 Job success and         Missed backup or failed
                          restore-test evidence   restore validation
  -----------------------------------------------------------------------

Define on-call ownership, support hours, incident severity levels,
escalation path and maintenance communication before production.

## 22. Backup, Restore and Disaster Recovery

-   Coordinate PostgreSQL and Odoo filestore/attachment backups so they
    represent a consistent recovery point.

-   Encrypt backups in transit and at rest; restrict access and maintain
    protected off-site copies.

-   Define RPO (acceptable data loss window) and RTO (acceptable
    recovery time) with clinic leadership.

-   Test restoration periodically in an isolated environment.

-   Document restore order: infrastructure, PostgreSQL,
    filestore/attachments, Odoo config/addons, verification.

-   Document incident ownership, escalation contacts and patient/staff
    communication.

-   Do not treat a green backup job as proof of recoverability; restore
    tests are required.

## 23. Testing and Quality Engineering

  -----------------------------------------------------------------------
  Test level              Scope                   Tools/examples
  ----------------------- ----------------------- -----------------------
  Unit                    Pure functions,         Vitest/Jest; Odoo tests
                          validators, formatters, 
                          Odoo model methods      

  Component               Forms, navigation,      React Testing Library
                          cards, tables, error    
                          states                  

  API contract            Schema, status, errors, OpenAPI validator +
                          compatibility           contract tests

  Integration             Next.js-to-Odoo calls,  Test Odoo environment
                          auth, idempotency,      
                          webhook                 

  E2E                     Public booking, staff   Playwright
                          confirmation, portal    
                          access                  

  Security                IDOR, role escalation,  Manual + automated
                          CSRF, XSS, rate limits, security testing
                          file access             

  Performance             Page metrics, API       Lighthouse/field
                          latency, concurrency    metrics/load tests

  Operations              Deployment, restore,    Runbook exercises
                          rollback, alert         
                          verification            
  -----------------------------------------------------------------------

### 23.1 Mandatory acceptance scenarios

1.  Public user can view only published clinic, branch, doctor and
    service content.

2.  Appointment submission validates input, checks current availability
    and returns pending/confirmed status correctly.

3.  Same idempotency key cannot create duplicate requests; conflicting
    payload with same key is rejected.

4.  Unauthenticated users cannot access portal APIs.

5.  Patient A cannot access Patient B records by guessing/changing IDs.

6.  Only released prescriptions and lab reports appear in portal.

7.  Private document download fails without authorization and ownership.

8.  Role-based staff access is enforced by Odoo ACLs and record rules.

9.  Branch/company boundary tests prevent cross-branch access where
    policy requires isolation.

10. Odoo outage/timeout does not produce false booking success.

11. Payment status is changed only after verified provider event and
    reconciliation.

12. Restore test successfully recovers database and attachments to an
    agreed point.

## 24. Non-Functional Requirements

  -----------------------------------------------------------------------
  ID                      Category                Requirement
  ----------------------- ----------------------- -----------------------
  NFR-01                  Security                No direct
                                                  browser-to-PostgreSQL
                                                  access; no privileged
                                                  Odoo secrets in client
                                                  bundle

  NFR-02                  Authorization           Every portal record is
                                                  checked for
                                                  authenticated patient
                                                  ownership

  NFR-03                  Privacy                 Minimum necessary data
                                                  collection and
                                                  disclosure

  NFR-04                  Performance             Target LCP ≤2.5s, INP
                                                  ≤200ms, CLS ≤0.1 at
                                                  75th percentile when
                                                  field data exists

  NFR-05                  Availability            Production SLO and
                                                  maintenance windows
                                                  approved before launch

  NFR-06                  Resilience              Bounded
                                                  timeouts/retries,
                                                  idempotency and safe
                                                  failure states

  NFR-07                  Maintainability         Typed API client,
                                                  OpenAPI contract,
                                                  modular addons and code
                                                  review

  NFR-08                  Accessibility           WCAG 2.2 AA target
                                                  baseline

  NFR-09                  Localization            English, Gujarati and
                                                  Hindi plan

  NFR-10                  Auditability            Sensitive access and
                                                  state changes auditable

  NFR-11                  Recoverability          Tested database +
                                                  attachment restore

  NFR-12                  Scalability             Web and Odoo capacity
                                                  tested independently;
                                                  no premature
                                                  microservice split
  -----------------------------------------------------------------------

## 25. Implementation Roadmap and Work Breakdown

  -----------------------------------------------------------------------------
  Phase                   Work scope                    Exit criteria
  ----------------------- ----------------------------- -----------------------
  Phase 0 --- Discovery   Confirm Odoo edition/hosting, Approved ADRs; proof of
                          version pins, patient         one public read + one
                          identity, booking policy,     secure write
                          content owner,                
                          legal/retention and provider  
                          decisions                     

  Phase 1 --- Foundations Repo, CI, environments,       Reproducible build and
                          design tokens, Odoo addon     secure integration
                          skeleton, OpenAPI baseline,   foundation
                          logging                       

  Phase 2 --- Public      Home, about, services,        Content approval and
  website                 doctors, locations, FAQ,      responsive UAT
                          contact, legal, SEO and       
                          localization                  

  Phase 3 --- Appointment Availability, request         Booking and conflict
                          creation, idempotency,        tests pass
                          reception workflow,           
                          notifications                 

  Phase 4 --- ERP core    Patients, doctors,            Staff workflows and
                          appointments, queue,          role tests pass
                          encounter, prescription       

  Phase 5 --- Pharmacy    Stock integration,            Inventory and report
  and lab                 purchasing, lab               release tests pass
                          order/sample/result/release   

  Phase 6 --- Billing and Invoice/payment/refund        Finance reconciliation
  reports                 integration, expenses and     and permission tests
                          reports                       pass

  Phase 7 --- Patient     Identity linking, auth,       Privacy, ownership and
  portal                  dashboard, appointments,      security tests pass
                          released docs, prescriptions, 
                          lab and invoice views         

  Phase 8 --- Production  Performance, security review, Formal launch approval
  readiness               backup restore, monitoring,   
                          runbooks and UAT              
  -----------------------------------------------------------------------------

### 25.1 Suggested team responsibilities

  -----------------------------------------------------------------------
  Role                                Responsibility
  ----------------------------------- -----------------------------------
  Product owner / clinic lead         Scope, policy, workflows,
                                      approvals, priorities and UAT

  Frontend lead                       Next.js architecture, UI system,
                                      accessibility, performance and API
                                      client

  Odoo lead                           Addon architecture, ORM models,
                                      ACLs, controllers, migrations and
                                      business rules

  QA engineer                         Test plans, API/E2E/security
                                      regression and release sign-off
                                      evidence

  DevOps engineer                     Environments, network, secrets,
                                      CI/CD, monitoring, backups and
                                      recovery

  Clinical reviewer                   Clinical terminology,
                                      encounter/prescription/lab workflow
                                      and medical content approval

  Finance reviewer                    Invoice, payment, refund, tax and
                                      reconciliation policy
  -----------------------------------------------------------------------

## 26. Acceptance Criteria and Definition of Done

-   Requirements and page inventory for the release are approved and
    traceable to tests.

-   Exact runtime versions and Odoo hosting capabilities are documented.

-   OpenAPI contract matches implementation and contract tests pass.

-   Custom addons install and upgrade cleanly in staging.

-   All sensitive models have reviewed ACLs and record rules.

-   Portal identity linking and patient ownership tests pass.

-   Appointment booking is idempotent and state labels are accurate.

-   Clinical and laboratory release controls are enforced.

-   Private files are protected and access is audited.

-   No critical/high security findings remain without formally accepted
    mitigation.

-   No secrets or unnecessary health data appear in browser bundles,
    logs, URLs or analytics.

-   Performance, accessibility, responsive and supported-browser checks
    pass.

-   Backup restore and deployment rollback have been tested.

-   Monitoring, alerting, runbooks, support ownership and escalation are
    in place.

-   Clinic operational, clinical and finance UAT approvals are recorded.

## 27. Risks, Controls and Open Decisions

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Odoo hosting/API        Custom controller       Prove custom
  restrictions            deployment may not be   addon/controller
                          possible on selected    deployment before
                          plan                    committing

  Patient identity        Sensitive record        Verified linking, staff
  mismatch                disclosure              reconciliation, audit
                                                  and recovery controls

  Appointment race        Double booking          Transactional slot
  condition                                       validation and database
                                                  constraints where
                                                  feasible

  Unreleased clinical     Privacy/clinical risk   Explicit release state,
  data                                            record rules and portal
                                                  tests

  Duplicate writes after  Duplicate               Idempotency key and
  timeout                 booking/payment         safe status
                                                  reconciliation

  Branch data leakage     Cross-branch exposure   Company/branch record
                                                  rules and negative
                                                  tests

  Provider outage         Failed                  Retry queue, webhook
                          messages/payments       verification and
                                                  reconciliation

  Unreviewed medical      Misinformation          Clinical reviewer
  content                                         approval and content
                                                  publication workflow

  Backup incomplete       Unrecoverable           Coordinated DB +
                          records/files           filestore backups and
                                                  restore exercises
  -----------------------------------------------------------------------

### 27.1 Open decision register

  ID     Decision needed                               Status
  ------ --------------------------------------------- --------
  D-01   Odoo 19 edition, exact build and hosting      Open
  D-02   Patient login and recovery method             Open
  D-03   Appointment pending vs instant confirmation   Open
  D-04   Patient identity proofing/linking method      Open
  D-05   First release language set                    Open
  D-06   One branch or multi-branch launch             Open
  D-07   Payment provider and phase                    Open
  D-08   Email/SMS/WhatsApp providers                  Open
  D-09   Retention, consent and legal review           Open
  D-10   Production SLO, RPO and RTO                   Open

## Appendix A --- Environment Variable Template

# Public browser-safe value only

NEXT_PUBLIC_SITE_URL=https://www.example.invalid

# Server-only secrets; inject from a secret manager

ODOO_API_BASE_URL=https://odoo-api.example.invalid

ODOO_API_CLIENT_ID=`<secret-reference>`{=html}

ODOO_API_CLIENT_SECRET=`<secret-reference>`{=html}

SESSION_SECRET=`<secret-reference>`{=html}

OTP_PROVIDER_API_KEY=`<secret-reference>`{=html}

EMAIL_PROVIDER_API_KEY=`<secret-reference>`{=html}

SMS_PROVIDER_API_KEY=`<secret-reference>`{=html}

PAYMENT_PROVIDER_KEY=`<secret-reference>`{=html}

PAYMENT_PROVIDER_WEBHOOK_SECRET=`<secret-reference>`{=html}

Use actual values only in the deployment secret manager. Never commit
this template populated with real credentials. Do not prefix secrets
with NEXT_PUBLIC\_.

## Appendix B --- Example Next.js Server-side Odoo Client (Illustrative)

import "server-only";

type ApiEnvelope`<T>`{=html} = {

success: boolean;

data?: T;

error?: { code: string; message: string };

meta?: { request_id?: string };

};

export async function odooRequest`<T>`{=html}(

path: string,

init: RequestInit = {}

): Promise`<T>`{=html} {

const baseUrl = process.env.ODOO_API_BASE_URL;

const clientId = process.env.ODOO_API_CLIENT_ID;

const clientSecret = process.env.ODOO_API_CLIENT_SECRET;

if (!baseUrl \|\| !clientId \|\| !clientSecret) {

throw new Error("Server integration is not configured");

}

const response = await fetch(new URL(path, baseUrl), {

...init,

headers: {

"Content-Type": "application/json",

"X-Client-Id": clientId,

"X-Client-Secret": clientSecret,

...init.headers,

},

cache: "no-store",

signal: AbortSignal.timeout(8000),

});

const body = (await response.json()) as ApiEnvelope`<T>`{=html};

if (!response.ok \|\| !body.success \|\| body.data === undefined) {

// Map safe error codes; do not expose upstream secrets or stack traces.

throw new Error(body.error?.code ?? "UPSTREAM_API_ERROR");

}

return body.data;

}

Illustrative only: the actual authentication mechanism should use a
stronger deployment-approved service identity (for example, signed
requests, OAuth/client credentials or mTLS where supported). Do not
transmit a long-lived shared secret in a custom header without a
threat-model review, rotation and network controls. Add schema
validation, request ID propagation, bounded retry policy and safe error
mapping.

## Appendix C --- Odoo Controller Design Checklist

-   Route method/path/auth mode/CSRF behavior explicitly declared.

-   Payload size and content type restricted.

-   Schema and allowed fields validated.

-   Authenticated identity and branch context derived from trusted
    server state.

-   ACL and record rules enforced; no arbitrary sudo.

-   Business service method performs state transition and transactional
    checks.

-   DTO response contains only allowlisted fields.

-   Stable error codes and request ID returned.

-   Sensitive events audited without logging secrets or clinical
    payloads.

-   Rate limiting/idempotency integrated where needed.

-   OpenAPI and automated tests updated.

## Appendix D --- Production Release Checklist

-   Version pins and hosting compatibility verified.

-   DNS/TLS/WAF and private network rules reviewed.

-   Production secrets provisioned and rotated.

-   Odoo addons installed/upgraded and smoke-tested.

-   PostgreSQL and attachment backup completed and restore procedure
    validated.

-   OpenAPI contract and all critical tests pass.

-   Portal ownership, file authorization and release-state tests pass.

-   Appointment idempotency and race-condition tests pass.

-   Monitoring, alerting and support escalation active.

-   Clinic UAT and required approvals recorded.

-   Rollback plan and release owner confirmed.

## Appendix E --- Official Technical References

-   Next.js documentation: https://nextjs.org/docs

-   React documentation: https://react.dev/learn

-   Odoo 19 developer documentation:
    https://www.odoo.com/documentation/19.0/developer.html

-   Odoo 19 HTTP controllers:
    https://www.odoo.com/documentation/19.0/developer/reference/backend/http.html

-   Odoo 19 security:
    https://www.odoo.com/documentation/19.0/developer/reference/backend/security.html

-   PostgreSQL documentation: https://www.postgresql.org/docs/

-   OWASP Application Security Verification Standard:
    https://owasp.org/www-project-application-security-verification-standard/

-   WCAG 2.2: https://www.w3.org/TR/WCAG22/
