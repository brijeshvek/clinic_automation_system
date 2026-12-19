# NEXVORA --- Odoo REST API Design

**Product:** NEXVORA --- General Clinic Automation System\
**API specification:** 1.0\
**Target platform:** Odoo 19.0 (pin and verify the exact patch/build and
edition)\
**API style:** Versioned JSON REST endpoints implemented through custom
Odoo controllers\
**Base path:** `/api/v1`\
**Database:** PostgreSQL through the Odoo ORM only\
**Status:** Implementation specification; endpoints are not implemented
or production-validated by this document.

------------------------------------------------------------------------

## 1. Purpose

This document defines the external REST API contract for NEXVORA on
Odoo. It is intended for frontend developers, Odoo addon developers, QA
engineers and approved integration partners.

The API exposes controlled business operations. It does **not** expose
Odoo database tables directly, and it must not become a generic ORM
proxy. Business rules, access checks, audit events and transactional
operations remain inside Odoo models and service methods.

### 1.1 Architecture alignment

-   Odoo 19 is the application and business-logic platform.
-   Custom functionality is delivered through NEXVORA addons.
-   PostgreSQL is accessed through the Odoo ORM.
-   Standard Odoo models remain authoritative for contacts, users,
    products, stock, purchasing, accounting, invoices and payments where
    applicable.
-   Custom controllers provide a stable, versioned REST contract for the
    web frontend, patient portal and approved integrations.
-   Odoo's native web client continues to use its supported internal
    mechanisms; this REST API is not a replacement for internal Odoo
    RPC.
-   Do not assume that every Odoo edition or deployment exposes the same
    external API entitlement. This specification uses custom controllers
    and must be implemented and tested against the selected Odoo
    edition/build.

### 1.2 API design goals

1.  Stable contracts independent of internal ORM field names.
2.  Server-side authorization for every operation.
3.  No direct client access to arbitrary models or fields.
4.  Clear validation and error responses.
5.  Safe retries for operations that may be submitted more than once.
6.  Traceability for clinical, financial, stock and security events.
7.  Branch-aware records while initially operating one clinic/company.
8.  Backward-compatible evolution within an API major version.

------------------------------------------------------------------------

## 2. API conventions

  -----------------------------------------------------------------------
  Concern                             Standard
  ----------------------------------- -----------------------------------
  Base URL                            `https://<clinic-domain>`

  API prefix                          `/api/v1`

  Content type                        `application/json; charset=utf-8`

  Date                                ISO 8601 calendar date:
                                      `YYYY-MM-DD`

  Datetime                            ISO 8601 with timezone offset;
                                      store normalized UTC internally

  Display timezone                    Clinic/branch timezone, initially
                                      `Asia/Kolkata`

  Currency                            ISO 4217 code, initially `INR`

  Language                            `en_IN`, `gu_IN`, `hi_IN` where
                                      translations exist

  IDs                                 Opaque API IDs; clients must not
                                      infer sequential database IDs

  Pagination                          `page` and `page_size`

  Default page size                   25

  Maximum page size                   100

  Sorting                             Explicit allow-listed `sort` fields
                                      only

  Filtering                           Explicit allow-listed query
                                      parameters only

  Empty values                        Use `null` only where field is
                                      nullable; omit optional fields when
                                      not supplied

  Boolean                             JSON `true` / `false`

  Money                               Decimal string, never binary
                                      floating-point from clients
  -----------------------------------------------------------------------

### 2.1 Resource naming

-   Use plural nouns: `/patients`, `/appointments`, `/encounters`.
-   Use lowercase kebab-case only if a multiword path needs separation;
    this specification uses lowercase resource nouns.
-   Use `POST` for commands that create or transition business records.
-   Use `PATCH` for partial updates to editable resources.
-   Use `GET` for reads only; a GET request must never mutate state.
-   Avoid exposing internal Odoo model names as public API resource
    names.

### 2.2 Standard headers

``` http
Accept: application/json
Content-Type: application/json
X-Request-ID: <client-generated-uuid>
Accept-Language: en-IN
Idempotency-Key: <unique-key-for-retryable-command>
If-Match: "<resource-version>" 
```

`Idempotency-Key` is required for designated create/issue/pay/dispense
commands. `If-Match` is required for updates to resources that expose an
ETag/version. The server returns a generated request ID if the client
does not provide one.

### 2.3 Response envelope

Successful single-resource response:

``` json
{
  "data": {
    "id": "pat_01JEXAMPLE",
    "display_name": "Sample Patient"
  },
  "meta": {
    "request_id": "req_01JEXAMPLE"
  }
}
```

Successful collection response:

``` json
{
  "data": [],
  "meta": {
    "request_id": "req_01JEXAMPLE",
    "pagination": {
      "page": 1,
      "page_size": 25,
      "total": 0,
      "total_pages": 0
    }
  }
}
```

Command response:

``` json
{
  "data": {
    "id": "apt_01JEXAMPLE",
    "status": "confirmed"
  },
  "meta": {
    "request_id": "req_01JEXAMPLE"
  }
}
```

### 2.4 Error envelope

``` json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields are invalid.",
    "details": [
      {
        "field": "mobile",
        "code": "INVALID_FORMAT",
        "message": "Enter a valid mobile number."
      }
    ]
  },
  "meta": {
    "request_id": "req_01JEXAMPLE"
  }
}
```

Do not return Python tracebacks, SQL statements, internal file paths,
access tokens, secrets or raw ORM exception messages to clients.

------------------------------------------------------------------------

## 3. HTTP status codes

  -----------------------------------------------------------------------
  Status                  Meaning                 Typical use
  ----------------------- ----------------------- -----------------------
  `200`                   OK                      Successful
                                                  read/update/command

  `201`                   Created                 Resource created

  `202`                   Accepted                Asynchronous
                                                  integration job
                                                  accepted

  `204`                   No Content              Successful operation
                                                  with no response body

  `400`                   Bad Request             Malformed JSON or
                                                  invalid query syntax

  `401`                   Unauthorized            Missing, invalid or
                                                  expired authentication

  `403`                   Forbidden               Authenticated user
                                                  lacks permission

  `404`                   Not Found               Resource does not exist
                                                  or is not visible to
                                                  caller

  `409`                   Conflict                Duplicate, invalid
                                                  state transition or
                                                  scheduling conflict

  `412`                   Precondition Failed     `If-Match` version is
                                                  stale

  `422`                   Unprocessable Entity    Business validation
                                                  failed

  `429`                   Too Many Requests       Rate limit exceeded

  `500`                   Internal Server Error   Unexpected server
                                                  failure

  `503`                   Service Unavailable     Temporary dependency or
                                                  maintenance outage
  -----------------------------------------------------------------------

