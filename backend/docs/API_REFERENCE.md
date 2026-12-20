# NEXVORA API Reference (`/api/v1`)

| Module | Method & Path | Permission |
|---|---|---|
| Health | `GET /health/live`, `GET /health/ready` | Public |
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/forgot-password`, `POST /auth/verify-otp`, `POST /auth/reset-password` | Public |
| Auth | `POST /auth/change-password`, `GET /auth/me`, `GET /auth/sessions`, `DELETE /auth/sessions/:id` | Authenticated |
| Users & Roles | `GET /users`, `PATCH /users/:id/status`, `GET /roles`, `POST /roles/:id/permissions` | `users.*`, `roles.*` |
| Patients | `POST /patients`, `GET /patients`, `GET /patients/:id`, `PATCH /patients/:id`, `DELETE /patients/:id` | `patients.*` |
| Doctors & Staff | `GET /doctors`, `GET /doctors/:id`, `PATCH /doctors/:id/status`, `POST /doctors/:id/leaves`, `GET /staff` | Public / `doctors.*` / `staff.*` |
| Appointments & Queue | `POST /appointments`, `POST /appointments/public-request`, `GET /appointments`, `PATCH /appointments/:id/status`, `GET /queue`, `POST /queue/tokens`, `PATCH /queue/tokens/:id/status` | `appointments.*`, `queue.*` |
| Consultations & Rx | `GET /consultations`, `POST /consultations`, `PATCH /consultations/:id/sign`, `POST /consultations/:id/vitals`, `GET /prescriptions`, `POST /prescriptions` | `consultations.*`, `prescriptions.*` |
| Pharmacy & Suppliers | `GET /pharmacy/medicines`, `POST /pharmacy/medicines`, `POST /pharmacy/dispense`, `GET /suppliers`, `GET /suppliers/purchase-orders`, `POST /suppliers/purchase-orders/:id/receive` | `pharmacy.*`, `suppliers.*` |
| Laboratory | `GET /laboratory/tests`, `GET /laboratory/orders`, `POST /laboratory/orders`, `POST /laboratory/orders/:id/results`, `PATCH /laboratory/orders/:id/verify-release` | `laboratory.*` |
| Billing & Expenses | `GET /billing/invoices`, `POST /billing/invoices`, `POST /billing/payments`, `POST /billing/webhooks/razorpay`, `POST /billing/refunds`, `GET /expenses`, `POST /expenses`, `PATCH /expenses/:id/approve` | `billing.*`, `payments.*`, `expenses.*` |
| Notifications & Support | `GET /notifications`, `POST /notifications`, `PATCH /notifications/:id/read`, `GET /support/tickets`, `POST /support/tickets`, `GET /documents` | `notifications.*`, `support.*`, `documents.*` |
| Dashboard, Reports, Settings, Website | `GET /dashboard/overview`, `GET /reports/summary`, `GET /settings`, `PATCH /settings`, `GET /website/pages`, `POST /website/inquiries`, `GET /website/inquiries`, `PATCH /website/pages/:slug` | Role-based / Public |
| Audit Logs | `GET /audit-logs` | `audit-logs.read` |
