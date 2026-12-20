"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  Bell,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  HeartPulse,
  LayoutDashboard,
  Lock,
  LogOut,
  Pill,
  Plus,
  Printer,
  Receipt,
  ShieldCheck,
  Smartphone,
  User,
  X,
} from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CLINIC_IMAGES, FAQ_CATEGORIES } from "@/data/clinicData";

type PortalTab =
  | "overview"
  | "appointments"
  | "reports"
  | "prescriptions"
  | "records"
  | "bills"
  | "profile";

type AppointmentItem = {
  id: string;
  doctor: string;
  dept: string;
  date: string;
  slot: string;
  type: string;
  room: string;
  status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
  reason: string;
};

type LabReportItem = {
  id: string;
  name: string;
  date: string;
  doctor: string;
  status: "Released" | "Processing";
  summary: string;
  markers: { test: string; result: string; ref: string; flag: "NORMAL" | "HIGH" | "OPTIMAL" }[];
};

type PrescriptionItem = {
  id: string;
  date: string;
  doctor: string;
  dept: string;
  diagnosis: string;
  followUp: string;
  medicines: {
    name: string;
    generic: string;
    dosage: string;
    frequency: string;
    duration: string;
    food: string;
  }[];
};

type InvoiceItem = {
  id: string;
  date: string;
  title: string;
  method: string;
  amount: number;
  status: "Paid" | "Pending";
};

function printSlip(title: string, bodyHtml: string) {
  const win = window.open("", "_blank", "width=840,height=720");
  if (!win) return;
  win.document.write(`<!doctype html>
<html>
<head>
  <title>${title} — NEXVORA General Clinic</title>
  <style>
    body { font-family: Inter, system-ui, -apple-system, sans-serif; color: #0f172a; margin: 28px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1a6bff; padding-bottom: 12px; margin-bottom: 18px; }
    .brand { font-size: 18px; font-weight: 800; color: #1a6bff; }
    .sub { font-size: 11px; color: #64748b; }
    .footer { margin-top: 28px; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 11px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">NEXVORA GENERAL CLINIC</div>
      <div class="sub">Patient Portal Verified Document • Navrangpura, Ahmedabad</div>
    </div>
    <div style="text-align:right;font-size:12px;font-weight:700;">${title}</div>
  </div>
  ${bodyHtml}
  <div class="footer">Generated securely from NEXVORA Patient Portal • For clinical queries call +91 79 4000 8900</div>
</body>
</html>`);
  win.document.close();
  win.focus();
  win.print();
}

const INITIAL_APPOINTMENTS: AppointmentItem[] = [
  {
    id: "APT-2026-4821",
    doctor: "Dr. Arjun Mehta",
    dept: "General Medicine",
    date: "21 Dec 2026",
    slot: "10:30 AM",
    type: "Follow-up",
    room: "Room 101",
    status: "Confirmed",
    reason: "BP & HbA1c quarterly review",
  },
  {
    id: "APT-2026-4902",
    doctor: "Dr. Neha Patel",
    dept: "Preventive Care",
    date: "28 Dec 2026",
    slot: "11:15 AM",
    type: "Consultation",
    room: "Room 104",
    status: "Pending",
    reason: "Annual wellness checkup",
  },
  {
    id: "APT-2026-3910",
    doctor: "Dr. Vikram Joshi",
    dept: "Diagnostics & Lab",
    date: "10 Nov 2026",
    slot: "08:30 AM",
    type: "Lab Visit",
    room: "Phlebotomy Bay 2",
    status: "Completed",
    reason: "Fasting blood glucose & lipid panel",
  },
];