Use `404` rather than revealing the existence of a patient record when
record visibility is denied, unless the clinic's security policy
explicitly requires a distinct `403`.

------------------------------------------------------------------------

## 4. Authentication and session strategy

### 4.1 First-party clinic frontend

For a frontend served by the same trusted Odoo origin, prefer Odoo's
supported authenticated session mechanism and secure session cookies.

Cookie requirements: - `Secure` in HTTPS environments. - `HttpOnly`. -
Appropriate `SameSite` policy for the deployment. - Session rotation
after authentication and privilege changes. - Server-side logout and
session invalidation. - CSRF protection for cookie-authenticated
state-changing requests.

Do not store session identifiers in browser local storage.

### 4.2 External clients and integrations

For external systems, implement a separately reviewed authentication
mechanism: - Prefer a supported OAuth2/OIDC integration or a maintained,
security-reviewed Odoo authentication addon where appropriate. - If
bearer access tokens are selected, define token issuer, audience,
expiry, key rotation, revocation, scopes and refresh-token rotation. -
Never invent or assume that Odoo 19 supplies a particular JWT endpoint
out of the box. - Use separate integration identities with minimum
permissions; do not share staff accounts. - Store secrets in deployment
secret management, not source code or database-readable configuration
fields.

### 4.3 Authentication endpoints

These endpoints are optional custom endpoints. Their exact
implementation depends on the selected authentication provider.

  ---------------------------------------------------------------------------------------
  Method                  Endpoint                                Purpose
  ----------------------- --------------------------------------- -----------------------
  `POST`                  `/api/v1/auth/login`                    Authenticate a
                                                                  first-party user only
                                                                  if custom login is
                                                                  approved

  `POST`                  `/api/v1/auth/refresh`                  Rotate refresh
                                                                  credentials if token
                                                                  authentication is
                                                                  implemented

  `POST`                  `/api/v1/auth/logout`                   Revoke session/token

  `GET`                   `/api/v1/auth/me`                       Return current user's
                                                                  permitted profile and
                                                                  capabilities

  `POST`                  `/api/v1/auth/password/reset/request`   Start password reset
                                                                  workflow

  `POST`                  `/api/v1/auth/password/reset/confirm`   Complete verified reset
                                                                  workflow
  ---------------------------------------------------------------------------------------

Do not reveal whether a username, email or mobile number exists during
password-reset requests.

### 4.4 `GET /api/v1/auth/me`

Example response:

``` json
{
  "data": {
    "user": {
      "id": "usr_01JEXAMPLE",
      "display_name": "Clinic Staff",
      "language": "en_IN"
    },
    "roles": ["receptionist"],
    "branch_ids": ["br_01JEXAMPLE"],
    "capabilities": {
      "patients.read": true,
      "patients.create": true,
      "clinical_records.read": false,
      "billing.read": true
    }
  }
}
```

Capabilities are advisory for UI rendering only. Every API request must
independently enforce authorization on the server.

------------------------------------------------------------------------

## 5. Authorization model

### 5.1 Roles

  -----------------------------------------------------------------------
  Role                                Typical access
  ----------------------------------- -----------------------------------
  Owner / Clinic Admin                Clinic configuration and authorized
                                      operational/financial access

  Doctor                              Assigned patients, encounters,
                                      clinical records, prescriptions and
                                      relevant results

  Receptionist                        Patient registration, appointments,
                                      queue and limited billing
                                      operations

  Pharmacist                          Prescriptions, dispensing and
                                      pharmacy stock workflows

  Lab Technician                      Lab orders, samples and result
                                      entry; verification according to
                                      policy

  Cashier / Accountant                Invoices, payments, refunds and
                                      financial reports

  Patient                             Own portal profile, appointments,
                                      documents and released results only

  Integration Service                 Explicitly scoped endpoints only
  -----------------------------------------------------------------------

### 5.2 Enforcement layers

Implement all applicable layers: 1. Odoo model access control lists
(ACLs). 2. Odoo record rules for company, branch, assignment and
ownership boundaries. 3. Field-level restrictions for highly sensitive
data. 4. Explicit controller-level permission checks for each API
operation. 5. Business-method validation before state transitions. 6.
Audit events for sensitive reads and all material changes.

Do not rely on hiding buttons or routes in the frontend.

### 5.3 Sensitive clinical data

-   Receptionists must not receive full clinical notes, diagnoses,
    allergies or prescription details unless a specific operational
    field is approved.
-   Patient portal users can access only their own verified records and
    only records released for portal visibility.
-   Doctors should access records according to assignment, care
    relationship and clinic policy.
-   Emergency/break-glass access, if supported, must require a reason,
    be time-bounded and generate an alert/audit event.
-   API logs must not contain full clinical payloads.

------------------------------------------------------------------------

## 6. Resource identifiers and Odoo model mapping

Public API IDs should be stable opaque identifiers generated by NEXVORA.
Internally, each API record can map to an Odoo record. Never allow a
client to submit arbitrary Odoo model names, field names, domains or
database IDs.

  -----------------------------------------------------------------------
  API resource                        Primary Odoo/custom model source
  ----------------------------------- -----------------------------------
  Users and groups                    `res.users`, `res.groups`

  Patients                            `res.partner` + `nexvora.patient`

  Doctors                             `hr.employee` + `nexvora.doctor`

  Branches                            `nexvora.branch`

  Appointments                        `nexvora.appointment`; optional
                                      calendar projection

  Queue tokens                        `nexvora.queue.token`

  Encounters                          `nexvora.encounter`

  Clinical notes                      `nexvora.clinical.note`

  Vitals                              `nexvora.vital`

  Diagnoses                           `nexvora.diagnosis`

  Allergies                           `nexvora.allergy`

  Prescriptions                       `nexvora.prescription`,
                                      `nexvora.prescription.line`

  Pharmacy dispensing                 `nexvora.dispense`,
                                      `nexvora.dispense.line` + Odoo
                                      stock

  Lab orders/results                  `nexvora.lab.*` models

  Invoices/credit notes               `account.move`, `account.move.line`

  Payments                            Odoo accounting
                                      payment/reconciliation models

  Products/medicines                  `product.template`,
                                      `product.product`

  Lots/expiry/stock                   `stock.lot`, `stock.quant`,
                                      `stock.move`

  Documents                           `ir.attachment` +
                                      `nexvora.document`

  Consent                             `nexvora.consent`

  Audit                               `nexvora.audit.event`
  -----------------------------------------------------------------------

