import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ErpLayout } from "./components/ErpLayout";
import {
  ForgotPasswordPage,
  LoginPage,
  OtpVerificationPage,
  ResetPasswordPage,
  TwoFactorPage,
} from "./pages/auth/AuthPages";
import { DashboardPage } from "./pages/DashboardPage";
import { PatientsPage } from "./pages/PatientsPage";
import { AppointmentsPage } from "./pages/AppointmentsPage";
import { QueuePage } from "./pages/QueuePage";
import { DoctorsStaffPage } from "./pages/DoctorsStaffPage";
import { ConsultationsPage } from "./pages/ConsultationsPage";
import { PrescriptionsPage } from "./pages/PrescriptionsPage";
import { PharmacyPage } from "./pages/PharmacyPage";
import { LaboratoryPage } from "./pages/LaboratoryPage";
import { SuppliersPage } from "./pages/SuppliersPage";
import { BillingPage } from "./pages/BillingPage";
import { ExpensesPage } from "./pages/ExpensesPage";
import { ReportsPage } from "./pages/ReportsPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { PatientPortalPage } from "./pages/PatientPortalPage";
import { WebsiteManagementPage } from "./pages/WebsiteManagementPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AuditSecurityPage } from "./pages/AuditSecurityPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Flow */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/otp-verification" element={<OtpVerificationPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/two-factor" element={<TwoFactorPage />} />

        {/* 19 ERP Modules */}
        <Route element={<ErpLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/queue" element={<QueuePage />} />
          <Route path="/doctors-staff" element={<DoctorsStaffPage />} />
          <Route path="/consultations" element={<ConsultationsPage />} />
          <Route path="/prescriptions" element={<PrescriptionsPage />} />
          <Route path="/pharmacy" element={<PharmacyPage />} />
          <Route path="/laboratory" element={<LaboratoryPage />} />
          <Route path="/suppliers" element={<SuppliersPage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/expenses" element={<ExpensesPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/patient-portal" element={<PatientPortalPage />} />
          <Route path="/website-management" element={<WebsiteManagementPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/audit-security" element={<AuditSecurityPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
