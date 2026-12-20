import { useState } from "react";
import { Calendar, CheckCircle2, CreditCard, Download, FlaskConical, HeartPulse, Pill, Ticket } from "lucide-react";
import { KpiCard, PageHeader, printDocument, SectionCard, StatusBadge } from "../components/ErpUi";

export function PatientPortalPage() {
  const [selectedSlot, setSelectedSlot] = useState("11:00 AM");
  const [booked, setBooked] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome back, Amit Desai!"
        subtitle="PAT-1003 • B+ Positive • Primary Physician: Dr. Arjun Mehta • ABHA ID: 91-8291-4402-9102"
        actions={
          <span className="rounded-full bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-[#0D9488]">
            Sunrise Multispeciality • Andheri West
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL VISITS" value="14" subtext="Consultations at Sunrise" icon={HeartPulse} accent="blue" />
        <KpiCard label="NEXT APPOINTMENT" value="Tomorrow" subtext="10:30 AM • Dr. Arjun Mehta" icon={Calendar} accent="teal" />
        <KpiCard label="ACTIVE PRESCRIPTIONS" value="2" subtext="4 Daily medicines ongoing" icon={Pill} accent="blue" />
        <KpiCard label="LAB & DIAGNOSTICS" value="1 New" subtext="2D-Echo & Lipids Verified" icon={FlaskConical} accent="teal" />
        <KpiCard label="LIVE OPD TOKEN" value="#C-14" badge="Next in line" subtext="Est. Wait: ~6 mins" icon={Ticket} accent="blue" />
        <KpiCard label="OUTSTANDING DUE" value="₹1,465" subtext="INV-2026-1048 • Pay UPI" icon={CreditCard} accent="red" />
      </div>

      {/* Live Queue Status Pipeline */}
      <SectionCard
        title="Today's Live Queue Status (Live Broadcast)"
        subtitle="OPD Cardiology Cabin 2 • Dr. Arjun Mehta (MD, DM Cardiology)"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { t: "Token #C-12", s: "Completed", d: "Consult ended 10:15 AM" },
            { t: "Token #C-13", s: "In Consultation", d: "Inside Cabin • 8m" },
            { t: "TOKEN #C-14 (YOU)", s: "NEXT IN LINE", d: "Amit Desai • Est ~6 mins", active: true },
            { t: "Token #C-15", s: "Waiting", d: "Queue #2 • ~20 mins" },
            { t: "Token #C-16", s: "Checked In", d: "Queue #3 • ~35 mins" },
          ].map((q) => (
            <div
              key={q.t}
              className={`rounded-2xl border p-4 text-xs ${
                q.active
                  ? "border-[#0D9488] bg-teal-50/70 ring-2 ring-[#0D9488]/20"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <p className="font-extrabold text-slate-900">{q.t}</p>
              <p className="mt-1 font-semibold text-[#1A6BFF]">{q.s}</p>
              <p className="mt-1 text-[11px] text-slate-500">{q.d}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Scheduled Appointment + Fast Booking */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard title="Scheduled Appointment (#APT-8921-26)" className="lg:col-span-6">
          <div className="space-y-3 text-xs">
            <p className="text-base font-bold text-slate-900">Dr. Arjun Mehta — MD, DM (Cardiology)</p>
            <p className="text-slate-600">Date: <strong>Sat, 29 Nov 2026</strong> • Time: <strong>10:30 AM IST</strong> (Room 204)</p>
            <div className="rounded-xl bg-blue-50 p-3 text-slate-700">
              <strong>Clinical Preparation:</strong> Fasting lipid profile already completed. Carry your previous 2D-Echo printed report.
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Fast Appointment Booking (Real-Time Slots)" className="lg:col-span-6">
          <div className="grid grid-cols-3 gap-2">
            {["09:30 AM", "11:00 AM", "02:30 PM", "04:15 PM", "06:00 PM", "07:30 PM"].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`rounded-xl border py-2 text-xs font-semibold ${
                  selectedSlot === slot ? "border-[#1A6BFF] bg-[#1A6BFF] text-white" : "border-slate-200 text-slate-700"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setBooked(true)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-2.5 text-xs font-bold text-white"
          >
            <CheckCircle2 className="h-4 w-4" />
            {booked ? `Slot ${selectedSlot} Locked ✓` : `Confirm & Lock Token (${selectedSlot} • ₹800)`}
          </button>
        </SectionCard>
      </div>

      {/* Active Prescriptions + Lab Vault */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard title="Active Prescriptions & Medication Regimen">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            {[
              { name: "Atorvastatin 20mg", dose: "1 Tab (Night) • 30 Days • After Dinner" },
              { name: "Metformin HCl 500mg", dose: "1 Tab Twice Daily • 60 Days • With Meals" },
              { name: "Telmisartan 40mg", dose: "1 Tab (Morning) • 30 Days • Empty Stomach" },
              { name: "Aspirin 75mg", dose: "1 Tab (Afternoon) • 30 Days • Post Lunch" },
            ].map((m) => (
              <div key={m.name} className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{m.name}</span>
                  <StatusBadge status="Active" />
                </div>
                <p className="mt-1 text-[11px] text-slate-600">{m.dose}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Laboratory & Diagnostic Vault">
          <div className="space-y-2.5 text-xs">
            {[
              { name: "Comprehensive 2D-Echo & Doppler", date: "28 Nov 2026 • LVEF 62% Normal" },
              { name: "Complete Lipid Profile & Fasting Sugar", date: "27 Nov 2026 • Cholesterol 210 mg/dL" },
              { name: "HbA1c Glycated Hemoglobin Test", date: "27 Nov 2026 • Result: 6.8%" },
            ].map((r) => (
              <div key={r.name} className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-bold text-slate-900">{r.name}</p>
                  <p className="text-[11px] text-slate-500">{r.date}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    printDocument(
                      `PATIENT DIAGNOSTIC REPORT — ${r.name}`,
                      `<div style="font-size:12px;line-height:1.7;">
                        <p><strong>Patient:</strong> Amit Desai (PAT-1003) • ABHA ID: 91-8291-4402-9102</p>
                        <p><strong>Investigation:</strong> ${r.name}</p>
                        <p><strong>Summary:</strong> ${r.date}</p>
                        <p style="margin-top:16px;color:#0D9488;font-weight:700;">✓ Verified &amp; Released by Sunrise Central Pathology Labs</p>
                      </div>`
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#1A6BFF] px-3 py-1.5 font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" /> PDF
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