This is a logical mapping. Verify actual model names, fields and addon
dependencies against the installed NEXVORA addons and the pinned Odoo
build.

------------------------------------------------------------------------

## 7. API endpoint catalogue

All routes below are proposed custom routes under `/api/v1`. Implement
only after the corresponding addon, permissions and workflows exist.

### 7.1 Health and system

  ----------------------------------------------------------------------------------
  Method            Endpoint                  Purpose              Permission
  ----------------- ------------------------- -------------------- -----------------
  `GET`             `/health`                 Liveness check; no   Public/internal
                                              sensitive details    

  `GET`             `/ready`                  Readiness check;     Internal
                                              dependency status    
                                              only                 

  `GET`             `/clinic/profile`         Clinic's             Authenticated
                                              public/operational   
                                              profile              

  `GET`             `/branches`               List caller's        `branches.read`
                                              allowed branches     

  `GET`             `/branches/{branch_id}`   Branch detail        `branches.read`
  ----------------------------------------------------------------------------------

Health endpoints must not disclose database hostnames, versions,
environment variables or stack traces.

### 7.2 Patients

  --------------------------------------------------------------------------------------------------------
  Method            Endpoint                                  Purpose           Permission
  ----------------- ----------------------------------------- ----------------- --------------------------
  `GET`             `/patients`                               Search/list       `patients.read`
                                                              visible patients  

  `POST`            `/patients`                               Register patient  `patients.create`

  `GET`             `/patients/{patient_id}`                  Patient           `patients.read`
                                                              demographic       
                                                              profile           

  `PATCH`           `/patients/{patient_id}`                  Update permitted  `patients.update`
                                                              demographics      

  `GET`             `/patients/{patient_id}/appointments`     Patient           `appointments.read`
                                                              appointments      

  `GET`             `/patients/{patient_id}/encounters`       Authorized        `clinical_records.read`
                                                              encounter         
                                                              summaries         

  `GET`             `/patients/{patient_id}/documents`        Authorized        `documents.read`
                                                              documents         

  `POST`            `/patients/{patient_id}/merge-requests`   Request duplicate `patients.merge.request`
                                                              merge             
  --------------------------------------------------------------------------------------------------------

Patient merge must be a reviewed workflow, not a direct destructive
merge endpoint. The API must not hard-delete a patient with clinical or
financial history.

#### Create patient request

``` json
{
  "branch_id": "br_01JEXAMPLE",
  "first_name": "Aarav",
  "last_name": "Patel",
  "date_of_birth": "1998-04-12",
  "sex": "male",
  "mobile": "+919876543210",
  "email": null,
  "address": {
    "line1": "Sample Road",
    "city": "Ahmedabad",
    "state": "Gujarat",
    "postal_code": "380001",
    "country_code": "IN"
  },
  "preferred_language": "gu_IN",
  "consents": [
    {
      "type": "appointment_notifications",
      "granted": true,
      "channel": "sms"
    }
  ]
}
```

Response: `201 Created` with the patient resource. The server must
normalize mobile numbers, validate dates, enforce duplicate detection
policy and record consent provenance. Do not use mobile number alone as
an unconditional identity key.

#### Patient response

``` json
{
  "data": {
    "id": "pat_01JEXAMPLE",
    "patient_number": "NX-000123",
    "display_name": "Aarav Patel",
    "date_of_birth": "1998-04-12",
    "mobile_masked": "+91******3210",
    "preferred_language": "gu_IN",
    "status": "active",
    "branch_ids": ["br_01JEXAMPLE"]
  },
  "meta": {
    "request_id": "req_01JEXAMPLE"
  }
}
```

Return full contact details only to roles that need them. Use
field-level response serializers rather than serializing the whole
partner record.

### 7.3 Doctors and staff

  ------------------------------------------------------------------------------------------------------
  Method            Endpoint                                Purpose           Permission
  ----------------- --------------------------------------- ----------------- --------------------------
  `GET`             `/doctors`                              List active       `doctors.read`
                                                            doctors           

  `GET`             `/doctors/{doctor_id}`                  Doctor profile    `doctors.read`

  `GET`             `/doctors/{doctor_id}/availability`     Available         `appointments.create`
                                                            appointment slots 

  `GET`             `/doctors/{doctor_id}/schedule`         Schedule view     `schedule.read`

  `POST`            `/doctors/{doctor_id}/leave-requests`   Submit leave      `schedule.leave.request`
                                                            request           
  ------------------------------------------------------------------------------------------------------

Availability must be computed on the server using branch hours, doctor
schedule, leave, appointment duration, buffers, holidays and existing
bookings. Do not trust client-calculated free slots.

### 7.4 Appointments

  -------------------------------------------------------------------------------------------------------------
  Method            Endpoint                                      Purpose           Permission
  ----------------- --------------------------------------------- ----------------- ---------------------------
  `GET`             `/appointments`                               Search/list       `appointments.read`
                                                                  appointments      

  `POST`            `/appointments`                               Book appointment  `appointments.create`

  `GET`             `/appointments/{appointment_id}`              Appointment       `appointments.read`
                                                                  detail            

  `PATCH`           `/appointments/{appointment_id}`              Edit allowed      `appointments.update`
                                                                  fields            

  `POST`            `/appointments/{appointment_id}/confirm`      Confirm booking   `appointments.confirm`

  `POST`            `/appointments/{appointment_id}/check-in`     Check in patient  `appointments.checkin`

  `POST`            `/appointments/{appointment_id}/cancel`       Cancel with       `appointments.cancel`
                                                                  reason            

  `POST`            `/appointments/{appointment_id}/reschedule`   Reschedule        `appointments.reschedule`
                                                                  booking           

  `GET`             `/appointments/availability`                  Search available  `appointments.read`
                                                                  slots             
  -------------------------------------------------------------------------------------------------------------

