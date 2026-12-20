import { Activity, AlertTriangle, CheckCircle2, Lock, ShieldCheck, Users } from "lucide-react";
import { KpiCard, PageHeader, SectionCard, StatusBadge } from "../components/ErpUi";

const AUDIT_LOGS = [
  { id: "AUD-982104", time: "28 Nov, 11:41:04 IST", actor: "Dr. Arjun Mehta (Super Admin)", action: "EHR Record Updated", target: "UHID: PAT-1003 (Amit Desai)", ip: "103.21.124.9", status: "Verified" },
  { id: "AUD-982098", time: "28 Nov, 11:39:42 IST", actor: "P. Nair (Accountant)", action: "Bulk Export Throttled", target: "45 Billing Ledgers", ip: "103.21.124.14", status: "Blocked" },
  { id: "AUD-982084", time: "28 Nov, 11:35:10 IST", actor: "Dr. Neha Patel (Pathologist)", action: "Lab Report Approved & Signed", target: "LAB-2026-8841", ip: "192.168.1.42", status: "Verified" },
  { id: "AUD-982071", time: "28 Nov, 11:29:55 IST", actor: "Pooja Sharma (Front Desk)", action: "Queue Token Dispatched", target: "Token #T-042", ip: "192.168.1.18", status: "Verified" },
];

export function AuditSecurityPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit & Security"
        subtitle="Monitor real-time system activities, manage role privileges, investigate security events, and ensure DISHA/HIPAA compliance."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="SYSTEM SECURITY" value="Optimal 99.8%" subtext="Zero critical CVEs" icon={ShieldCheck} accent="teal" />
        <KpiCard label="AUDIT EVENTS (24H)" value="142,850" badge="+8.4%" subtext="Immutable SHA-256" icon={Activity} accent="blue" />
        <KpiCard label="ACTIVE SESSIONS" value="38 Active" subtext="28 Desktop • 10 Mobile" icon={Users} accent="blue" />
        <KpiCard label="FAILED LOGINS" value="7 Blocked" subtext="Brute-force throttled" icon={Lock} accent="red" />
        <KpiCard label="SUSPICIOUS FLAGS" value="2 Under Triage" subtext="1 High • 1 Info" icon={AlertTriangle} accent="red" />
        <KpiCard label="2FA / MFA ADOPTION" value="100% Enforced" subtext="TOTP / SMS Mandatory" icon={CheckCircle2} accent="teal" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard title="Threat Radar & Incident Triage (#SEC-2026-089)" subtitle="HIGH SEVERITY • Unusual Off-Hours Bulk EHR Export" className="lg:col-span-6">
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-xs">
            <p className="font-bold text-red-700">Target: P. Nair (Chief Accountant - EMP-009)</p>
            <p className="mt-1 text-red-800">Payload: 45 Billing &amp; Patient Ledgers (CSV) • Origin: 103.21.124.14 (External VPN)</p>
            <p className="mt-2 font-mono text-[11px] text-slate-600">HASH: e3b0c44298fc1c149afbf4c8996fb92427ae41e46</p>
          </div>
        </SectionCard>

        <SectionCard title="Active System Policies & Compliance Standards" subtitle="HIPAA & ISO 27001" className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#F4F7FE] p-3"><p className="font-bold">Password &amp; Key Rotation</p><p className="text-slate-500">90-day rotation • Active for 42 accounts</p></div>
            <div className="rounded-xl bg-[#F4F7FE] p-3"><p className="font-bold">AES-256 &amp; TLS 1.3</p><p className="text-slate-500">100% Volume Encryption</p></div>
            <div className="rounded-xl bg-[#F4F7FE] p-3"><p className="font-bold">Auto Session Timeout</p><p className="text-slate-500">15 mins idle lock</p></div>
            <div className="rounded-xl bg-[#F4F7FE] p-3"><p className="font-bold">IP Whitelisting &amp; VPN</p><p className="text-slate-500">Clinic LAN 192.168.1.0/24</p></div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Immutable Audit Trail Repository (142,850 Total Events)">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Event ID &amp; Time</th>
                <th className="py-3 pr-3">Actor &amp; Role</th>
                <th className="py-3 pr-3">Action &amp; Category</th>
                <th className="py-3 pr-3">Target Resource</th>
                <th className="py-3 pr-3">Terminal &amp; IP</th>
                <th className="py-3">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AUDIT_LOGS.map((a) => (
                <tr key={a.id} className={a.status === "Blocked" ? "bg-red-50/50" : "hover:bg-slate-50"}>
                  <td className="py-3 pr-3"><p className="font-bold text-[#1A6BFF]">{a.id}</p><p className="text-[11px] text-slate-500">{a.time}</p></td>
                  <td className="py-3 pr-3 font-semibold">{a.actor}</td>
                  <td className="py-3 pr-3 font-bold">{a.action}</td>
                  <td className="py-3 pr-3">{a.target}</td>
                  <td className="py-3 pr-3 font-mono text-slate-600">{a.ip}</td>
                  <td className="py-3"><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
