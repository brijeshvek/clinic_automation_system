import { useState } from "react";
import { CheckCircle2, Cloud, KeyRound, Settings as SettingsIcon, ShieldCheck, Users } from "lucide-react";
import { KpiCard, PageHeader, SectionCard, StatusBadge } from "../components/ErpUi";

export function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [enforce2fa, setEnforce2fa] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Manage clinic operational parameters, staff access roles, compliance policies, API integrations, and multi-branch infrastructure."
        actions={
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
          >
            {saved ? "✓ All Changes Saved" : "Save All Changes"}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="CONFIG CATEGORIES" value="25 Modules" subtext="All operational" icon={SettingsIcon} accent="blue" />
        <KpiCard label="ACTIVE STAFF USERS" value="42 Accounts" subtext="7 clinical & admin roles" icon={Users} accent="teal" />
        <KpiCard label="SYSTEM MODULES" value="12 / 12" badge="Active" subtext="OPD, Lab, Rx, Billing" icon={CheckCircle2} accent="teal" />
        <KpiCard label="SECURITY & DISHA" value="NABL & DISHA" subtext="AES-256 • 2FA Enforced" icon={ShieldCheck} accent="blue" />
        <KpiCard label="CLOUD BACKUP" value="Daily 03:00" subtext="Last: 4h ago (1.2 GB)" icon={Cloud} accent="teal" />
        <KpiCard label="PENDING ACTION" value="1 Review" subtext="WhatsApp Cloud API" icon={KeyRound} accent="amber" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard title="1. General Clinic Profile &amp; Accreditation" className="lg:col-span-6">
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-4 rounded-xl bg-[#F4F7FE] p-4">
              <img src="/images/logo-horizontal.png" alt="Clinic Logo" className="h-9 w-auto" />
              <div>
                <p className="font-bold text-slate-900">Sunrise Multispeciality Hospital &amp; Research</p>
                <p className="text-slate-500">CEA Reg: REG-MH-MUM-2021-9842 • Verified</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-slate-500">Time Zone</p>
                <p className="font-bold">Asia/Kolkata (IST +05:30)</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-slate-500">Currency</p>
                <p className="font-bold">Indian Rupee (₹ INR)</p>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="2. Security Policies &amp; Mandatory 2FA" className="lg:col-span-6">
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
              <div>
                <p className="font-bold text-slate-900">Mandatory Two-Factor Auth (2FA)</p>
                <p className="text-slate-500">Enforces OTP for all Super Admin, Doctor, and Cashier accounts.</p>
              </div>
              <button
                type="button"
                onClick={() => setEnforce2fa(!enforce2fa)}
                className={`h-6 w-11 rounded-full p-0.5 transition ${enforce2fa ? "bg-[#0D9488]" : "bg-slate-300"}`}
              >
                <div className={`h-5 w-5 rounded-full bg-white transition ${enforce2fa ? "translate-x-5" : ""}`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
              <div>
                <p className="font-bold text-slate-900">Default Consultation Slot &amp; Token Reset</p>
                <p className="text-slate-500">15 Minutes (+ 5 min buffer) • Daily reset at 06:00 AM IST</p>
              </div>
              <StatusBadge status="Active Engine" />
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
