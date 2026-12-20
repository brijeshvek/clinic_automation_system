import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, MessageSquare, Send, Users } from "lucide-react";
import { KpiCard, PageHeader, SectionCard, StatusBadge } from "../components/ErpUi";

const MESSAGES = [
  { id: "NOTIF-9821", name: "Amit Desai", phone: "+91 98201 44521", ch: "WhatsApp", preview: "Cardiology Appointment Reminder (Token C-14)", time: "28 Nov, 10:45 AM", status: "Read" },
  { id: "NOTIF-9820", name: "Priya Shah", phone: "+91 98202 33419", ch: "WhatsApp", preview: "Lab Test Ready (Lipid Profile & HbA1c)", time: "28 Nov, 10:15 AM", status: "Delivered" },
  { id: "NOTIF-9819", name: "Rahul Patel", phone: "+91 98203 55210", ch: "SMS Gateway", preview: "Token #T-024 Called at Room 3", time: "28 Nov, 09:50 AM", status: "Delivered" },
  { id: "NOTIF-9816", name: "Sunita Rao", phone: "+91 98206 99124", ch: "SMS Gateway", preview: "DLT Handshake Timeout (Error 504)", time: "27 Nov, 02:15 PM", status: "Failed" },
];

export function NotificationsPage() {
  const [channel, setChannel] = useState("WhatsApp");
  const [triggered, setTriggered] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications & WhatsApp Communications"
        subtitle="Manage multi-channel clinic communications, WhatsApp Cloud API, SMS gateway, and automated reminders."
        actions={
          <button type="button" className="rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white">
            + Create Notification
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL SENT (MTD)" value="48,920" badge="+14.6%" subtext="Target: 98.4%" icon={Send} accent="blue" />
        <KpiCard label="DELIVERED" value="47,215" badge="96.5%" subtext="SLA Met (100ms)" icon={CheckCircle2} accent="teal" />
        <KpiCard label="PENDING & IN QUEUE" value="342" subtext="In Transit • Throttle OK" icon={Clock} accent="amber" />
        <KpiCard label="FAILED DELIVERIES" value="168" badge="0.34%" subtext="12 Need Action" icon={AlertTriangle} accent="red" />
        <KpiCard label="CRON AUTOMATIONS" value="1,140" subtext="Active • 6 Cron Rules" icon={Clock} accent="blue" />
        <KpiCard label="WA CONSENT BASE" value="12,850" badge="86.7%" subtext="Meta Opt-in Verified" icon={Users} accent="teal" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard
          title="Active Dispatch Terminal — #NOTIF-2026-9042"
          subtitle="Target: Amit Desai (PAT-1003) • +91 98201 44521 (Opted-in for WhatsApp & SMS)"
          className="lg:col-span-8"
        >
          <div className="mb-4 flex flex-wrap gap-2">
            {["WhatsApp", "SMS Backup", "Email", "In-App"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChannel(c)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                  channel === c ? "border-[#1A6BFF] bg-[#1A6BFF] text-white" : "border-slate-200 text-slate-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-4 text-xs leading-relaxed text-slate-700">
            Namaste <strong>Amit Desai</strong>, this is a reminder from Sunrise Multispeciality Clinic. Your follow-up consultation with <strong>Dr. Arjun Mehta</strong> is confirmed for <strong>28 Nov 2026</strong> at <strong>11:30 AM</strong> (Token: <strong>C-14</strong>). Please arrive 10 mins early with your recent Lipid Profile report.
          </div>
          <button
            type="button"
            onClick={() => setTriggered(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F52BA]"
          >
            <MessageSquare className="h-4 w-4" />
            {triggered ? "WhatsApp Message Queued ✓" : `Approve & Trigger ${channel} Queue`}
          </button>
        </SectionCard>

        <SectionCard title="Carrier & API Telemetry" subtitle="100% Online" className="lg:col-span-4">
          <div className="space-y-3 text-xs">
            <div className="rounded-xl bg-emerald-50/70 p-3">
              <p className="font-bold text-slate-900">WhatsApp Business API</p>
              <p className="text-[11px] text-emerald-700">142ms Latency • 99.98% SLA</p>
            </div>
            <div className="rounded-xl bg-blue-50/70 p-3">
              <p className="font-bold text-slate-900">Airtel DLT Bulk SMS</p>
              <p className="text-[11px] text-[#1A6BFF]">99.8% Uptime • DLT-1002 Pass</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Prepaid Utility Credits</p>
              <p className="text-sm font-extrabold text-[#1A6BFF]">₹42,850.00</p>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="All Messages (48,920)">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Notification ID</th>
                <th className="py-3 pr-3">Recipient</th>
                <th className="py-3 pr-3">Channel</th>
                <th className="py-3 pr-3">Template / Content</th>
                <th className="py-3 pr-3">Timestamp</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MESSAGES.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{m.id}</td>
                  <td className="py-3 pr-3"><p className="font-bold">{m.name}</p><p className="text-[11px] text-slate-500">{m.phone}</p></td>
                  <td className="py-3 pr-3 font-semibold">{m.ch}</td>
                  <td className="py-3 pr-3 text-slate-600">{m.preview}</td>
                  <td className="py-3 pr-3">{m.time}</td>
                  <td className="py-3"><StatusBadge status={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