#### Create appointment request

``` json
{
  "branch_id": "br_01JEXAMPLE",
  "patient_id": "pat_01JEXAMPLE",
  "doctor_id": "doc_01JEXAMPLE",
  "appointment_type": "consultation",
  "starts_at": "2026-12-01T10:30:00+05:30",
  "duration_minutes": 20,
  "reason": "General consultation",
  "source": "reception"
}
```

Rules: - Recompute availability inside the transaction. - Prevent
overlapping bookings according to doctor, room/resource and branch
policy. - Validate the requested doctor and branch relationship. - Store
a timezone-aware instant; display in the branch timezone. - Use
`409 APPOINTMENT_SLOT_UNAVAILABLE` for a booking race/conflict. -
Appointment status transitions must be explicit and audited.

### 7.5 Queue and walk-ins

  -------------------------------------------------------------------------------------------
  Method            Endpoint                              Purpose           Permission
  ----------------- ------------------------------------- ----------------- -----------------
  `POST`            `/queue/walk-ins`                     Register walk-in  `queue.create`
                                                          and create queue  
                                                          entry             

  `GET`             `/queue/tokens`                       List current      `queue.read`
                                                          queue             

  `GET`             `/queue/tokens/{token_id}`            Token detail      `queue.read`

  `POST`            `/queue/tokens/{token_id}/call`       Call token        `queue.manage`

  `POST`            `/queue/tokens/{token_id}/recall`     Recall token      `queue.manage`

  `POST`            `/queue/tokens/{token_id}/start`      Mark consultation `queue.manage`
                                                          started           

  `POST`            `/queue/tokens/{token_id}/complete`   Complete queue    `queue.manage`
                                                          item              

  `POST`            `/queue/tokens/{token_id}/skip`       Skip with reason  `queue.manage`
  -------------------------------------------------------------------------------------------

Queue token numbers must be generated server-side and scoped to the
configured branch/doctor/date policy. Never accept a client-supplied
token number as authoritative.

### 7.6 Encounters and clinical records

  ------------------------------------------------------------------------------------------------------------------------
  Method            Endpoint                                               Purpose               Permission
  ----------------- ------------------------------------------------------ --------------------- -------------------------
  `POST`            `/encounters`                                          Open encounter        `encounters.create`

  `GET`             `/encounters`                                          List authorized       `clinical_records.read`
                                                                           encounters            

  `GET`             `/encounters/{encounter_id}`                           Encounter detail      `clinical_records.read`

  `PATCH`           `/encounters/{encounter_id}`                           Update draft          `encounters.update`
                                                                           encounter             

  `POST`            `/encounters/{encounter_id}/complete`                  Complete encounter    `encounters.complete`

  `POST`            `/encounters/{encounter_id}/close`                     Close encounter       `encounters.close`

  `GET`             `/encounters/{encounter_id}/notes`                     Read notes            `clinical_notes.read`

  `POST`            `/encounters/{encounter_id}/notes`                     Add draft note        `clinical_notes.create`

  `POST`            `/encounters/{encounter_id}/notes/{note_id}/sign`      Sign note             `clinical_notes.sign`

  `POST`            `/encounters/{encounter_id}/notes/{note_id}/addenda`   Append                `clinical_notes.amend`
                                                                           correction/addendum   

  `GET`             `/patients/{patient_id}/vitals`                        Read authorized       `vitals.read`
                                                                           vitals                

  `POST`            `/encounters/{encounter_id}/vitals`                    Record vitals         `vitals.create`

  `GET`             `/patients/{patient_id}/diagnoses`                     Read diagnoses        `diagnoses.read`

  `POST`            `/encounters/{encounter_id}/diagnoses`                 Add diagnosis         `diagnoses.create`

  `GET`             `/patients/{patient_id}/allergies`                     Read allergies        `allergies.read`

  `POST`            `/patients/{patient_id}/allergies`                     Record allergy        `allergies.create`
  ------------------------------------------------------------------------------------------------------------------------

Clinical rules: - Signed notes and finalized clinical records are
immutable through normal update endpoints. - Corrections use append-only
addenda with author, timestamp and reason. - Store units and measurement
metadata for vitals. - Validate diagnosis terminology/catalogue values
according to clinic policy. - Never allow a frontend to mark a note as
signed by setting a boolean field directly; call the sign command and
enforce clinician authorization. - A clinical record must retain author,
responsible clinician, encounter, branch and relevant timestamps.

#### Sign clinical note request

``` json
{
  "confirmation": true,
  "signing_reason": "Clinical note reviewed and finalized"
}
```

The server verifies the authenticated clinician, current draft state and
encounter permissions, then signs atomically. Repeated signing attempts
must return the existing signed state or a conflict response without
creating duplicate signatures.

### 7.7 Prescriptions

  ---------------------------------------------------------------------------------------------------------
  Method            Endpoint                                     Purpose           Permission
  ----------------- -------------------------------------------- ----------------- ------------------------
  `POST`            `/encounters/{encounter_id}/prescriptions`   Create            `prescriptions.create`
                                                                 prescription      
                                                                 draft             

  `GET`             `/prescriptions/{prescription_id}`           Read authorized   `prescriptions.read`
                                                                 prescription      

  `PATCH`           `/prescriptions/{prescription_id}`           Edit draft        `prescriptions.update`

  `POST`            `/prescriptions/{prescription_id}/sign`      Authorize         `prescriptions.sign`
                                                                 prescription      

  `GET`             `/prescriptions/{prescription_id}/print`     Retrieve rendered `prescriptions.print`
                                                                 prescription      
  ---------------------------------------------------------------------------------------------------------

A prescription line should support product/medicine, dose, route,
frequency, duration, quantity, instructions and substitution policy
where applicable. Validate product status and prescription policy. Do
not expose a generic field update that can change the author or signed
state.

