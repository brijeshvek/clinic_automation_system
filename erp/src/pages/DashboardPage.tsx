import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  Pill,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { KpiCard, SectionCard, StatusBadge } from "../components/ErpUi";
import { APPOINTMENTS_DATA, QUEUE_TOKENS, STAFF_DATA } from "../data/erpData";

export function DashboardPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredAppts = APPOINTMENTS_DATA.filter((a) => {
    const mSearch =
      a.patient.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase());
    const mStatus = statusFilter === "All" || a.status.includes(statusFilter);
    return mSearch && mStatus;
  });

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Good Morning, Dr. Arjun!
          </h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            Here is what&apos;s happening at{" "}
            <strong className="text-slate-700">Sunrise Multispeciality Clinic</strong>{" "}
            today.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-semibold text-slate-700">
            Today (14 Oct 2024)
          </span>
          <span className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-semibold text-slate-700">
            Main Branch - Andheri West
          </span>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="flex flex-wrap gap-2.5">
        <Link
          to="/appointments"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0F52BA]"
        >
          <Plus className="h-3.5 w-3.5" />
          Book Appointment
        </Link>
        {[
          { label: "+ Register Patient", to: "/patients" },
          { label: "+ Create Invoice", to: "/billing" },
          { label: "+ Record Payment", to: "/billing" },
          { label: "+ Add Medicine", to: "/pharmacy" },
          { label: "+ New Lab Request", to: "/laboratory" },
        ].map((btn) => (
          <Link
            key={btn.label}
            to={btn.to}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-200 hover:text-[#1A6BFF]"
          >
            {btn.label}
          </Link>
        ))}
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL PATIENTS" value="2,458" subtext="+12.8% vs last month" icon={Users} accent="blue" />
        <KpiCard label="TODAY'S APPTS" value="48" badge="+8.4%" subtext="36 Confirmed • 12 Walk-ins" icon={Calendar} accent="teal" />
        <KpiCard label="IN QUEUE" value="12" badge="Avg 14m" subtext="4 Doctors Active Today" icon={Clock} accent="blue" />
        <KpiCard label="COLLECTIONS" value="₹42,850" subtext="+10.5% vs avg daily run" icon={CreditCard} accent="teal" />
        <KpiCard label="PENDING BALANCES" value="₹18,600" subtext="14 Invoices • Oldest: 4 days" icon={AlertTriangle} accent="red" />
        <KpiCard label="PHARMACY ALERTS" value="08" badge="Action req." subtext="Low items • 3 Near-Expiry" icon={Pill} accent="red" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard
          title="Revenue Overview"
          subtitle="Real-time collections trajectory across OP consultation & pharmacy"
          className="lg:col-span-8"
          right={<span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1A6BFF]">Today: ₹42,850 (92% Target)</span>}
        >
          <div className="flex h-52 items-end gap-3 pt-4">
            {[
              { time: "09 AM", val: 32 },
              { time: "11 AM", val: 58 },
              { time: "01 PM", val: 65 },
              { time: "03 PM", val: 72 },
              { time: "05 PM", val: 85 },
              { time: "07 PM", val: 92 },
              { time: "09 PM", val: 96 },
            ].map((b) => (
              <div key={b.time} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative flex h-40 w-full items-end rounded-xl bg-slate-50 p-1">
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-[#1A6BFF] to-[#0EA5E9]"
                    style={{ height: `${b.val}%` }}
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-500">{b.time}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Appointment Statistics"
          subtitle="Breakdown by current consultation stage"
          className="lg:col-span-4"
        >
          <div className="mb-4 flex items-center justify-center rounded-2xl bg-[#F4F7FE] py-4">
            <div className="text-center">
              <p className="text-3xl font-extrabold text-slate-900">48</p>
              <p className="text-[11px] font-bold uppercase text-slate-500">BOOKINGS</p>
            </div>
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { label: "Completed", count: "26 (54.2%)", color: "bg-emerald-500" },
              { label: "Scheduled", count: "12 (25.0%)", color: "bg-[#1A6BFF]" },
              { label: "Waiting in Queue", count: "6 (12.5%)", color: "bg-amber-500" },
              { label: "Cancelled", count: "3 (6.2%)", color: "bg-red-500" },
              { label: "No-show", count: "1 (2.1%)", color: "bg-slate-400" },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span className={`h-2.5 w-2.5 rounded-full ${r.color}`} />
                  {r.label}
                </span>
                <span className="font-bold text-slate-900">{r.count}</span>
              </div>
            ))}
          </div>
          <Link
            to="/queue"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1A6BFF] hover:underline"
          >
            Open Live Triage Queue <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </SectionCard>
      </div>

      {/* Today's Appointments Table */}
      <SectionCard
        title="Today's Appointments (48 Total)"
        subtitle="Overview of scheduled and walk-in clinical encounters for today"
        right={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient, token..."
                className="rounded-xl border border-slate-200 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#1A6BFF]"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Waiting">Waiting</option>
              <option value="Confirmed">Confirmed</option>
              <option value="In-Progress">In-Progress</option>
            </select>
            <Link
              to="/appointments"
              className="rounded-xl bg-[#1A6BFF] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              + New Appointment
            </Link>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Token / ID</th>
                <th className="py-3 pr-3">Patient Details</th>
                <th className="py-3 pr-3">Doctor &amp; Dept</th>
                <th className="py-3 pr-3">Time &amp; Slot</th>
                <th className="py-3 pr-3">Visit Type</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3 pr-3">Payment</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppts.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-3">
                    <p className="font-bold text-[#1A6BFF]">{a.id}</p>
                    <p className="text-[11px] text-slate-500">{a.token}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-900">{a.patient}</p>
                    <p className="text-[11px] text-slate-500">#{a.patId} • {a.phone}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-800">{a.doctor}</p>
                    <p className="text-[11px] text-slate-500">{a.dept} ({a.room})</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-800">{a.time}</p>
                    <p className="text-[11px] text-slate-500">{a.slot}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                      {a.type}
                    </span>
                  </td>
                  <td className="py-3 pr-3">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-800">{a.payment}</p>
                    <p className="text-[11px] text-slate-500">{a.payMethod}</p>
                  </td>
                  <td className="py-3">
                    <Link
                      to="/consultations"
                      className="rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-[#1A6BFF] hover:bg-blue-100"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Bottom 4-Widget Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="Live Queue & Token Status"
          subtitle="Real-time waiting room status & token flow"
          right={<Link to="/queue" className="text-xs font-semibold text-[#1A6BFF] hover:underline">View Full Queue →</Link>}
        >
          <div className="space-y-2.5">
            {QUEUE_TOKENS.slice(0, 3).map((q) => (
              <div key={q.token} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs">
                <div>
                  <span className="font-bold text-[#1A6BFF]">{q.token}</span>{" "}
                  <span className="font-bold text-slate-900">{q.patient}</span>
                  <p className="text-[11px] text-slate-500">{q.doctor} • {q.room}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-amber-600">{q.wait}</span>
                  <StatusBadge status={q.status} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Laboratory Diagnostics"
          subtitle="25 Orders Today • LIS synced with Bio-Rad Analyzer"
          right={<Link to="/laboratory" className="text-xs font-semibold text-[#1A6BFF] hover:underline">View Lab →</Link>}
        >
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-lg font-extrabold">9</p><p className="text-[11px] text-slate-500">Requested</p></div>
            <div className="rounded-xl bg-blue-50 p-3"><p className="text-lg font-extrabold text-[#1A6BFF]">5</p><p className="text-[11px] text-slate-500">Sample In</p></div>
            <div className="rounded-xl bg-amber-50 p-3"><p className="text-lg font-extrabold text-amber-600">7</p><p className="text-[11px] text-slate-500">Processing</p></div>
            <div className="rounded-xl bg-red-50 p-3"><p className="text-lg font-extrabold text-red-600">4</p><p className="text-[11px] text-slate-500">Verify Req.</p></div>
          </div>
        </SectionCard>

        <SectionCard
          title="Doctors & Staff Roster"
          subtitle="6 Doctors Total • 14 Active Staff • 5 Available Today"
          right={<Link to="/doctors-staff" className="text-xs font-semibold text-[#1A6BFF] hover:underline">Manage Roster →</Link>}
        >
          <div className="space-y-2.5">
            {STAFF_DATA.slice(0, 3).map((st) => (
              <div key={st.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A6BFF] text-[11px] font-bold text-white">
                    {st.initials}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{st.name}</p>
                    <p className="text-[11px] text-slate-500">{st.dept}</p>
                  </div>
                </div>
                <StatusBadge status={st.avail} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Alerts & Pending Tasks"
          subtitle="4 items require administrative action"
        >
          <div className="space-y-2.5 text-xs">
            {[
              { t: "4 Lab Reports Awaiting Sign-off", sub: "Digital signature mandatory prior to SMS dispatch", cta: "Sign Now", to: "/laboratory" },
              { t: "8 Pharmacy Critical Stock Reorders", sub: "Purchase orders generated; awaiting approval", cta: "Approve", to: "/pharmacy" },
              { t: "₹18,600 Outstanding Across 14 Bills", sub: "Automated WhatsApp payment reminder ready", cta: "Send Ping", to: "/billing" },
            ].map((al) => (
              <div key={al.t} className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50/40 p-3">
                <div>
                  <p className="font-bold text-slate-900">{al.t}</p>
                  <p className="text-[11px] text-slate-500">{al.sub}</p>
                </div>
                <Link to={al.to} className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white">
                  {al.cta}
                </Link>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