const INITIAL_REPORTS: LabReportItem[] = [
  {
    id: "LAB-2026-8821",
    name: "Complete Blood Count (CBC) & HbA1c",
    date: "10 Nov 2026",
    doctor: "Dr. Arjun Mehta",
    status: "Released",
    summary: "HbA1c mildly elevated at 6.4%; CBC parameters within normal physiological range.",
    markers: [
      { test: "Hemoglobin", result: "14.2 g/dL", ref: "13.0–17.0 g/dL", flag: "NORMAL" },
      { test: "WBC Count", result: "6,800 /µL", ref: "4,000–11,000 /µL", flag: "NORMAL" },
      { test: "HbA1c", result: "6.4 %", ref: "< 5.7 %", flag: "HIGH" },
      { test: "Platelet Count", result: "2.4 Lakh/µL", ref: "1.5–4.5 Lakh/µL", flag: "OPTIMAL" },
    ],
  },
  {
    id: "LAB-2026-8822",
    name: "Thyroid Profile (T3, T4, TSH)",
    date: "10 Nov 2026",
    doctor: "Dr. Arjun Mehta",
    status: "Released",
    summary: "Euthyroid status. All thyroid biomarkers are within reference limits.",
    markers: [
      { test: "Total T3", result: "112 ng/dL", ref: "80–200 ng/dL", flag: "NORMAL" },
      { test: "Total T4", result: "7.8 µg/dL", ref: "4.5–12.0 µg/dL", flag: "NORMAL" },
      { test: "TSH (Ultrasensitive)", result: "2.4 mIU/L", ref: "0.4–4.2 mIU/L", flag: "OPTIMAL" },
    ],
  },
];

const INITIAL_PRESCRIPTIONS: PrescriptionItem[] = [
  {
    id: "RX-2026-8821",
    date: "10 Nov 2026",
    doctor: "Dr. Arjun Mehta, MD",
    dept: "General Medicine",
    diagnosis: "Pre-diabetes & Vitamin D Insufficiency",
    followUp: "21 Dec 2026",
    medicines: [
      {
        name: "Metformin 500mg Tablet",
        generic: "Metformin Hydrochloride",
        dosage: "1 Tablet",
        frequency: "0-0-1 (Night)",
        duration: "30 Days",
        food: "After Dinner",
      },
      {
        name: "Vitamin D3 60,000 IU Capsule",
        generic: "Cholecalciferol",
        dosage: "1 Capsule",
        frequency: "Once Weekly (Sunday)",
        duration: "8 Weeks",
        food: "After Breakfast with Milk",
      },
    ],
  },
];

const INITIAL_INVOICES: InvoiceItem[] = [
  {
    id: "INV-2026-1048",
    date: "20 Dec 2026",
    title: "Follow-up Consultation Booking Fee — Dr. Arjun Mehta",
    method: "Pending Payment",
    amount: 700,
    status: "Pending",
  },
  {
    id: "INV-2026-0994",
    date: "10 Nov 2026",
    title: "Consultation + CBC, HbA1c & Thyroid Panel",
    method: "UPI (GPay •••• 4821)",
    amount: 1450,
    status: "Paid",
  },
];

