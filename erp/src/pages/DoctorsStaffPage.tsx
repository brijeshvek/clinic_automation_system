import { useState } from "react";
import { Calendar, Download, Plus, Search, Stethoscope, UserCheck, Users, UserX, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { STAFF_DATA } from "../data/erpData";

type Staff = (typeof STAFF_DATA)[number] & {
  qualification?: string;
  specialization?: string;
  experience?: string;
  consultationFee?: string;
  availableDays?: string;
  timeSlots?: string;
  room?: string;
};

const emptyStaffForm = {
  name: "",
  role: "Doctor",
  title: "",
  dept: "General Medicine",
  reg: "",
  qualification: "MBBS, MD",
  specialization: "General Medicine",
  experience: "5 Years",
  phone: "",
  email: "",
  consultationFee: "₹600",
  availableDays: "Mon – Sat",
  timeSlots: "09:00 AM – 02:00 PM",
  room: "Room 101",
  avail: "Available",
  status: "Active",
};

export function DoctorsStaffPage() {
  const [staff, setStaff] = useState<Staff[]>(STAFF_DATA);
  const [tab, setTab] = useState("All Staff");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Staff>(STAFF_DATA[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Staff | null>(null);
  const [form, setForm] = useState(emptyStaffForm);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyStaffForm);
    setModalOpen(true);
  };

  const openEdit = (s: Staff) => {
    setEditing(s);
    setForm({
      name: s.name,
      role: s.role,
      title: s.title,
      dept: s.dept,
      reg: s.reg,
      qualification: s.qualification || "MBBS, MD",
      specialization: s.specialization || s.dept,
      experience: s.experience || "8+ Years",
      phone: s.phone,
      email: s.email,
      consultationFee: s.consultationFee || "₹600",
      availableDays: s.availableDays || "Mon – Sat",
      timeSlots: s.timeSlots || "09:00 AM – 02:00 PM",
      room: s.room || "Room 101",
      avail: s.avail,
      status: s.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setStaff((prev) =>
        prev.map((s) => (s.id === editing.id ? { ...s, ...form } : s))
      );
    } else {
      const initials = form.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      setStaff((prev) => [
        {
          id: `EMP-${1001 + prev.length}`,
          initials: initials || "DR",
          joined: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
          ...form,
          title: form.title || form.specialization,
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  const filtered = staff.filter((s) => {
    const mTab =
      tab === "All Staff" ||
      (tab === "Doctors" && s.role === "Doctor") ||
      (tab === "Other Staff" && s.role !== "Doctor");
    const mSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.dept.toLowerCase().includes(search.toLowerCase());
    return mTab && mSearch;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctors & Staff"
        subtitle="Complete medical faculty & staff management with qualifications, registration, fees, schedules, and availability."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-staff.csv", filtered)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
            >
              <Plus className="h-3.5 w-3.5" /> Add New Staff / Doctor
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL STAFF" value={String(staff.length)} subtext="Registered team" icon={Users} accent="blue" />
        <KpiCard label="TOTAL DOCTORS" value={String(staff.filter((s) => s.role === "Doctor").length)} subtext="Medical consultants" icon={Stethoscope} accent="blue" />
        <KpiCard label="ACTIVE STAFF" value={String(staff.filter((s) => s.status === "Active").length)} subtext="Operational" icon={UserCheck} accent="teal" />
        <KpiCard label="AVAILABLE TODAY" value={String(staff.filter((s) => s.avail === "Available").length)} subtext="On duty" icon={Calendar} accent="blue" />
        <KpiCard label="ON LEAVE" value={String(staff.filter((s) => s.avail === "On Leave").length)} subtext="Approved absence" icon={UserX} accent="red" />
        <KpiCard label="IN CONSULTATION" value={String(staff.filter((s) => s.avail === "In Consultation").length)} subtext="OPD rooms active" icon={Stethoscope} accent="teal" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard
          title="Staff Directory"
          className="lg:col-span-8"
          right={
            <div className="flex flex-wrap gap-1.5">
              {["All Staff", "Doctors", "Other Staff"].map((t) => (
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
          <div className="mb-4 relative max-w-xs">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or department..."
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-3">Emp ID</th>
                  <th className="py-3 pr-3">Staff / Doctor</th>
                  <th className="py-3 pr-3">Department</th>
                  <th className="py-3 pr-3">Contact</th>
                  <th className="py-3 pr-3">Availability</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-blue-50/40">
                    <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{s.id}</td>
                    <td className="py-3 pr-3">
                      <p className="font-bold text-slate-900">{s.name}</p>
                      <p className="text-[11px] text-slate-500">{s.role} • {s.reg}</p>
                    </td>
                    <td className="py-3 pr-3">{s.dept}</td>
                    <td className="py-3 pr-3">
                      <p>{s.phone}</p>
                      <p className="text-[11px] text-slate-500">{s.email}</p>
                    </td>
                    <td className="py-3 pr-3"><StatusBadge status={s.avail} /></td>
                    <td className="py-3 pr-3"><StatusBadge status={s.status} /></td>
                    <td className="py-3">
                      <RowActions
                        onView={() => setSelected(s)}
                        onEdit={() => openEdit(s)}
                        onDelete={() => setStaff((prev) => prev.filter((x) => x.id !== s.id))}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Practitioner Profile" subtitle="Active Roster" className="lg:col-span-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#F4F7FE] p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A6BFF] text-sm font-bold text-white">
              {selected.initials}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{selected.name}</p>
              <p className="text-xs text-slate-500">{selected.title}</p>
              <p className="text-[11px] font-semibold text-[#1A6BFF]">{selected.reg}</p>
            </div>
          </div>

          <div className="mt-4 space-y-2.5 text-xs text-slate-700">
            <p><strong>Qualification:</strong> {selected.qualification || "MBBS, MD"}</p>
            <p><strong>Department:</strong> {selected.dept} ({selected.room || "Room 101"})</p>
            <p><strong>Available Days:</strong> {selected.availableDays || "Mon – Sat"}</p>
            <p><strong>Time Slots:</strong> {selected.timeSlots || "09:00 AM – 02:00 PM"}</p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] text-slate-500">First Visit</p><p className="text-base font-extrabold">{selected.consultationFee || "₹600"}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] text-slate-500">Follow-up (10d)</p><p className="text-base font-extrabold">₹350</p></div>
            </div>
          </div>
        </SectionCard>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold">{editing ? `Edit Staff / Doctor (${editing.id})` : "Add New Doctor / Staff"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div><label className="mb-1 block font-semibold">Full Name *</label><input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Role *</label><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>Doctor</option><option>Receptionist</option><option>Nurse</option><option>Pharmacist</option><option>Lab Technician</option><option>Accountant</option><option>Administrator</option></select></div>
                <div><label className="mb-1 block font-semibold">Department *</label><input required type="text" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Qualification</label><input type="text" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Specialization</label><input type="text" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Experience</label><input type="text" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Registration / License No</label><input type="text" value={form.reg} onChange={(e) => setForm({ ...form, reg: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Phone *</label><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Email *</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Consultation Fee</label><input type="text" value={form.consultationFee} onChange={(e) => setForm({ ...form, consultationFee: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Available Days</label><input type="text" value={form.availableDays} onChange={(e) => setForm({ ...form, availableDays: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Available Time Slots</label><input type="text" value={form.timeSlots} onChange={(e) => setForm({ ...form, timeSlots: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Clinic Room / Location</label><input type="text" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Availability</label><select value={form.avail} onChange={(e) => setForm({ ...form, avail: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>Available</option><option>In Consultation</option><option>On Break</option><option>On Leave</option></select></div>
                <div><label className="mb-1 block font-semibold">Account Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>Active</option><option>Inactive</option></select></div>
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-6 py-2 font-semibold text-white">{editing ? "Update Staff" : "Save Staff"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
