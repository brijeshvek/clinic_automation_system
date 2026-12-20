import { useState } from "react";
import { Download, Plus, Search, UserCheck, UserPlus, Users, UserX, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { PATIENTS_DATA } from "../data/erpData";

type Patient = (typeof PATIENTS_DATA)[number];

const emptyForm = {
  name: "",
  profileImage: "",
  dob: "",
  gender: "Male",
  blood: "O+",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  emergencyContact: "",
  allergies: "",
  existingConditions: "",
  currentMedications: "",
  previousSurgeries: "",
  familyHistory: "",
  medicalHistory: "",
  status: "Active",
};

export function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(PATIENTS_DATA);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"All" | "Active" | "Inactive">("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Patient | null>(null);
  const [viewing, setViewing] = useState<Patient | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (p: Patient) => {
    setEditing(p);
    setForm({
      name: p.name,
      profileImage: p.profileImage || "",
      dob: p.dob || "",
      gender: p.gender,
      blood: p.blood,
      phone: p.phone,
      email: p.email || "",
      address: p.address || "",
      city: p.city || "",
      state: p.state || "",
      country: p.country || "India",
      emergencyContact: p.emergencyContact || "",
      allergies: p.allergies || "",
      existingConditions: p.existingConditions || "",
      currentMedications: p.currentMedications || "",
      previousSurgeries: p.previousSurgeries || "",
      familyHistory: p.familyHistory || "",
      medicalHistory: p.medicalHistory || "",
      status: p.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const calcAge = form.dob
      ? Math.max(0, new Date().getFullYear() - new Date(form.dob).getFullYear())
      : 30;

    if (editing) {
      setPatients((prev) =>
        prev.map((p) => (p.id === editing.id ? { ...p, ...form, age: calcAge } : p))
      );
    } else {
      const nextId = `PAT-${1001 + patients.length}`;
      setPatients((prev) => [
        {
          id: nextId,
          uhid: `NX-${90220 + prev.length}`,
          tag: "New",
          age: calcAge,
          lastVisit: "Today",
          doctor: "Dr. Arjun Mehta",
          regDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
          ...form,
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  const filtered = patients.filter((p) => {
    const mTab = tab === "All" || p.status === tab;
    const q = search.toLowerCase();
    const mSearch =
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.phone.includes(search) ||
      p.city.toLowerCase().includes(q) ||
      p.allergies.toLowerCase().includes(q);
    return mTab && mSearch;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        subtitle="Complete patient registry with demographics, address, emergency contacts, allergies, and full clinical history."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-patients.csv", filtered)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0F52BA]"
            >
              <Plus className="h-3.5 w-3.5" /> Add New Patient
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="TOTAL REGISTRY" value={String(2452 + patients.length)} subtext="+12.8% vs last month" icon={Users} accent="blue" />
        <KpiCard label="NEW THIS MONTH" value="186" subtext="+15.2% registration velocity" icon={UserPlus} accent="teal" />
        <KpiCard label="ACTIVE PATIENTS" value={String(patients.filter((p) => p.status === "Active").length)} badge="Healthy" subtext="Active records" icon={UserCheck} accent="blue" />
        <KpiCard label="INACTIVE RECORDS" value={String(patients.filter((p) => p.status === "Inactive").length)} subtext="Re-engagement follow-up" icon={UserX} accent="red" />
      </div>

      <SectionCard
        title="Patient Registry"
        right={
          <div className="flex flex-wrap gap-2">
            {(["All", "Active", "Inactive"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  tab === t ? "bg-[#1A6BFF] text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        }
      >
        <div className="mb-4 relative max-w-md">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, ID, phone, city, or allergy..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-10 pr-4 text-xs outline-none focus:border-[#1A6BFF]"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Patient ID</th>
                <th className="py-3 pr-3">Full Name &amp; DOB</th>
                <th className="py-3 pr-3">Contact (Mobile / Email)</th>
                <th className="py-3 pr-3">Address &amp; Location</th>
                <th className="py-3 pr-3">Emergency Contact</th>
                <th className="py-3 pr-3">Blood &amp; Allergies</th>
                <th className="py-3 pr-3">Clinical History &amp; Meds</th>
                <th className="py-3 pr-3">Reg. Date</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-3">
                    <p className="font-bold text-[#1A6BFF]">{p.id}</p>
                    <p className="text-[10px] text-slate-500">{p.uhid}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-900">{p.name}</p>
                    <p className="text-[11px] text-slate-500">{p.gender}, {p.age} yrs • DOB: {p.dob || "—"}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-800">{p.phone}</p>
                    <p className="text-[11px] text-slate-500">{p.email || "—"}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-medium text-slate-800">{p.address || "—"}</p>
                    <p className="text-[11px] text-slate-500">{[p.city, p.state, p.country].filter(Boolean).join(", ")}</p>
                  </td>
                  <td className="py-3 pr-3 text-slate-700">{p.emergencyContact || "—"}</td>
                  <td className="py-3 pr-3">
                    <span className="font-bold text-[#1A6BFF]">{p.blood}</span>
                    <p className="text-[11px] text-red-600">Allergy: {p.allergies || "None"}</p>
                  </td>
                  <td className="py-3 pr-3 max-w-[220px]">
                    <p className="truncate font-semibold text-slate-800" title={p.existingConditions}>{p.existingConditions || "No conditions"}</p>
                    <p className="truncate text-[11px] text-slate-500" title={p.currentMedications}>Meds: {p.currentMedications || "None"}</p>
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{p.regDate}</td>
                  <td className="py-3 pr-3"><StatusBadge status={p.status} /></td>
                  <td className="py-3">
                    <RowActions
                      onView={() => setViewing(p)}
                      onEdit={() => openEdit(p)}
                      onDelete={() => setPatients((prev) => prev.filter((x) => x.id !== p.id))}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Complete Create / Edit Patient Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? `Edit Patient (${editing.id})` : "Register New Patient"}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 text-xs">
              {/* Section 1: Identity & Contact */}
              <div>
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#1A6BFF]">
                  1. Basic &amp; Contact Information
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-semibold">Full Name *</label>
                    <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Mobile Number *</label>
                    <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Email Address</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Date of Birth</label>
                    <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Gender</label>
                    <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Blood Group</label>
                    <select value={form.blood} onChange={(e) => setForm({ ...form, blood: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                      <option>O+</option><option>A+</option><option>B+</option><option>AB+</option><option>O-</option><option>A-</option><option>B-</option><option>AB-</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Profile Image URL</label>
                    <input type="text" value={form.profileImage} onChange={(e) => setForm({ ...form, profileImage: e.target.value })} placeholder="https://..." className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Emergency Contact</label>
                    <input type="text" value={form.emergencyContact} onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })} placeholder="Name & Phone" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Patient Status</label>
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                      <option>Active</option><option>Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Address */}
              <div>
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                  2. Address &amp; Location
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block font-semibold">Street Address</label>
                    <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">City</label>
                    <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">State</label>
                    <input type="text" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Country</label>
                    <input type="text" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                </div>
              </div>

              {/* Section 3: Medical History */}
              <div>
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#1A6BFF]">
                  3. Clinical &amp; Medical History
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-semibold">Allergies</label>
                    <input type="text" value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="e.g. Penicillin, Dust" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Existing Conditions</label>
                    <input type="text" value={form.existingConditions} onChange={(e) => setForm({ ...form, existingConditions: e.target.value })} placeholder="e.g. Diabetes, Hypertension" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Current Medications</label>
                    <input type="text" value={form.currentMedications} onChange={(e) => setForm({ ...form, currentMedications: e.target.value })} placeholder="e.g. Metformin 500mg" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Previous Surgeries</label>
                    <input type="text" value={form.previousSurgeries} onChange={(e) => setForm({ ...form, previousSurgeries: e.target.value })} placeholder="e.g. Appendectomy (2015)" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Family Medical History</label>
                    <input type="text" value={form.familyHistory} onChange={(e) => setForm({ ...form, familyHistory: e.target.value })} placeholder="e.g. Father: Hypertension" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">General Medical History Notes</label>
                    <input type="text" value={form.medicalHistory} onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">
                  Cancel
                </button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-6 py-2 font-semibold text-white hover:bg-[#0F52BA]">
                  {editing ? "Update Patient Record" : "Save Patient Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Patient Details Modal */}
      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{viewing.name}</h2>
                <p className="text-xs text-[#1A6BFF] font-semibold">{viewing.id} • UHID: {viewing.uhid} • Registered: {viewing.regDate}</p>
              </div>
              <button type="button" onClick={() => setViewing(null)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="grid grid-cols-1 gap-3 text-xs text-slate-700 sm:grid-cols-2">
              <p><strong>DOB / Age / Gender:</strong> {viewing.dob || "—"} ({viewing.age} yrs, {viewing.gender})</p>
              <p><strong>Blood Group:</strong> {viewing.blood}</p>
              <p><strong>Mobile:</strong> {viewing.phone}</p>
              <p><strong>Email:</strong> {viewing.email || "—"}</p>
              <p className="sm:col-span-2"><strong>Address:</strong> {[viewing.address, viewing.city, viewing.state, viewing.country].filter(Boolean).join(", ")}</p>
              <p className="sm:col-span-2"><strong>Emergency Contact:</strong> {viewing.emergencyContact || "—"}</p>
              <p><strong>Allergies:</strong> <span className="text-red-600 font-semibold">{viewing.allergies || "None"}</span></p>
              <p><strong>Existing Conditions:</strong> {viewing.existingConditions || "None"}</p>
              <p><strong>Current Medications:</strong> {viewing.currentMedications || "None"}</p>
              <p><strong>Previous Surgeries:</strong> {viewing.previousSurgeries || "None"}</p>
              <p className="sm:col-span-2"><strong>Family Medical History:</strong> {viewing.familyHistory || "None"}</p>
              <p className="sm:col-span-2"><strong>Medical History:</strong> {viewing.medicalHistory || "—"}</p>
              <div className="pt-1"><StatusBadge status={viewing.status} /></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