### 7.8 Pharmacy and dispensing

  ---------------------------------------------------------------------------------------------------------------------
  Method            Endpoint                                           Purpose            Permission
  ----------------- -------------------------------------------------- ------------------ -----------------------------
  `GET`             `/pharmacy/products`                               Search             `pharmacy.products.read`
                                                                       medicine/product   
                                                                       catalogue          

  `GET`             `/pharmacy/stock`                                  Read permitted     `pharmacy.stock.read`
                                                                       stock availability 

  `GET`             `/pharmacy/lots`                                   Search lots and    `pharmacy.lots.read`
                                                                       expiry             

  `POST`            `/prescriptions/{prescription_id}/dispensations`   Dispense           `pharmacy.dispense`
                                                                       prescription       

  `GET`             `/dispensations/{dispensation_id}`                 Dispense detail    `pharmacy.dispense.read`

  `POST`            `/dispensations/{dispensation_id}/reverse`         Reverse with       `pharmacy.dispense.reverse`
                                                                       reason, subject to 
                                                                       stock/accounting   
                                                                       policy             
  ---------------------------------------------------------------------------------------------------------------------

Dispensing must: - Revalidate prescription status and remaining
quantity. - Check product, lot, expiry, stock location and available
quantity. - Create the appropriate Odoo stock operations through
supported business methods. - Be atomic and idempotent. - Preserve
lot/batch traceability. - Prevent negative stock unless a deliberate,
approved policy permits it. - Never update `stock.quant` directly.

### 7.9 Laboratory

  -------------------------------------------------------------------------------------------------------
  Method            Endpoint                                  Purpose             Permission
  ----------------- ----------------------------------------- ------------------- -----------------------
  `GET`             `/lab/tests`                              List active tests   `lab.catalogue.read`

  `POST`            `/encounters/{encounter_id}/lab-orders`   Create lab order    `lab.orders.create`

  `GET`             `/lab/orders`                             Search orders       `lab.orders.read`

  `GET`             `/lab/orders/{order_id}`                  Order detail        `lab.orders.read`

  `POST`            `/lab/orders/{order_id}/collect`          Record sample       `lab.samples.collect`
                                                              collection          

  `PATCH`           `/lab/samples/{sample_id}`                Update permitted    `lab.samples.update`
                                                              sample metadata     

  `POST`            `/lab/orders/{order_id}/results`          Enter result values `lab.results.enter`

  `POST`            `/lab/results/{result_id}/verify`         Verify result       `lab.results.verify`

  `POST`            `/lab/results/{result_id}/release`        Release result to   `lab.results.release`
                                                              patient/clinician   

  `GET`             `/patients/{patient_id}/lab-results`      Read released       `lab.results.read`
                                                              results             
  -------------------------------------------------------------------------------------------------------

Lab result values must be typed and validated against the test
parameter, unit, reference range and result format. Verification and
release are separate controlled transitions where clinic policy requires
it. Never silently overwrite a verified result; use a
correction/amendment workflow.

### 7.10 Billing and payments

  --------------------------------------------------------------------------------------------------------
  Method            Endpoint                                Purpose           Permission
  ----------------- --------------------------------------- ----------------- ----------------------------
  `POST`            `/invoices`                             Create invoice    `billing.invoice.create`
                                                            draft             

  `GET`             `/invoices`                             Search invoices   `billing.invoice.read`

  `GET`             `/invoices/{invoice_id}`                Invoice detail    `billing.invoice.read`

  `POST`            `/invoices/{invoice_id}/post`           Post invoice      `billing.invoice.post`

  `POST`            `/invoices/{invoice_id}/payments`       Register payment  `billing.payment.register`

  `GET`             `/payments/{payment_id}`                Payment detail    `billing.payment.read`

  `POST`            `/invoices/{invoice_id}/credit-notes`   Create credit     `billing.refund.create`
                                                            note/refund       
                                                            workflow          

  `GET`             `/billing/payment-methods`              List enabled      `billing.read`
                                                            payment methods   
  --------------------------------------------------------------------------------------------------------

Financial rules: - Odoo Accounting (`account.move`, payment and
reconciliation models) remains the financial source of truth. - Do not
create a parallel custom invoice ledger. - Do not mark an invoice paid
merely because a payment API request was received; use Odoo's payment
and reconciliation workflow. - Use decimal amounts and server-side
currency rounding. - Enforce company, journal, tax, fiscal position and
accounting-period rules. - Posted accounting documents must not be
edited through generic PATCH endpoints. - Refunds use credit notes and
the approved payment reversal/reconciliation workflow. - Never store
card PAN, CVV or payment gateway secrets.

#### Register payment request

``` json
{
  "amount": "500.00",
  "currency": "INR",
  "payment_method_code": "cash",
  "paid_at": "2026-12-01T11:15:00+05:30",
  "reference": "COUNTER-RECEIPT-001"
}
```

The server validates outstanding balance, currency, journal, payment
method and invoice state. A repeated request with the same idempotency
key must not register a second payment.

### 7.11 Documents and consent

  --------------------------------------------------------------------------------------------------------------------
  Method            Endpoint                                                  Purpose           Permission
  ----------------- --------------------------------------------------------- ----------------- ----------------------
  `GET`             `/documents`                                              Search            `documents.read`
                                                                              caller-visible    
                                                                              documents         

  `POST`            `/documents`                                              Upload document   `documents.create`
                                                                              metadata/file     

  `GET`             `/documents/{document_id}`                                Document metadata `documents.read`

  `GET`             `/documents/{document_id}/download`                       Authorized file   `documents.download`
                                                                              download          

  `POST`            `/patients/{patient_id}/consents`                         Record consent    `consents.create`

  `GET`             `/patients/{patient_id}/consents`                         Read consent      `consents.read`
                                                                              history           

  `POST`            `/patients/{patient_id}/consents/{consent_id}/withdraw`   Withdraw consent  `consents.withdraw`
  --------------------------------------------------------------------------------------------------------------------

Uploads must enforce size limits, MIME/type allow-lists, malware
scanning where available, safe filenames and private access. Do not
expose raw filestore paths or public attachment URLs for clinical files.
Download routes must re-check authorization on every request.

Consent records must retain consent type, purpose, channel, status,
policy/version, source, timestamp and actor. Withdrawal must not erase
historical evidence of the original consent.