export default function PatientPortalPage() {
  const [authMode, setAuthMode] = useState<"otp" | "password">("otp");
  const [signedIn, setSignedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<PortalTab>("overview");

  // Portal Data States
  const [appointments, setAppointments] = useState<AppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [reports] = useState<LabReportItem[]>(INITIAL_REPORTS);
  const [prescriptions] = useState<PrescriptionItem[]>(INITIAL_PRESCRIPTIONS);
  const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);

  // Patient Profile State
  const [profile, setProfile] = useState({
    uhid: "NXV-PT-1042",
    fullName: "Aarav Patel",
    dob: "1994-05-14",
    gender: "Male",
    bloodGroup: "B+",
    phone: "+91 98765 43210",
    email: "aarav.patel@example.com",
    address: "402, Shivalik Heights, Navrangpura",
    city: "Ahmedabad",
    state: "Gujarat",
    emergencyContact: "Meera Patel (+91 98765 11223)",
    allergies: "Penicillin, Sulfa Drugs",
    conditions: "Borderline Pre-diabetes, Mild Vitamin D Deficiency",
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Modals
  const [bookOpen, setBookOpen] = useState(false);
  const [newDoc, setNewDoc] = useState("Dr. Arjun Mehta");
  const [newDept, setNewDept] = useState("General Medicine");
  const [newDate, setNewDate] = useState("2026-12-26");
  const [newSlot, setNewSlot] = useState("10:00 AM");
  const [newReason, setNewReason] = useState("");

  const [selectedReport, setSelectedReport] = useState<LabReportItem | null>(null);
  const [payInvoice, setPayInvoice] = useState<InvoiceItem | null>(null);
  const [payMethod, setPayMethod] = useState("UPI (GPay / PhonePe)");

  const portalFaqs = FAQ_CATEGORIES.find((c) => c.id === "portal")?.items || [];

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const created: AppointmentItem = {
      id: `APT-2026-${4910 + appointments.length}`,
      doctor: newDoc,
      dept: newDept,
      date: newDate,
      slot: newSlot,
      type: "Consultation",
      room: newDoc.includes("Arjun") ? "Room 101" : "Room 102",
      status: "Confirmed",
      reason: newReason || "General Consultation",
    };
    setAppointments((prev) => [created, ...prev]);
    setBookOpen(false);
    setNewReason("");
    setActiveTab("appointments");
  };

  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payInvoice) return;
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === payInvoice.id
          ? { ...inv, status: "Paid", method: payMethod }
          : inv
      )
    );
    setPayInvoice(null);
  };

  const pendingAmount = invoices
    .filter((i) => i.status === "Pending")
    .reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="bg-white">
      {/* 1. HERO (Shown when signed out, compact when signed in) */}
      {!signedIn && (
        <>
          <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-12 lg:py-16">
            <AuroraBackground variant="light" />
            <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                    NEXVORA Patient Portal
                  </span>
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    <BlurText text="Your Health Records," />{" "}
                    <GradientText>Anytime, Anywhere</GradientText>
                  </h1>
                  <p className="text-base leading-relaxed text-slate-600">
                    Securely manage your clinic appointments, download pathologist-verified lab reports, view digital prescriptions, track vitals, and pay invoices from one unified patient portal.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="#portal-signin"
                      className="rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                    >
                      Sign In to Portal
                    </a>
                    <button
                      type="button"
                      onClick={() => setSignedIn(true)}
                      className="rounded-xl border border-[#0D9488] bg-teal-50 px-6 py-3 text-sm font-semibold text-[#0D9488] hover:bg-teal-100/70"
                    >
                      Open Live Demo Portal
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                    <img
                      src={CLINIC_IMAGES.heroConsultation}
                      alt="Patient reviewing digital records"
                      className="h-[300px] w-full rounded-2xl object-cover sm:h-[340px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#F4F7FE] py-12">
            <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: Calendar, title: "Appointments & Queue", desc: "Book, reschedule or cancel clinic visits anytime." },
                  { icon: FileText, title: "Released Lab Reports", desc: "View biomarkers & download NABL-verified PDFs." },
                  { icon: Pill, title: "E-Prescriptions", desc: "Clear dosage timings, food instructions & refills." },
                  { icon: Receipt, title: "Bills & Online Pay", desc: "Pay pending invoices & download GST receipts." },
                ].map((f) => (
                  <SpotlightCard key={f.title} className="p-5">
                    <f.icon className="mb-3 h-6 w-6 text-[#1A6BFF]" />
                    <h3 className="text-sm font-bold text-slate-900">{f.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{f.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 2. SIGN IN OR FULL INTERACTIVE PATIENT PORTAL */}
      <section id="portal-signin" className={signedIn ? "bg-[#F4F7FE] py-8 min-h-[75vh]" : "py-16"}>
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          {!signedIn ? (
            <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#1A6BFF]">
                  <Lock className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Patient Portal Sign In</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Access records linked to your verified NEXVORA patient profile.
                </p>
              </div>

              <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setAuthMode("otp")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === "otp" ? "bg-white text-[#1A6BFF] shadow-sm" : "text-slate-600"
                  }`}
                >
                  Mobile OTP
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("password")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === "password" ? "bg-white text-[#1A6BFF] shadow-sm" : "text-slate-600"
                  }`}
                >
                  Email &amp; Password
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSignedIn(true);
                }}
                className="space-y-4"
              >
                {authMode === "otp" ? (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Registered Mobile Number
                    </label>
                    <input
                      required
                      type="tel"
                      defaultValue="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        defaultValue="aarav.patel@example.com"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Password
                      </label>
                      <input
                        required
                        type="password"
                        defaultValue="••••••••"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                      />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#1A6BFF] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                >
                  {authMode === "otp" ? "Verify & Open Patient Portal" : "Sign In to Portal"}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Patient Top Header Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1A6BFF] to-[#0D9488] text-lg font-extrabold text-white shadow-md">
                      {profile.fullName
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-xl font-extrabold text-slate-900">{profile.fullName}</h1>
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#1A6BFF]">
                          {profile.uhid}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-[#0D9488]">
                          <CheckCircle2 className="h-3 w-3" /> Verified Patient
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {profile.gender} • Blood Group: <strong className="text-red-600">{profile.bloodGroup}</strong> • {profile.phone} • Primary Doctor: Dr. Arjun Mehta
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
                      <AlertTriangle className="h-3.5 w-3.5" /> Allergy: {profile.allergies}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBookOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
                    >
                      <Plus className="h-3.5 w-3.5" /> Book Appointment
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignedIn(false)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Sign Out
                    </button>
                  </div>
                </div>
              </div>

              {/* Main Portal Layout: Sidebar + Content */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <aside className="lg:col-span-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <nav className="space-y-1">
                      {(
                        [
                          { id: "overview", label: "Health Overview", icon: LayoutDashboard },
                          { id: "appointments", label: `My Appointments (${appointments.length})`, icon: Calendar },
                          { id: "reports", label: `Lab Reports (${reports.length})`, icon: FileText },
                          { id: "prescriptions", label: `E-Prescriptions (${prescriptions.length})`, icon: Pill },
                          { id: "records", label: "Medical History & Vitals", icon: HeartPulse },
                          { id: "bills", label: `Billing & Payments`, icon: Receipt },
                          { id: "profile", label: "Profile & Settings", icon: User },
                        ] as const
                      ).map((item) => {
                        const active = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveTab(item.id)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                              active
                                ? "bg-[#1A6BFF] text-white shadow-sm"
                                : "text-slate-700 hover:bg-[#F4F7FE]"
                            }`}
                          >
                            <item.icon className="h-4 w-4 shrink-0" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                </aside>

                <div className="space-y-6 lg:col-span-9">
                  {/* OVERVIEW TAB */}
                  {activeTab === "overview" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-[11px] font-bold uppercase text-slate-500">Upcoming Visits</p>
                          <p className="mt-1 text-2xl font-extrabold text-[#1A6BFF]">
                            {appointments.filter((a) => a.status === "Confirmed" || a.status === "Pending").length}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">Next: 21 Dec, 10:30 AM</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-[11px] font-bold uppercase text-slate-500">Released Lab Reports</p>
                          <p className="mt-1 text-2xl font-extrabold text-[#0D9488]">{reports.length}</p>
                          <p className="mt-1 text-xs text-slate-500">All verified by pathologist</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-[11px] font-bold uppercase text-slate-500">Active Prescriptions</p>
                          <p className="mt-1 text-2xl font-extrabold text-slate-900">{prescriptions.length}</p>
                          <p className="mt-1 text-xs text-slate-500">2 active medications</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-[11px] font-bold uppercase text-slate-500">Pending Dues</p>
                          <p className={`mt-1 text-2xl font-extrabold ${pendingAmount > 0 ? "text-red-600" : "text-[#0D9488]"}`}>
                            ₹{pendingAmount.toLocaleString("en-IN")}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {pendingAmount > 0 ? "1 invoice awaiting payment" : "All invoices settled"}
                          </p>
                        </div>
                      </div>

                      {/* Latest Vitals Strip */}
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-3 flex items-center justify-between">
                          <h2 className="text-sm font-bold text-slate-900">Latest Recorded Vitals (10 Nov 2026)</h2>
                          <span className="text-xs font-semibold text-[#0D9488]">Recorded by Nurse Kavita</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                          {[
                            { k: "Blood Pressure", v: "124/82", u: "mmHg" },
                            { k: "Pulse Rate", v: "74", u: "bpm" },
                            { k: "Temperature", v: "98.4", u: "°F" },
                            { k: "SpO2", v: "99%", u: "Room Air" },
                            { k: "Weight", v: "72.0", u: "kg" },
                            { k: "BMI", v: "23.8", u: "Normal" },
                          ].map((v) => (
                            <div key={v.k} className="rounded-xl bg-[#F4F7FE] p-3 text-center">
                              <p className="text-[10px] font-semibold text-slate-500">{v.k}</p>
                              <p className="mt-0.5 text-base font-extrabold text-slate-900">{v.v}</p>
                              <p className="text-[10px] text-slate-400">{v.u}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Notifications & Quick Actions */}
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                            <Bell className="h-4 w-4 text-[#1A6BFF]" /> Recent Clinic Notifications
                          </h3>
                          <ul className="space-y-2.5 text-xs">
                            <li className="rounded-xl bg-blue-50/70 p-3 text-slate-700">
                              <strong className="text-[#1A6BFF]">Appointment Confirmed:</strong> Dr. Arjun Mehta on 21 Dec 2026 at 10:30 AM (Room 101).
                            </li>
                            <li className="rounded-xl bg-teal-50/70 p-3 text-slate-700">
                              <strong className="text-[#0D9488]">Lab Report Released:</strong> CBC, HbA1c &amp; Thyroid Profile PDF ready for download.
                            </li>
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                            <Activity className="h-4 w-4 text-[#0D9488]" /> Quick Actions
                          </h3>
                          <div className="grid grid-cols-2 gap-2.5 text-xs">
                            <button
                              type="button"
                              onClick={() => setBookOpen(true)}
                              className="rounded-xl border border-slate-200 p-3 text-left font-semibold text-slate-800 hover:border-[#1A6BFF] hover:bg-blue-50/40"
                            >
                              + Book Doctor Visit
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab("reports")}
                              className="rounded-xl border border-slate-200 p-3 text-left font-semibold text-slate-800 hover:border-[#1A6BFF] hover:bg-blue-50/40"
                            >
                              Download Lab Reports
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab("prescriptions")}
                              className="rounded-xl border border-slate-200 p-3 text-left font-semibold text-slate-800 hover:border-[#1A6BFF] hover:bg-blue-50/40"
                            >
                              View Active Rx
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab("bills")}
                              className="rounded-xl border border-slate-200 p-3 text-left font-semibold text-slate-800 hover:border-[#1A6BFF] hover:bg-blue-50/40"
                            >
                              Pay Clinic Invoice
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* APPOINTMENTS TAB */}
                  {activeTab === "appointments" && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="text-base font-bold text-slate-900">My Appointments</h2>
                          <p className="text-xs text-slate-500">Manage upcoming consultations and view visit history</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBookOpen(true)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
                        >
                          <Plus className="h-3.5 w-3.5" /> Book New Appointment
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                            <tr>
                              <th className="py-3 pr-3">Ref ID</th>
                              <th className="py-3 pr-3">Doctor &amp; Dept</th>
                              <th className="py-3 pr-3">Date &amp; Slot</th>
                              <th className="py-3 pr-3">Reason</th>
                              <th className="py-3 pr-3">Status</th>
                              <th className="py-3">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {appointments.map((apt) => (
                              <tr key={apt.id} className="hover:bg-slate-50">
                                <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{apt.id}</td>
                                <td className="py-3 pr-3">
                                  <p className="font-bold text-slate-900">{apt.doctor}</p>
                                  <p className="text-[11px] text-slate-500">{apt.dept} • {apt.room}</p>
                                </td>
                                <td className="py-3 pr-3">
                                  <p className="font-semibold">{apt.date}</p>
                                  <p className="text-[11px] text-slate-500">{apt.slot} ({apt.type})</p>
                                </td>
                                <td className="py-3 pr-3 text-slate-600">{apt.reason}</td>
                                <td className="py-3 pr-3">
                                  <span
                                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                      apt.status === "Confirmed"
                                        ? "bg-teal-50 text-[#0D9488]"
                                        : apt.status === "Pending"
                                        ? "bg-amber-50 text-amber-700"
                                        : apt.status === "Cancelled"
                                        ? "bg-red-50 text-red-600"
                                        : "bg-slate-100 text-slate-600"
                                    }`}
                                  >
                                    {apt.status}
                                  </span>
                                </td>
                                <td className="py-3">
                                  {(apt.status === "Confirmed" || apt.status === "Pending") && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setAppointments((prev) =>
                                          prev.map((x) =>
                                            x.id === apt.id ? { ...x, status: "Cancelled" } : x
                                          )
                                        )
                                      }
                                      className="rounded-lg border border-red-200 px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                                    >
                                      Cancel
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* LAB REPORTS TAB */}
                  {activeTab === "reports" && (
                    <div className="space-y-4">
                      {reports.map((rep) => (
                        <div key={rep.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="text-xs font-bold text-[#1A6BFF]">{rep.id}</span>
                              <h3 className="text-base font-bold text-slate-900">{rep.name}</h3>
                              <p className="text-xs text-slate-500">
                                Ordered by {rep.doctor} • Released on {rep.date}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedReport(rep)}
                                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                              >
                                View Biomarkers
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  printSlip(
                                    `LAB REPORT — ${rep.id}`,
                                    `<div style="font-size:12px;line-height:1.6;">
                                      <p><strong>Patient:</strong> ${profile.fullName} (${profile.uhid}) • ${profile.gender} • Blood: ${profile.bloodGroup}</p>
                                      <p><strong>Investigation:</strong> ${rep.name} • <strong>Date:</strong> ${rep.date}</p>
                                      <table style="width:100%;border-collapse:collapse;margin-top:12px;">
                                        <thead><tr style="border-bottom:1px solid #cbd5e1;text-align:left;"><th style="padding:6px 0;">Test</th><th>Result</th><th>Reference</th><th>Flag</th></tr></thead>
                                        <tbody>
                                          ${rep.markers
                                            .map(
                                              (m) =>
                                                `<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:6px 0;">${m.test}</td><td><strong>${m.result}</strong></td><td>${m.ref}</td><td>${m.flag}</td></tr>`
                                            )
                                            .join("")}
                                        </tbody>
                                      </table>
                                      <p style="margin-top:14px;"><strong>Clinical Summary:</strong> ${rep.summary}</p>
                                    </div>`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
                              >
                                <Download className="h-3.5 w-3.5" /> Print / Save PDF
                              </button>
                            </div>
                          </div>
                          <p className="mt-3 rounded-xl bg-[#F4F7FE] p-3 text-xs text-slate-700">
                            <strong>Pathologist Note:</strong> {rep.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* PRESCRIPTIONS TAB */}
                  {activeTab === "prescriptions" && (
                    <div className="space-y-4">
                      {prescriptions.map((rx) => (
                        <div key={rx.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                            <div>
                              <span className="text-xs font-bold text-[#1A6BFF]">{rx.id}</span>
                              <h3 className="text-base font-bold text-slate-900">
                                {rx.doctor} ({rx.dept})
                              </h3>
                              <p className="text-xs text-slate-500">
                                Issued: {rx.date} • Diagnosis: {rx.diagnosis} • Follow-up: {rx.followUp}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                printSlip(
                                  `E-PRESCRIPTION — ${rx.id}`,
                                  `<div style="font-size:12px;line-height:1.6;">
                                    <p><strong>Patient:</strong> ${profile.fullName} (${profile.uhid}) • <strong>Allergies:</strong> ${profile.allergies}</p>
                                    <p><strong>Doctor:</strong> ${rx.doctor} (${rx.dept}) • <strong>Diagnosis:</strong> ${rx.diagnosis}</p>
                                    <table style="width:100%;border-collapse:collapse;margin-top:12px;">
                                      <thead><tr style="border-bottom:1px solid #cbd5e1;text-align:left;"><th style="padding:6px 0;">Medicine</th><th>Dosage &amp; Frequency</th><th>Duration &amp; Food</th></tr></thead>
                                      <tbody>
                                        ${rx.medicines
                                          .map(
                                            (m, i) =>
                                              `<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:6px 0;"><strong>${i + 1}. ${m.name}</strong><br/><span style="font-size:11px;color:#64748b;">${m.generic}</span></td><td>${m.dosage} • ${m.frequency}</td><td>${m.duration} (${m.food})</td></tr>`
                                          )
                                          .join("")}
                                      </tbody>
                                    </table>
                                    <p style="margin-top:14px;"><strong>Follow-Up Date:</strong> ${rx.followUp}</p>
                                  </div>`
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D9488]"
                            >
                              <Printer className="h-3.5 w-3.5" /> Print Rx Slip
                            </button>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                            {rx.medicines.map((m) => (
                              <div key={m.name} className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-3.5 text-xs">
                                <p className="font-bold text-slate-900">{m.name}</p>
                                <p className="text-[11px] text-slate-500">Generic: {m.generic}</p>
                                <p className="mt-2 font-semibold text-[#1A6BFF]">
                                  {m.dosage} • {m.frequency}
                                </p>
                                <p className="text-slate-600">
                                  Duration: {m.duration} • {m.food}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* MEDICAL RECORDS & VITALS TAB */}
                  {activeTab === "records" && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
                      <h2 className="text-base font-bold text-slate-900">Electronic Medical Summary</h2>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
                        <div className="rounded-xl border border-red-200 bg-red-50/50 p-4">
                          <p className="font-bold text-red-700">Known Allergies</p>
                          <p className="mt-1 text-slate-700">{profile.allergies}</p>
                        </div>
                        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                          <p className="font-bold text-[#1A6BFF]">Existing Conditions</p>
                          <p className="mt-1 text-slate-700">{profile.conditions}</p>
                        </div>
                        <div className="rounded-xl border border-slate-200 p-4">
                          <p className="font-bold text-slate-900">Surgical History</p>
                          <p className="mt-1 text-slate-600">Appendectomy (2016) — No post-op complications</p>
                        </div>
                        <div className="rounded-xl border border-slate-200 p-4">
                          <p className="font-bold text-slate-900">Immunization / Vaccination</p>
                          <p className="mt-1 text-slate-600">COVID-19 (3 Doses), Tetanus Toxoid (2023), Influenza (2025)</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BILLING & PAYMENTS TAB */}
                  {activeTab === "bills" && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <h2 className="mb-4 text-base font-bold text-slate-900">Clinic Invoices &amp; Payment History</h2>
                      <div className="space-y-3">
                        {invoices.map((inv) => (
                          <div
                            key={inv.id}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 text-xs"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[#1A6BFF]">{inv.id}</span>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                    inv.status === "Paid"
                                      ? "bg-teal-50 text-[#0D9488]"
                                      : "bg-red-50 text-red-600"
                                  }`}
                                >
                                  {inv.status}
                                </span>
                              </div>
                              <p className="mt-1 font-bold text-slate-900">{inv.title}</p>
                              <p className="text-slate-500">
                                Date: {inv.date} • Method: {inv.method}
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-base font-extrabold text-slate-900">
                                ₹{inv.amount.toLocaleString("en-IN")}
                              </span>
                              {inv.status === "Pending" ? (
                                <button
                                  type="button"
                                  onClick={() => setPayInvoice(inv)}
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 font-semibold text-white hover:bg-[#0F52BA]"
                                >
                                  <CreditCard className="h-3.5 w-3.5" /> Pay Now
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    printSlip(
                                      `PAYMENT RECEIPT — ${inv.id}`,
                                      `<div style="font-size:12px;line-height:1.7;">
                                        <p><strong>Patient:</strong> ${profile.fullName} (${profile.uhid})</p>
                                        <p><strong>Invoice No:</strong> ${inv.id} • <strong>Date:</strong> ${inv.date}</p>
                                        <p><strong>Description:</strong> ${inv.title}</p>
                                        <p><strong>Payment Mode:</strong> ${inv.method}</p>
                                        <p style="font-size:16px;font-weight:800;color:#0D9488;margin-top:12px;">Amount Paid: ₹${inv.amount.toLocaleString("en-IN")} (PAID)</p>
                                      </div>`
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                  <Printer className="h-3.5 w-3.5" /> Receipt
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PROFILE TAB */}
                  {activeTab === "profile" && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <h2 className="mb-4 text-base font-bold text-slate-900">Patient Profile &amp; Emergency Details</h2>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setProfileSaved(true);
                          setTimeout(() => setProfileSaved(false), 3000);
                        }}
                        className="grid grid-cols-1 gap-3.5 text-xs sm:grid-cols-2"
                      >
                        <div>
                          <label className="mb-1 block font-semibold text-slate-700">Full Name</label>
                          <input
                            type="text"
                            value={profile.fullName}
                            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-slate-700">Mobile Number</label>
                          <input
                            type="tel"
                            value={profile.phone}
                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-slate-700">Email Address</label>
                          <input
                            type="email"
                            value={profile.email}
                            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block font-semibold text-slate-700">Emergency Contact</label>
                          <input
                            type="text"
                            value={profile.emergencyContact}
                            onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1 block font-semibold text-slate-700">Residential Address</label>
                          <input
                            type="text"
                            value={profile.address}
                            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                          />
                        </div>
                        <div className="sm:col-span-2 flex items-center gap-3 pt-2">
                          <button
                            type="submit"
                            className="rounded-xl bg-[#1A6BFF] px-5 py-2.5 font-semibold text-white hover:bg-[#0F52BA]"
                          >
                            Save Profile Changes
                          </button>
                          {profileSaved && (
                            <span className="text-xs font-semibold text-[#0D9488]">
                              ✓ Profile updated successfully
                            </span>
                          )}
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Book Appointment Modal */}
      {bookOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Book Clinic Appointment</h3>
              <button type="button" onClick={() => setBookOpen(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleBookAppointment} className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Select Doctor</label>
                <select
                  value={newDoc}
                  onChange={(e) => setNewDoc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                >
                  <option>Dr. Arjun Mehta</option>
                  <option>Dr. Neha Patel</option>
                  <option>Dr. Vikram Joshi</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Department</label>
                <select
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                >
                  <option>General Medicine</option>
                  <option>Pediatrics</option>
                  <option>Cardiology</option>
                  <option>Preventive Care</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Preferred Date</label>
                  <input
                    required
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Time Slot</label>
                  <select
                    value={newSlot}
                    onChange={(e) => setNewSlot(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                  >
                    <option>09:30 AM</option>
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>04:30 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Reason for Visit</label>
                <textarea
                  rows={2}
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  placeholder="Describe symptoms or follow-up purpose..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#1A6BFF] py-2.5 font-semibold text-white hover:bg-[#0F52BA]"
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Lab Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">{selectedReport.name}</h3>
                <p className="text-xs text-slate-500">{selectedReport.id} • {selectedReport.date}</p>
              </div>
              <button type="button" onClick={() => setSelectedReport(null)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2">Biomarker</th>
                  <th className="py-2">Result</th>
                  <th className="py-2">Ref Range</th>
                  <th className="py-2">Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {selectedReport.markers.map((m) => (
                  <tr key={m.test}>
                    <td className="py-2.5 font-semibold">{m.test}</td>
                    <td className="py-2.5 font-bold">{m.result}</td>
                    <td className="py-2.5 text-slate-500">{m.ref}</td>
                    <td className="py-2.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          m.flag === "HIGH"
                            ? "bg-red-50 text-red-600"
                            : "bg-teal-50 text-[#0D9488]"
                        }`}
                      >
                        {m.flag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pay Invoice Modal */}
      {payInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Pay Invoice {payInvoice.id}</h3>
              <button type="button" onClick={() => setPayInvoice(null)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handlePayNow} className="space-y-4 text-xs">
              <div className="rounded-xl bg-[#F4F7FE] p-4">
                <p className="text-slate-500">{payInvoice.title}</p>
                <p className="mt-1 text-2xl font-extrabold text-[#1A6BFF]">
                  ₹{payInvoice.amount.toLocaleString("en-IN")}
                </p>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Select Payment Method</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5"
                >
                  <option>UPI (GPay / PhonePe)</option>
                  <option>Debit / Credit Card</option>
                  <option>NetBanking</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0F766E] py-3 font-bold text-white hover:bg-[#0D9488]"
              >
                Confirm &amp; Pay ₹{payInvoice.amount.toLocaleString("en-IN")}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. SECURITY & FAQ (shown below when signed out) */}
      {!signedIn && (
        <>
          <section className="bg-[#F4F7FE] py-14">
            <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
              <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
                Privacy &amp; Data Security Controls
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: ShieldCheck, title: "Verified Identity Only", desc: "OTP-verified access to your own records." },
                  { icon: Lock, title: "No Draft Exposure", desc: "Only doctor-released reports appear in portal." },
                  { icon: Smartphone, title: "Session Protection", desc: "Automatic timeout & audit logging." },
                  { icon: FileText, title: "Encrypted Records", desc: "Role-based permissions & audit trail." },
                ].map((s) => (
                  <SpotlightCard key={s.title} className="p-5">
                    <s.icon className="mb-3 h-6 w-6 text-[#0D9488]" />
                    <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{s.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          <section className="py-14">
            <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
              <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
                Patient Portal FAQs
              </h2>
              <FaqAccordion items={portalFaqs} />
            </div>
          </section>

          <CtaBanner />
        </>
      )}
    </div>
  );
}
