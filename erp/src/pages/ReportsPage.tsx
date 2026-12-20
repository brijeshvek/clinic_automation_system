import { BarChart3, Calendar, Download, FlaskConical, Pill, Plus, Stethoscope, Users } from "lucide-react";
import { KpiCard, PageHeader, SectionCard, StatusBadge } from "../components/ErpUi";

const REPORTS = [
  { id: "REP-2026-1108", cat: "Revenue & Billing", title: "Consolidated Monthly Revenue & OP Collection", by: "Dr. Arjun Mehta", period: "01 Nov - 20 Nov 2026", val: "₹24,85,600", status: "Verified" },
  { id: "REP-2026-1107", cat: "Laboratory NABL", title: "NABL IQC & Critical Value Alert Log", by: "Dr. Neha Patel", period: "Daily • 20 Nov 2026", val: "1,840 Tests (99.1% IQC)", status: "Audit Passed" },
  { id: "REP-2026-1106", cat: "Pharmacy Formulary", title: "Schedule H1 & Antibiotic Drug Dispensation", by: "R. Deshmukh", period: "Week 46 • Nov 2026", val: "412 Units (0 Dev)", status: "Verified" },
  { id: "REP-2026-1105", cat: "Doctor Workload", title: "Consultant OPD Volume & Procedure Split", by: "Dr. Rajesh Rao", period: "01 Nov - 15 Nov 2026", val: "1,180 Consults", status: "Ready" },
];

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Monitor clinic performance, patient activity, appointments, pharmacy, lab, and financial performance."
        actions={
          <>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700">
              <Download className="h-3.5 w-3.5" /> Export All (PDF/Excel)
            </button>
            <button type="button" className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white">
              <Plus className="h-3.5 w-3.5" /> + Generate Report
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="TOTAL REGISTERED PATIENTS" value="14,820" badge="+12.4%" subtext="84% active file" icon={Users} accent="blue" />
        <KpiCard label="NEW REGISTRATIONS (MTD)" value="384" badge="+18.6%" subtext="28 onboarded today" icon={Users} accent="teal" />
        <KpiCard label="APPOINTMENTS BOOKED" value="1,248" subtext="94.2% completion • 4.1% no-show" icon={Calendar} accent="blue" />
        <KpiCard label="COMPLETED CONSULTATIONS" value="1,180" badge="98% Sat." subtext="Avg. 14.2m duration" icon={Stethoscope} accent="teal" />
        <KpiCard label="GROSS CLINIC REVENUE" value="₹24,85,600" badge="+14.8%" subtext="₹1,990 Avg/Patient" icon={BarChart3} accent="teal" />
        <KpiCard label="OPERATING EXPENDITURES" value="₹16,42,150" subtext="33.9% Net Margin" icon={BarChart3} accent="blue" />
        <KpiCard label="PHARMACY TURNOVER" value="₹8,42,850" subtext="3,420 items dispensed" icon={Pill} accent="teal" />
        <KpiCard label="LABORATORY DIAGNOSTICS" value="1,840 Tests" badge="96.7% SLA" subtext="38m STAT avg" icon={FlaskConical} accent="blue" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard
          title="Comprehensive Revenue vs Expense Performance"
          subtitle="Past 6-Month Fiscal Velocity (₹ in Lakhs)"
          className="lg:col-span-7"
          right={<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">+₹8.43L Net Margin (33.9%)</span>}
        >
          <div className="flex h-48 items-end gap-4 pt-4">
            {[
              { m: "Jun", v: "18.4L", h: 68 },
              { m: "Jul", v: "20.1L", h: 74 },
              { m: "Aug", v: "19.8L", h: 72 },
              { m: "Sep", v: "22.4L", h: 82 },
              { m: "Oct", v: "21.6L", h: 79 },
              { m: "Nov", v: "24.8L", h: 94 },
            ].map((b) => (
              <div key={b.m} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-700">{b.v}</span>
                <div className="flex h-36 w-full items-end rounded-xl bg-slate-50 p-1">
                  <div className="w-full rounded-lg bg-[#1A6BFF]" style={{ height: `${b.h}%` }} />
                </div>
                <span className="text-xs font-semibold text-slate-500">{b.m}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Operational & Queue Benchmarks" className="lg:col-span-5">
          <div className="space-y-4 text-xs">
            {[
              { label: "Avg. Patient Waiting Time", val: "18.4 mins (Target <25m)", pct: 74 },
              { label: "Consultation Turnaround", val: "14.2 mins (Benchmark 15m)", pct: 88 },
              { label: "Rx In-House Fulfillment Rate", val: "94.8% (+2.1% MoM)", pct: 95 },
              { label: "Lab STAT Test SLA", val: "38 mins (Std SLA 60m)", pct: 92 },
            ].map((k) => (
              <div key={k.label}>
                <div className="flex justify-between font-semibold">
                  <span>{k.label}</span>
                  <span className="text-[#0D9488]">{k.val}</span>
                </div>
                <div className="mt-1.5 h-2 w-full rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-[#0D9488]" style={{ width: `${k.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Executive Operational Records & Audit Log">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Report ID</th>
                <th className="py-3 pr-3">Category</th>
                <th className="py-3 pr-3">Report Title</th>
                <th className="py-3 pr-3">Generated By</th>
                <th className="py-3 pr-3">Key Metric</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {REPORTS.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{r.id}</td>
                  <td className="py-3 pr-3">{r.cat}</td>
                  <td className="py-3 pr-3 font-semibold">{r.title}</td>
                  <td className="py-3 pr-3">{r.by}</td>
                  <td className="py-3 pr-3 font-bold text-[#0D9488]">{r.val}</td>
                  <td className="py-3"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
