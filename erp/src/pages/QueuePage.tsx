import { useState } from "react";
import { Bell, CheckCircle2, Clock, Printer, RefreshCw, Ticket, Users } from "lucide-react";
import { KpiCard, PageHeader, printDocument, SectionCard, StatusBadge } from "../components/ErpUi";
import { QUEUE_TOKENS } from "../data/erpData";

export function QueuePage() {
  const [tokens, setTokens] = useState(QUEUE_TOKENS);
  const [tab, setTab] = useState("All");

  const callToken = (tokenNo: string) => {
    setTokens((prev) =>
      prev.map((t) => (t.token === tokenNo ? { ...t, status: "Called" } : t))
    );
  };

  const filtered = tokens.filter((t) => tab === "All" || t.status.includes(tab));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Queue / Tokens"
        subtitle="Live OPD token generation, room dispatch, SLA wait tracking, and TV lobby synchronization."
        actions={
          <>
            <button type="button" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700">
              <RefreshCw className="h-3.5 w-3.5" /> RefreshQueue
            </button>
            <button
              type="button"
              onClick={() =>
                printDocument(
                  "QUEUE TOKEN SLIP",
                  `<div style="max-width:340px;margin:0 auto;border:1px dashed #94A3B8;padding:18px;border-radius:12px;text-align:center;">
                    <div style="font-size:11px;font-weight:700;color:#64748B;text-transform:uppercase;">Your Queue Token</div>
                    <div style="font-size:44px;font-weight:900;color:#1A6BFF;margin:6px 0;">T-023</div>
                    <div style="background:#EFF6FF;color:#1A6BFF;font-size:11px;font-weight:700;padding:4px 10px;border-radius:99px;display:inline-block;margin-bottom:12px;">Scheduled Appointment • Room 101</div>
                    <div style="text-align:left;font-size:12px;line-height:1.7;border-top:1px solid #E2E8F0;padding-top:10px;">
                      <div><strong>Patient:</strong> Amit Desai (PAT-1003)</div>
                      <div><strong>Doctor:</strong> Dr. Arjun Mehta</div>
                      <div><strong>Department:</strong> General Medicine</div>
                      <div><strong>Est. Wait:</strong> ~3 Minutes</div>
                    </div>
                  </div>`
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
            >
              <Printer className="h-3.5 w-3.5" /> Slip Print
            </button>
            <button
              type="button"
              onClick={() =>
                setTokens([
                  {
                    token: `T-0${29 + tokens.length}`,
                    patient: "Walk-In Patient",
                    patId: "PAT-1102",
                    source: "Walk-in Self Kiosk",
                    doctor: "Dr. Arjun Mehta",
                    room: "Rm 101",
                    dept: "General Medicine",
                    checkin: "Now",
                    wait: "0 min",
                    priority: "Normal",
                    status: "Waiting",
                  },
                  ...tokens,
                ])
              }
              className="rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
            >
              + GenerateToken
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <KpiCard label="TOTAL TOKENS" value="34" subtext="Today's generated tokens" icon={Ticket} accent="blue" />
        <KpiCard label="WAITING PATIENTS" value="12" badge="1 Urgent" subtext="Patients in clinic lobby" icon={Users} accent="amber" />
        <KpiCard label="IN CONSULTATION" value="04" subtext="Active in 4 rooms" icon={Clock} accent="teal" />
        <KpiCard label="COMPLETED" value="18" subtext="Consultations finished" icon={CheckCircle2} accent="teal" />
        <KpiCard label="AVG WAITING TIME" value="18 min" subtext="-4m vs yesterday avg (22m)" icon={Clock} accent="blue" />
      </div>

      {/* Active Token + Call Dispatcher */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl bg-gradient-to-br from-[#1A6BFF] to-[#0F52BA] p-6 text-white shadow-lg lg:col-span-7">
          <div className="flex items-center justify-between text-xs">
            <span className="rounded-full bg-white/15 px-3 py-1 font-bold">
              ● NOW CONSULTING • ROOM 101
            </span>
            <span className="text-blue-100">Started: 09:28 AM (Elapsed: 14 min)</span>
          </div>
          <p className="mt-4 text-xs uppercase text-blue-100">ACTIVE TOKEN</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-3">
            <span className="text-4xl font-black">T-023</span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              Scheduled Appointment
            </span>
          </div>
          <p className="mt-2 text-lg font-bold">Amit Desai • PAT-1003 • Male • 45 yrs</p>
          <p className="text-xs text-blue-100">Doctor: Dr. Arjun Mehta (General Medicine)</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button type="button" className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#1A6BFF]">
              ✓ Complete Consultation
            </button>
            <button type="button" className="rounded-xl border border-white/30 px-4 py-2 text-xs font-semibold text-white">
              Hold / Lab Work
            </button>
          </div>
        </div>

        <SectionCard
          title="Call Dispatcher"
          subtitle="TV Board Synced"
          className="lg:col-span-5"
        >
          <div className="rounded-xl bg-[#F4F7FE] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-500">NEXT ELIGIBLE PATIENT</span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-700">Waiting 12m</span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#1A6BFF]">T-021</p>
            <p className="text-sm font-bold text-slate-900">Rahul Patel (PAT-1001)</p>
            <p className="text-xs text-slate-500">General Medicine • Dr. Arjun Mehta</p>
          </div>
          <button
            type="button"
            onClick={() => callToken("T-021")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-3 text-xs font-bold text-white hover:bg-[#0D9488]"
          >
            <Bell className="h-4 w-4" />
            Call T-021 to Room 101
          </button>
        </SectionCard>
      </div>

      {/* Live Patient Queue Table */}
      <SectionCard
        title="Live Patient Queue (Today's Tokens)"
        right={
          <div className="flex flex-wrap gap-1.5">
            {["All", "Waiting", "Consultation", "Completed", "Called"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  tab === t ? "bg-[#1A6BFF] text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Token No</th>
                <th className="py-3 pr-3">Patient Name</th>
                <th className="py-3 pr-3">Visit Type &amp; Source</th>
                <th className="py-3 pr-3">Doctor &amp; Room</th>
                <th className="py-3 pr-3">Check-In</th>
                <th className="py-3 pr-3">Wait</th>
                <th className="py-3 pr-3">Priority</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((q) => (
                <tr key={q.token} className={q.priority === "URGENT" ? "bg-red-50/60" : "hover:bg-slate-50"}>
                  <td className="py-3 pr-3 font-extrabold text-[#1A6BFF]">{q.token}</td>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-900">{q.patient}</p>
                    <p className="text-[11px] text-slate-500">{q.patId}</p>
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{q.source}</td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-800">{q.doctor}</p>
                    <p className="text-[11px] text-slate-500">{q.room} • {q.dept}</p>
                  </td>
                  <td className="py-3 pr-3">{q.checkin}</td>
                  <td className="py-3 pr-3 font-bold text-amber-600">{q.wait}</td>
                  <td className="py-3 pr-3"><StatusBadge status={q.priority} /></td>
                  <td className="py-3 pr-3"><StatusBadge status={q.status} /></td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => callToken(q.token)}
                      className="rounded-lg bg-blue-50 px-2.5 py-1 font-semibold text-[#1A6BFF] hover:bg-blue-100"
                    >
                      Call
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