### 7.12 Notifications

  ------------------------------------------------------------------------------------------------------------------
  Method            Endpoint                                  Purpose           Permission
  ----------------- ----------------------------------------- ----------------- ------------------------------------
  `GET`             `/notification-preferences`               Read own          `notifications.preferences.read`
                                                              preferences       

  `PATCH`           `/notification-preferences`               Update own        `notifications.preferences.update`
                                                              preferences       

  `GET`             `/notifications`                          Read own          `notifications.read`
                                                              notifications     

  `POST`            `/notifications/{notification_id}/read`   Mark notification `notifications.read`
                                                              read              
  ------------------------------------------------------------------------------------------------------------------

Provider callbacks/webhooks should use separate integration routes,
signature verification, replay protection and strict event allow-lists.
Never include diagnosis, clinical notes or sensitive lab values in
SMS/WhatsApp message bodies.

### 7.13 Reports and dashboard

  ---------------------------------------------------------------------------------------------
  Method            Endpoint                    Purpose           Permission
  ----------------- --------------------------- ----------------- -----------------------------
  `GET`             `/dashboard/summary`        Role-filtered     `dashboard.read`
                                                summary           

  `GET`             `/reports/appointments`     Appointment       `reports.appointments.read`
                                                report            

  `GET`             `/reports/patient-visits`   Visit report      `reports.visits.read`

  `GET`             `/reports/revenue`          Financial report  `reports.finance.read`

  `GET`             `/reports/pharmacy`         Pharmacy report   `reports.pharmacy.read`

  `GET`             `/reports/laboratory`       Lab report        `reports.lab.read`
  ---------------------------------------------------------------------------------------------

Reports must be computed using approved Odoo reporting methods and
record rules. Do not return clinical details in broad operational
reports unless explicitly authorized.

------------------------------------------------------------------------

## 8. Query parameters, filtering and pagination

### 8.1 Standard list parameters

  -------------------------------------------------------------------------
  Parameter         Type              Default           Rules
  ----------------- ----------------- ----------------- -------------------
  `page`            integer           `1`               Minimum 1

  `page_size`       integer           `25`              1--100

  `sort`            string            resource default  Allow-listed fields
                                                        only

  `order`           enum              `desc`            `asc` or `desc`

  `search`          string            none              Resource-specific
                                                        safe search

  `branch_id`       opaque ID         caller's allowed  Must be authorized
                                      branch scope      

  `from`            date/datetime     none              Inclusive

  `to`              date/datetime     none              Exclusive
                                                        recommended for
                                                        datetime ranges
  -------------------------------------------------------------------------

### 8.2 Example

``` http
GET /api/v1/appointments?branch_id=br_01JEXAMPLE&from=2026-12-01&to=2026-12-08&page=1&page_size=25&sort=starts_at&order=asc
```

Rules: - Validate `from <= to`. - Cap date range and page size to
protect performance. - Never accept arbitrary Odoo domains or SQL
fragments. - Search only indexed and approved fields. - Apply record
rules before calculating totals and returning results. - Use stable
ordering with a unique tie-breaker to avoid duplicate/missing rows
between pages.

------------------------------------------------------------------------

## 9. Validation and business errors

Use stable machine-readable error codes. Suggested codes:

  -----------------------------------------------------------------------------------
  Code                                                     HTTP Meaning
  -------------------------------- ---------------------------- ---------------------
  `VALIDATION_ERROR`                                        422 Field validation
                                                                failed

  `AUTHENTICATION_REQUIRED`                                 401 Login/token required

  `PERMISSION_DENIED`                                       403 Action not permitted

  `RESOURCE_NOT_FOUND`                                      404 Missing or not
                                                                visible

  `DUPLICATE_PATIENT_POSSIBLE`                              409 Possible duplicate
                                                                needs review

  `APPOINTMENT_SLOT_UNAVAILABLE`                            409 Slot already taken

  `INVALID_STATE_TRANSITION`                                409 Command not valid in
                                                                current state

  `STALE_RESOURCE_VERSION`                                  412 Update based on old
                                                                version

  `IDEMPOTENCY_KEY_REUSED`                                  409 Same key used with
                                                                different payload

  `RATE_LIMIT_EXCEEDED`                                     429 Client must slow down

  `DEPENDENCY_UNAVAILABLE`                                  503 Temporary service
                                                                issue
  -----------------------------------------------------------------------------------

Validation must occur in both controller schema validation and
model/business methods. The model layer is authoritative because records
can also be changed through the Odoo UI, scheduled jobs or internal
integrations.

------------------------------------------------------------------------

## 10. Idempotency and concurrency

### 10.1 Idempotency

Require `Idempotency-Key` for: - Patient registration when client
retries are possible. - Appointment creation. - Walk-in/queue
creation. - Prescription sign command. - Pharmacy dispensing. - Invoice
posting where exposed. - Payment registration. - Refund/credit-note
creation. - Webhook ingestion.

Persist the key, authenticated principal, endpoint/operation, request
hash, processing state and final response reference. Define a retention
period. Reusing a key with a different payload returns
`409 IDEMPOTENCY_KEY_REUSED`.

### 10.2 Concurrency

-   Use Odoo ORM transactions and database constraints for critical
    uniqueness.
-   Re-check appointment availability inside the booking transaction.
-   Use a version field or equivalent concurrency token for editable
    resources.
-   Use `If-Match`/ETag where supported by the controller
    implementation.
-   Do not assume a frontend's last-read state is still current.
-   Make inventory and accounting transitions through Odoo business
    methods.

------------------------------------------------------------------------

## 11. Audit and observability

Audit at minimum: - Authentication successes/failures and session
revocation. - Patient creation, demographic changes and merges. -
Sensitive patient-record reads where policy requires. - Appointment
create/change/cancel/check-in. - Clinical note create/sign/addendum. -
Diagnosis/allergy changes. - Prescription create/sign. - Lab result
entry/verification/release/amendment. - Dispensing, stock reversal and
lot selection. - Invoice posting, payment, credit note and refund. -
Consent grant/withdrawal. - Role, access and branch-scope changes. -
Break-glass access and export/download actions.

Audit events should include actor, action, resource type/ID,
branch/company, timestamp, request ID, outcome and reason where
required. Avoid copying full clinical payloads into audit rows. Audit
records should be append-only to ordinary application roles.

Structured application logs should include request ID, route, response
status, duration and actor identifier where appropriate. Redact
authentication headers, secrets, patient contact details and clinical
content.

------------------------------------------------------------------------

## 12. Security requirements

