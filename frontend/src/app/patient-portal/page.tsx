"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  Pill,
  Receipt,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CLINIC_IMAGES, FAQ_CATEGORIES } from "@/data/clinicData";

export default function PatientPortalPage() {
  const [authMode, setAuthMode] = useState<"otp" | "password">("otp");
  const [signedIn, setSignedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "appointments" | "reports" | "prescriptions" | "bills"
  >("appointments");

  const portalFaqs =
    FAQ_CATEGORIES.find((c) => c.id === "portal")?.items || [];

  return (
    <div className="bg-white">
      {/* 1. HERO */}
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
                Securely view your upcoming appointments, download released lab
                reports, access digital prescriptions, and manage clinic invoices
                from one verified portal.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#portal-signin"
                  className="rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                >
                  Sign In to Portal
                </a>
                <Link
                  href="/book-appointment"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Book New Visit
                </Link>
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

      {/* 2. 4 KEY PORTAL FEATURES */}
      <section className="bg-[#F4F7FE] py-12">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Calendar, title: "Appointments", desc: "Track pending, confirmed & past clinic visits." },
              { icon: FileText, title: "Released Lab Reports", desc: "Download pathologist-verified PDFs." },
              { icon: Pill, title: "E-Prescriptions", desc: "Clear dosage instructions & refill history." },
              { icon: Receipt, title: "Bills & Receipts", desc: "View payment status & GST receipts." },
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

      {/* 3. INTERACTIVE SIGN-IN OR DASHBOARD PREVIEW */}
      <section id="portal-signin" className="py-16">
        <div className="mx-auto max-w-5xl px-3 sm:px-4 lg:px-6">
          {!signedIn ? (
            <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#1A6BFF]">
                  <Lock className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Patient Portal Sign In
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Access records linked to your verified patient profile.
                </p>
              </div>

              <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setAuthMode("otp")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === "otp"
                      ? "bg-white text-[#1A6BFF] shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Mobile OTP
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("password")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === "password"
                      ? "bg-white text-[#1A6BFF] shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  Email & Password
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
                  {authMode === "otp" ? "Verify & Preview Portal" : "Sign In"}
                </button>
              </form>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Patient Session (Demo)
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    Welcome back, Aarav Patel (ID: NXV-PT-1042)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSignedIn(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Sign Out
                </button>
              </div>

              {/* Dashboard Tabs */}
              <div className="mt-5 flex flex-wrap gap-2">
                {(
                  [
                    { id: "appointments", label: "Appointments" },
                    { id: "reports", label: "Lab Reports" },
                    { id: "prescriptions", label: "Prescriptions" },
                    { id: "bills", label: "Bills & Receipts" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? "bg-[#1A6BFF] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="mt-6 overflow-x-auto">
                {activeTab === "appointments" && (
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 pr-4">Ref ID</th>
                        <th className="py-3 pr-4">Doctor</th>
                        <th className="py-3 pr-4">Date & Slot</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-3 pr-4 font-semibold text-[#1A6BFF]">NXV-2026-4821</td>
                        <td className="py-3 pr-4">Dr. Arjun Mehta</td>
                        <td className="py-3 pr-4">21 Dec 2026, 10:30 AM</td>
                        <td className="py-3">
                          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-[#0D9488]">
                            Confirmed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-semibold text-slate-600">NXV-2026-3910</td>
                        <td className="py-3 pr-4">Dr. Vikram Joshi (Lab)</td>
                        <td className="py-3 pr-4">10 Nov 2026, 08:30 AM</td>
                        <td className="py-3">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                            Completed
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                )}

                {activeTab === "reports" && (
                  <div className="space-y-3">
                    {[
                      { name: "Complete Blood Count (CBC) & HbA1c", date: "10 Nov 2026", status: "Released" },
                      { name: "Thyroid Profile (T3, T4, TSH)", date: "10 Nov 2026", status: "Released" },
                    ].map((r) => (
                      <div
                        key={r.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                      >
                        <div>
                          <p className="text-sm font-bold text-slate-900">{r.name}</p>
                          <p className="text-xs text-slate-500">Released on {r.date}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#1A6BFF]">
                          <Download className="h-3.5 w-3.5" />
                          PDF Ready
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "prescriptions" && (
                  <div className="rounded-xl border border-slate-200 p-4 text-sm">
                    <p className="font-bold text-slate-900">
                      Rx #PR-8821 — Dr. Arjun Mehta (10 Nov 2026)
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Vitamin D3 60,000 IU (Once weekly x 8 weeks) • Metformin 500mg (After dinner)
                    </p>
                  </div>
                )}

                {activeTab === "bills" && (
                  <div className="rounded-xl border border-slate-200 p-4 text-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">Invoice #INV-2026-994</p>
                        <p className="text-xs text-slate-500">Consultation + Lab Panel • Paid via UPI</p>
                      </div>
                      <span className="font-bold text-[#0D9488]">₹1,450 (Paid)</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. SECURITY GUARANTEES */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            Privacy & Data Security Controls
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Verified Identity Only", desc: "OTP-verified access to your own records." },
              { icon: Lock, title: "No Draft Exposure", desc: "Only doctor-released reports appear in portal." },
              { icon: Smartphone, title: "Session Protection", desc: "Automatic timeout & audit logging." },
              { icon: FileText, title: "Odoo 19 Encryption", desc: "Encrypted database & role-based permissions." },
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

      {/* 5. PORTAL FAQ */}
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Patient Portal FAQs
          </h2>
          <FaqAccordion items={portalFaqs} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
