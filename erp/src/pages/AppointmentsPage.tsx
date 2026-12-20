import { useState } from "react";
import { Calendar, CheckCircle2, Clock, Download, Plus, Search, Users, X, XCircle } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { APPOINTMENTS_DATA } from "../data/erpData";

type Appt = (typeof APPOINTMENTS_DATA)[number] & { reason?: string; notes?: string };

const emptyAppt = {
  patient: "",
  patId: "PAT-1001",
  phone: "",
  doctor: "Dr. Arjun Mehta",
  dept: "General Medicine",
  room: "Room 101",
  time: "04:30 PM",
  slot: "Slot #12 (15m)",
  type: "New Visit",
  status: "Confirmed",
  payment: "Pending (₹600)",
  payMethod: "At Counter",
  reason: "",
  notes: "",
};

export function AppointmentsPage() {
  const [appts, setAppts] = useState<Appt[]>(APPOINTMENTS_DATA);
  const [view, setView] = useState<"List" | "Calendar" | "Schedule">("List");
  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Appt | null>(null);
  const [form, setForm] = useState(emptyAppt);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyAppt);
    setModalOpen(true);
  };

  const openEdit = (a: Appt) => {
    setEditing(a);
    setForm({
      patient: a.patient,
      patId: a.patId,
      phone: a.phone,
      doctor: a.doctor,
      dept: a.dept,
      room: a.room,
      time: a.time,
      slot: a.slot,
      type: a.type,
      status: a.status,
      payment: a.payment,
      payMethod: a.payMethod,
      reason: a.reason || "",
      notes: a.notes || "",
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setAppts((prev) =>
        prev.map((a) => (a.id === editing.id ? { ...a, ...form } : a))
      );
    } else {
      setAppts((prev) => [
        {
          id: `APT-${1030 + prev.length}`,
          token: `T-0${25 + prev.length}`,
          ...form,
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  const filtered = appts.filter((a) => {
    const mSearch =
      a.patient.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase());
    const mTab = statusTab === "All" || a.status.includes(statusTab);
    return mSearch && mTab;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Appointments"
        subtitle="Complete appointment booking, rescheduling, walk-in, follow-up, and multi-doctor schedule management."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-appointments.csv", filtered)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0F52BA]"
            >
              <Plus className="h-3.5 w-3.5" /> + Book Appointment
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL BOOKINGS" value={String(appts.length)} badge="+14%" subtext="Scheduled & Walk-ins" icon={Calendar} accent="blue" />
        <KpiCard label="CONFIRMED" value={String(appts.filter((a) => a.status === "Confirmed").length)} badge="Active" subtext="Confirmed slots" icon={CheckCircle2} accent="teal" />
        <KpiCard label="SCHEDULED" value={String(appts.filter((a) => a.status === "Scheduled").length)} subtext="Upcoming slots" icon={Clock} accent="blue" />
        <KpiCard label="WAITING ROOM" value={String(appts.filter((a) => a.status.includes("Waiting")).length)} subtext="Avg lobby wait: 14 min" icon={Users} accent="amber" />
        <KpiCard label="COMPLETED" value={String(appts.filter((a) => a.status === "Completed").length)} badge="Billed" subtext="Discharged & Rx issued" icon={CheckCircle2} accent="teal" />
        <KpiCard label="CANCELLED" value={String(appts.filter((a) => a.status === "Cancelled").length)} subtext="Cancelled / No-show" icon={XCircle} accent="red" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3">
        <div className="flex gap-1.5">
          {(["List", "Calendar", "Schedule"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold ${
                view === v ? "bg-blue-50 text-[#1A6BFF]" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {v} View
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-600">
          Active Day: Friday, 20 Nov 2026
        </span>
      </div>

      {view === "Calendar" ? (
        <SectionCard title="Calendar Slot View — Friday, 20 Nov 2026">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <div key={a.id} className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#1A6BFF]">{a.time}</span>
                  <StatusBadge status={a.status} />
                </div>
                <p className="mt-2 text-sm font-bold text-slate-900">{a.patient}</p>
                <p className="text-slate-600">{a.doctor} • {a.room}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      ) : (
        <SectionCard
          title="Scheduled Consultations"
          right={
            <div className="flex flex-wrap gap-2">
              {["All", "Confirmed", "Waiting", "Completed", "Cancelled"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setStatusTab(t)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusTab === t ? "bg-[#1A6BFF] text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        >
          <div className="mb-4 relative max-w-sm">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by APT-ID, patient name..."
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-[#1A6BFF]"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-3">Appointment ID</th>
                  <th className="py-3 pr-3">Patient Information</th>
                  <th className="py-3 pr-3">Doctor &amp; Department</th>
                  <th className="py-3 pr-3">Date &amp; Slot</th>
                  <th className="py-3 pr-3">Visit Type</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3 pr-3">Payment</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{a.id}</td>
                    <td className="py-3 pr-3">
                      <p className="font-bold text-slate-900">{a.patient}</p>
                      <p className="text-[11px] text-slate-500">{a.patId} • {a.phone}</p>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-slate-800">{a.doctor}</p>
                      <p className="text-[11px] text-slate-500">{a.dept} • {a.room}</p>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-semibold">{a.time}</p>
                      <p className="text-[11px] text-slate-500">{a.slot}</p>
                    </td>
                    <td className="py-3 pr-3">{a.type}</td>
                    <td className="py-3 pr-3"><StatusBadge status={a.status} /></td>
                    <td className="py-3 pr-3 font-semibold text-slate-800">{a.payment}</td>
                    <td className="py-3">
                      <RowActions
                        onEdit={() => openEdit(a)}
                        onDelete={() => setAppts((prev) => prev.filter((x) => x.id !== a.id))}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold">{editing ? `Edit Appointment (${editing.id})` : "Book Appointment"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div><label className="mb-1 block font-semibold">Patient Name *</label><input required type="text" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Patient ID</label><input type="text" value={form.patId} onChange={(e) => setForm({ ...form, patId: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Phone *</label><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Doctor *</label><select value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>Dr. Arjun Mehta</option><option>Dr. Neha Patel</option><option>Dr. Rajesh Rao</option><option>Dr. Ananya Sen</option></select></div>
                <div><label className="mb-1 block font-semibold">Department</label><input type="text" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Room</label><input type="text" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Time *</label><input required type="text" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Visit Type</label><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>New Visit</option><option>Follow-up</option><option>Walk-in</option><option>Emergency</option></select></div>
                <div><label className="mb-1 block font-semibold">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>Pending</option><option>Confirmed</option><option>Scheduled</option><option>Waiting (12m)</option><option>In-Progress</option><option>Completed</option><option>Cancelled</option><option>No Show</option></select></div>
                <div><label className="mb-1 block font-semibold">Payment</label><input type="text" value={form.payment} onChange={(e) => setForm({ ...form, payment: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div className="sm:col-span-2"><label className="mb-1 block font-semibold">Reason for Visit</label><input type="text" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-6 py-2 font-semibold text-white">{editing ? "Update Appointment" : "Confirm Booking"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