1.  HTTPS only in production; redirect HTTP to HTTPS at the edge.
2.  Enforce authentication and authorization on every protected route.
3.  Apply CSRF protection to cookie-authenticated state-changing routes.
4.  Validate JSON size, field types, lengths, enums and nested
    structures.
5.  Use allow-listed serializers; never serialize unrestricted ORM
    records.
6.  Protect against IDOR by checking record-level access on every
    resource ID.
7.  Rate-limit login, password reset, public booking and sensitive
    endpoints.
8.  Use secure cookies and short-lived access credentials where token
    auth is implemented.
9.  Keep secrets outside source control and rotate them.
10. Scan uploads and prevent executable content from being served
    inline.
11. Restrict CORS to explicitly approved origins; do not use wildcard
    origins with credentials.
12. Use separate least-privilege integration users.
13. Do not log patient clinical data, passwords, tokens or payment
    secrets.
14. Perform dependency, code, configuration and penetration testing
    before production.
15. Define backup encryption, restore tests, retention and incident
    response.
16. Review applicable Indian privacy, health-record,
    clinical-establishment and payment requirements with qualified
    compliance/legal professionals before go-live.

This document is a technical design and does not itself certify
regulatory compliance.

------------------------------------------------------------------------

## 13. Rate limiting and abuse prevention

Suggested initial limits (tune through load testing and operational
policy):

  -----------------------------------------------------------------------
  Route category                      Suggested limit
  ----------------------------------- -----------------------------------
  Login                               5 attempts per minute per
                                      account/IP with progressive
                                      controls

  Password reset request              3 per hour per account/IP

  Public appointment request          10 per minute per IP plus bot
                                      controls

  Standard authenticated reads        120 requests/minute/user

  Sensitive clinical reads            60 requests/minute/user

  File downloads                      30 requests/minute/user

  Integration callbacks               Per-provider quota and signature
                                      validation
  -----------------------------------------------------------------------

Return `429` with a `Retry-After` header. Apply limits at the reverse
proxy/API gateway and, where needed, application level. These are
starting values, not final capacity guarantees.

------------------------------------------------------------------------

## 14. Webhooks and external integrations

Use dedicated routes for provider callbacks rather than allowing
external providers to call internal model methods.

Proposed route family:

  -----------------------------------------------------------------------------------------
  Method                  Endpoint                                  Purpose
  ----------------------- ----------------------------------------- -----------------------
  `POST`                  `/api/v1/webhooks/payment/{provider}`     Payment provider event

  `POST`                  `/api/v1/webhooks/messaging/{provider}`   Delivery/status event

  `POST`                  `/api/v1/webhooks/lab/{partner}`          Approved laboratory
                                                                    integration event
  -----------------------------------------------------------------------------------------

Webhook requirements: - Verify provider signature using the raw request
body and provider-defined algorithm. - Validate timestamp and reject
stale/replayed requests. - Store provider event ID with a uniqueness
constraint. - Acknowledge quickly and process asynchronously where
appropriate. - Make handlers idempotent. - Do not trust a callback's
claimed payment status without provider verification and
reconciliation. - Keep provider-specific payloads behind an adapter
layer. - Provide a dead-letter/retry process with operational
visibility.

Outbound webhooks should be signed, retried with bounded exponential
backoff and include an event ID. Do not include unnecessary patient or
clinical data.

------------------------------------------------------------------------

## 15. Odoo implementation architecture

### 15.1 Addon ownership

  -----------------------------------------------------------------------
  Addon                               API resources
  ----------------------------------- -----------------------------------
  `nexvora_base`                      Clinic profile, branches, shared
                                      serializers, API errors, request
                                      IDs

  `nexvora_patient`                   Patients, identifiers, merge
                                      requests

  `nexvora_doctor`                    Doctors, specialties, schedules

  `nexvora_appointment`               Availability, appointments,
                                      appointment commands

  `nexvora_queue`                     Walk-ins, queue tokens

  `nexvora_emr`                       Encounters, notes, vitals,
                                      diagnoses, allergies

  `nexvora_prescription`              Prescriptions and signing

  `nexvora_pharmacy`                  Products, lots, dispensing

  `nexvora_lab`                       Catalogue, orders, samples, results

  `nexvora_billing`                   Invoice/payment/credit-note service
                                      endpoints

  `nexvora_documents`                 Document metadata and secure
                                      downloads

  `nexvora_consent`                   Consent and communication
                                      preferences

  `nexvora_notification`              Notification preferences and
                                      provider callbacks

  `nexvora_portal`                    Patient-scoped portal endpoints

  `nexvora_audit`                     Audit events and security events

  `nexvora_reports`                   Dashboard and reporting endpoints

  `nexvora_integration`               External integration identities,
                                      webhooks and adapters
  -----------------------------------------------------------------------

### 15.2 Controller design rules

-   Keep controllers thin: parse, authenticate, authorize, validate,
    call a model/service method, serialize.
-   Put business logic in model methods or dedicated service components,
    not duplicated across controllers.
-   Use explicit route definitions, HTTP methods and authentication
    modes.
-   Define `csrf` behavior deliberately for each route based on the
    authentication mechanism; do not globally disable CSRF.
-   Use Odoo ORM; never execute client-provided SQL.
-   Avoid `sudo()` by default. If elevated access is unavoidable,
    validate the caller's authority and record scope before elevation,
    constrain the operation, and audit it.
-   Use explicit response DTOs/serializers.
-   Keep controller route names and serializers in the addon that owns
    the domain.
-   Add addon install/upgrade tests and access-control tests.

### 15.3 Example controller shape (illustrative, not drop-in code)

``` python
# Illustrative structure only. Adapt route decorators, auth and CSRF
# settings to the exact Odoo 19 build and chosen authentication strategy.

from odoo import http
from odoo.http import request

class NexvoraPatientApi(http.Controller):

    @http.route(
        "/api/v1/patients",
        type="http",
        auth="user",
        methods=["GET"],
        csrf=False,  # Only when using a non-cookie auth strategy.
    )
    def list_patients(self, **params):
        # 1. Validate query parameters.
        # 2. Check the explicit NEXVORA permission.
        # 3. Search through ORM under the caller's permitted record rules.
        # 4. Serialize an allow-listed DTO.
        # 5. Return the standard JSON envelope.
        ...
```

The `csrf=False` comment is intentionally conditional: do not disable
CSRF for a cookie-authenticated browser route. The exact controller
response mechanics must be verified on the pinned Odoo release.

### 15.4 OpenAPI

Maintain an OpenAPI 3.1 document alongside the addons. It should
define: - Every path, operation and permission. - Request/response
schemas. - Enumerations and validation limits. - Error response
schemas. - Authentication schemes actually implemented. - Idempotency
and concurrency headers. - Pagination and filter parameters. -
Deprecation and versioning policy.

Generate or validate the specification in CI against controller tests.
Do not document routes as available until they are implemented and
tested.

------------------------------------------------------------------------

## 16. Versioning and compatibility

-   Initial version: `/api/v1`.
-   Add optional response fields without changing existing field
    meaning.
-   Do not silently change enum values or units.
-   Breaking changes require `/api/v2` or a formally managed migration.
-   Mark deprecated fields/endpoints and publish a removal date.
-   Keep API contract tests for all supported clients.
-   Do not expose Odoo internal IDs as permanent public identifiers.
-   Keep the external contract stable when an internal Odoo model or
    addon is refactored.

------------------------------------------------------------------------

## 17. Performance and scalability

-   Add indexes for real query patterns after examining actual Odoo ORM
    queries and PostgreSQL query plans.
-   Use bounded pagination; avoid unbounded list responses.
-   Avoid N+1 ORM access; use appropriate prefetching and batched reads.
-   Use dedicated read serializers and only fetch required fields.
-   Use asynchronous jobs for slow exports, large reports, provider
    calls and bulk imports.
-   Apply timeouts to external integrations.
-   Cache only non-sensitive reference data and invalidate it when
    changed.
-   Do not cache patient-specific clinical responses in shared caches.
-   Load-test appointment booking, queue updates, patient search,
    dispensing and invoice/payment workflows.

------------------------------------------------------------------------

## 18. Testing and acceptance criteria

### 18.1 Required test layers

1.  **Unit tests:** business methods, state transitions, validators and
    serializers.
2.  **Addon integration tests:** model behavior with installed
    dependencies.
3.  **Controller tests:** authentication, payload validation, response
    schema and status codes.
4.  **Authorization tests:** every role against allowed and denied
    records, branches and fields.
5.  **Concurrency tests:** simultaneous appointment booking, stock
    dispensing and payment retries.
6.  **Idempotency tests:** repeated identical request and same
    key/different payload.
7.  **Security tests:** IDOR, CSRF, CORS, injection, brute force, upload
    abuse and sensitive-data leakage.
8.  **Upgrade tests:** addon install, upgrade and migration on the
    pinned Odoo version.
9.  **Performance tests:** realistic data volumes and peak clinic
    traffic.
10. **Backup/restore tests:** database and filestore recovery.

### 18.2 Release acceptance checklist

-   [ ] Exact Odoo edition, version, patch and dependencies are pinned.
-   [ ] Every documented endpoint has an implemented controller and
    automated tests.
-   [ ] Every route has a documented permission and server-side
    enforcement.
-   [ ] Record rules enforce company/branch and patient visibility.
-   [ ] Clinical signing and amendment semantics are enforced.
-   [ ] Accounting and stock operations use Odoo's supported workflows.
-   [ ] Retryable commands implement idempotency.
-   [ ] Critical state transitions are transactional.
-   [ ] Audit events are generated for required actions.
-   [ ] API responses do not expose unrestricted ORM fields.
-   [ ] Logs redact secrets and sensitive health information.
-   [ ] Rate limits, upload limits and CORS are configured.
-   [ ] OpenAPI matches the tested implementation.
-   [ ] Backup restore and incident response have been exercised.
-   [ ] Clinic staff UAT is completed and signed off.

------------------------------------------------------------------------

## 19. Implementation sequence

  ---------------------------------------------------------------------------
  Phase                   Scope                   Exit condition
  ----------------------- ----------------------- ---------------------------
  0                       Pin Odoo edition/build, Architecture decisions
                          dependencies,           approved
                          authentication and      
                          branch policy           

  1                       Base API, request IDs,  Security foundation passes
                          error envelope,         tests
                          auth/me, branches, ACLs 

  2                       Patients, doctors,      Registration and booking
                          appointments and        UAT passes
                          availability            

  3                       Walk-ins, queue and     Reception-to-consultation
                          encounters              workflow passes

  4                       Clinical notes, vitals, Clinician sign/amend
                          diagnoses, allergies    workflow passes
                          and prescriptions       

  5                       Pharmacy and lab        Stock/lot and result
                                                  verification tests pass

  6                       Billing, payments and   Accounting reconciliation
                          refunds                 UAT passes

  7                       Documents, consent,     Privacy and access tests
                          notifications and       pass
                          portal                  

  8                       Reports, integrations,  Production readiness review
                          hardening and load      passes
                          tests                   
  ---------------------------------------------------------------------------

------------------------------------------------------------------------

## 20. Decisions required before implementation

The following must be confirmed and recorded in an architecture decision
log:

1.  Odoo 19 Community or Enterprise, and exact patch/build.
2.  Odoo hosting model: Odoo.sh or self-hosted.
3.  First-party frontend: Odoo Web Client only, or separate
    React/Next.js frontend.
4.  Authentication: Odoo session only, or approved OAuth/OIDC/token
    provider for external clients.
5.  Whether public patient booking is enabled in the first release.
6.  Branch operating model and whether branches map to separate stock
    locations, analytic dimensions or companies.
7.  Accounting configuration, tax setup, journals and payment providers.
8.  Patient identifier policy and duplicate-resolution process.
9.  Clinical terminology/catalogue standards and document retention
    policy.
10. Approved messaging, laboratory and payment integrations.

Do not treat these as implementation defaults without approval.

------------------------------------------------------------------------

## 21. Final implementation note

This API design is a complete baseline contract for the NEXVORA Odoo
architecture, but it is **not an executable API package**. Production
readiness requires implementation of the custom addons/controllers,
verification against the pinned Odoo 19 edition/build, security review,
automated tests, clinic workflow validation and deployment hardening.

The source of truth for business behavior remains the Odoo models and
supported Odoo workflows. The REST layer is a controlled interface over
those operations---not a second business-logic or data layer.
