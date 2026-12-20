import { useState } from "react";
import { CheckCircle2, Clock, Download, FileText, Plus, Printer, Send, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, printDocument, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";

type RxItem = {
  id: string;
  patient: string;
  patId: string;
  doctor: string;
  dept: string;
  date: string;
  meds: string;
  follow: string;
  status: string;
  diagnosis: string;
  medicineName: string;
  genericName: string;
  strength: string;
  dosageForm: string;
  frequency: string;
  durationDays: string;
  quantity: string;
  foodInstruction: string;
  notes: string;
};

const INITIAL_RX_LIST: RxItem[] = [
  {
    id: "RX-2026-0842",
    patient: "Amit Desai",
    patId: "PAT-1003 • M/45",
    doctor: "Dr. Arjun Mehta",
    dept: "General Med",
    date: "20 Nov 2026 • 10:45 AM",
    meds: "3 Meds",
    follow: "04 Dec 2026",
    status: "Issued",
    diagnosis: "Essential Hypertension Grade 1",
    medicineName: "Telmisartan",
    genericName: "Telmisartan",
    strength: "40 mg",
    dosageForm: "Tablet",
    frequency: "1-0-0 (OD)",
    durationDays: "30 Days",
    quantity: "30 Tabs",
    foodInstruction: "After Breakfast",
    notes: "Monitor home BP daily and review Lipid Profile.",
  },
  {
    id: "RX-2026-0841",
    patient: "Rahul Patel",
    patId: "PAT-1001 • M/32",
    doctor: "Dr. Arjun Mehta",
    dept: "General Med",
    date: "20 Nov 2026 • 09:45 AM",
    meds: "2 Meds",
    follow: "27 Nov 2026",
    status: "Completed",
    diagnosis: "Acute Upper Respiratory Infection",
    medicineName: "Azithromycin",
    genericName: "Azithromycin Dihydrate",
    strength: "500 mg",
    dosageForm: "Tablet",
    frequency: "1-0-0 (OD)",
    durationDays: "5 Days",
    quantity: "5 Tabs",
    foodInstruction: "1 hr Before Meal",
    notes: "Warm saline gargles twice daily.",
  },
  {
    id: "RX-2026-0840",
    patient: "Priya Shah",
    patId: "PAT-1002 • F/06",
    doctor: "Dr. Neha Patel",
    dept: "Pediatrics",
    date: "20 Nov 2026 • 10:15 AM",
    meds: "2 Meds",
    follow: "25 Nov 2026",
    status: "Pending",
    diagnosis: "Reactive Airway Disease",
    medicineName: "Montelukast + Levocetirizine",
    genericName: "Montelukast Sodium",
    strength: "4 mg",
    dosageForm: "Syrup",
    frequency: "0-0-1 (HS)",
    durationDays: "10 Days",
    quantity: "1 Bottle",
    foodInstruction: "Bedtime",
    notes: "Avoid cold beverages.",
  },
  {
    id: "RX-2026-0839",
    patient: "Kiran Joshi",
    patId: "PAT-1004 • M/09",
    doctor: "Dr. Neha Patel",
    dept: "Pediatrics",
    date: "20 Nov 2026 • 11:20 AM",
    meds: "3 Meds",
    follow: "05 Dec 2026",
    status: "Completed",
    diagnosis: "Post-Viral Weakness",
    medicineName: "Zinc + Multivitamin",
    genericName: "Multivitamin Complex",
    strength: "5 ml",
    dosageForm: "Syrup",
    frequency: "1-0-0 (OD)",
    durationDays: "15 Days",
    quantity: "1 Bottle",
    foodInstruction: "After Lunch",
    notes: "Encourage adequate oral fluids.",
  },
];

export function PrescriptionsPage() {
  const [rxList, setRxList] = useState<RxItem[]>(INITIAL_RX_LIST);
  const [dispatched, setDispatched] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<RxItem | null>(null);
  const [patient, setPatient] = useState("");
  const [patId, setPatId] = useState("");
  const [doctor, setDoctor] = useState("Dr. Arjun Mehta");
  const [dept, setDept] = useState("General Med");
  const [diagnosis, setDiagnosis] = useState("");
  const [medicineName, setMedicineName] = useState("");
  const [genericName, setGenericName] = useState("");
  const [strength, setStrength] = useState("500 mg");
  const [dosageForm, setDosageForm] = useState("Tablet");
  const [frequency, setFrequency] = useState("1-0-1 (BD)");
  const [durationDays, setDurationDays] = useState("5 Days");
  const [quantity, setQuantity] = useState("10 Tabs");
  const [foodInstruction, setFoodInstruction] = useState("After Food");
  const [follow, setFollow] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("Issued");

  const openCreate = () => {
    setEditing(null);
    setPatient("");
    setPatId("PAT-1005 • F/58");
    setDoctor("Dr. Arjun Mehta");
    setDept("General Med");
    setDiagnosis("");
    setMedicineName("");
    setGenericName("");
    setStrength("500 mg");
    setDosageForm("Tablet");
    setFrequency("1-0-1 (BD)");
    setDurationDays("5 Days");
    setQuantity("10 Tabs");
    setFoodInstruction("After Food");
    setFollow("30 Nov 2026");
    setNotes("");
    setStatus("Issued");
    setModalOpen(true);
  };

  const openEdit = (r: RxItem) => {
    setEditing(r);
    setPatient(r.patient);
    setPatId(r.patId);
    setDoctor(r.doctor);
    setDept(r.dept);
    setDiagnosis(r.diagnosis);
    setMedicineName(r.medicineName);
    setGenericName(r.genericName);
    setStrength(r.strength);
    setDosageForm(r.dosageForm);
    setFrequency(r.frequency);
    setDurationDays(r.durationDays);
    setQuantity(r.quantity);
    setFoodInstruction(r.foodInstruction);
    setFollow(r.follow);
    setNotes(r.notes);
    setStatus(r.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      patient,
      patId: patId || "PAT-NEW",
      doctor,
      dept,
      diagnosis,
      medicineName,
      genericName,
      strength,
      dosageForm,
      frequency,
      durationDays,
      quantity,
      foodInstruction,
      follow,
      notes,
      status,
      meds: `${medicineName} (${strength})`,
    };
    if (editing) {
      setRxList((prev) => prev.map((r) => (r.id === editing.id ? { ...r, ...payload } : r)));
    } else {
      setRxList((prev) => [
        {
          id: `RX-2026-${843 + prev.length}`,
          date: "Today • Just now",
          ...payload,
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Prescriptions"
        subtitle="Create, manage, review, and track patient prescriptions with automated safety checks."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-prescriptions.csv", rxList)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
            >
              <Plus className="h-3.5 w-3.5" /> + Create Prescription
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="TOTAL PRESCRIPTIONS" value={String(rxList.length)} badge="+18%" subtext="All-time active records" icon={FileText} accent="blue" />
        <KpiCard label="ISSUED / ACTIVE" value={String(rxList.filter((r) => r.status === "Issued").length)} badge="Ready" subtext="Issued for dispensing" icon={Clock} accent="teal" />
        <KpiCard label="PENDING REVIEW" value={String(rxList.filter((r) => r.status === "Pending").length)} badge="Needs Review" subtext="Awaiting doctor sign-off" icon={Clock} accent="red" />
        <KpiCard label="COMPLETED" value={String(rxList.filter((r) => r.status === "Completed").length)} badge="94% Fulfillment" subtext="Dispensed & patient verified" icon={CheckCircle2} accent="teal" />
      </div>

      {/* Active Prescription Workspace */}
      <SectionCard
        title="Active Prescription Workspace — RX-2026-0842"
        subtitle="Issued / Ready for Pharmacy • Author: Dr. Arjun Mehta • Linked: CON-1003"
        right={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                printDocument(
                  "PRESCRIPTION — RX-2026-0842",
                  `<div style="font-size:12px;line-height:1.6;">
                    <div style="display:flex;justify-content:space-between;background:#F8FAFC;padding:12px;border-radius:8px;margin-bottom:14px;">
                      <div><strong>Patient:</strong> Amit Desai (PAT-1003) • 45 Yrs / Male • Blood: B+<br/><strong>Allergies:</strong> <span style="color:#DC2626;">Penicillin, Sulfa</span></div>
                      <div style="text-align:right;"><strong>Rx No:</strong> RX-2026-0842<br/><strong>Doctor:</strong> Dr. Arjun Mehta, MD</div>
                    </div>
                    <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:16px;">
                      <thead><tr style="border-bottom:1px solid #CBD5E1;text-align:left;"><th style="padding:6px 0;">Medication</th><th>Sig / Instructions</th><th>Qty</th></tr></thead>
                      <tbody>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:8px 0;"><strong>1. Telmisartan 40mg Tablet</strong></td><td>1 tab once daily (OD) • Morning After Food • 30 Days</td><td>30 Tabs</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:8px 0;"><strong>2. Amlodipine 5mg Tablet</strong></td><td>1 tab once daily (OD) • Bedtime • 30 Days</td><td>30 Tabs</td></tr>
                        <tr><td style="padding:8px 0;"><strong>3. Paracetamol 650mg Tablet</strong></td><td>1 tab SOS for severe headache • 5 Days</td><td>10 Tabs</td></tr>
                      </tbody>
                    </table>
                    <div style="background:#ECFDF5;padding:10px;border-radius:8px;font-size:11px;color:#065F46;"><strong>Follow-Up:</strong> 04 Dec 2026 • Review BP log &amp; serum electrolytes.</div>
                    <div style="margin-top:24px;text-align:right;"><strong>Dr. Arjun Mehta, MD</strong><br/><span style="font-size:11px;color:#0D9488;">Digitally Signed • Reg: MMC-49281-A</span></div>
                  </div>`
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              <Printer className="h-3.5 w-3.5" /> Print Rx Slip
            </button>
            <button
              type="button"
              onClick={() => setDispatched(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <Send className="h-3.5 w-3.5" /> {dispatched ? "Sent to Pharmacy ✓" : "Send to In-house Pharmacy"}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {[
              { n: "1", med: "Telmisartan 40mg Tablet", gen: "Generic: Telmisartan • Oral • Tablet", dose: "1 tab once daily (OD) • Morning After Food • 30 Days (Qty: 30 Tabs)" },
              { n: "2", med: "Amlodipine 5mg Tablet", gen: "Generic: Amlodipine Besylate • Oral • Tablet", dose: "1 tab once daily (OD) • Bedtime • 30 Days (Qty: 30 Tabs)" },
              { n: "3", med: "Paracetamol 650mg Tablet", gen: "Generic: Paracetamol • Oral • Tablet", dose: "1 tab SOS as needed for severe headache (Max 3/day) • 5 Days (Qty: 10 Tabs)" },
            ].map((m) => (
              <div key={m.n} className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-4 text-xs">
                <p className="font-bold text-slate-900">{m.n}. {m.med} <span className="ml-2 font-normal text-slate-500">{m.gen}</span></p>
                <p className="mt-1 text-slate-600">{m.dose}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 lg:col-span-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
              <p className="font-bold text-emerald-800">✓ Safety Verification Passed (SAFE)</p>
              <ul className="mt-2 space-y-1 text-emerald-700">
                <li>• No Penicillin/Sulfa derivatives detected</li>
                <li>• No severe drug-drug interactions found</li>
                <li>• Dosage matched with renal profile eGFR 82</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 text-xs">
              <p className="text-slate-500">PRESCRIBER SIGNATURE</p>
              <p className="mt-1 font-bold text-slate-900">Dr. Arjun Mehta, MD</p>
              <p className="text-[11px] text-[#0D9488]">Digitally Signed • Reg: MMC-49281-A</p>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title={`All Prescriptions (${rxList.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Rx ID</th>
                <th className="py-3 pr-3">Patient</th>
                <th className="py-3 pr-3">Doctor &amp; Dept</th>
                <th className="py-3 pr-3">Medication &amp; Sig</th>
                <th className="py-3 pr-3">Follow-Up</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rxList.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3">
                    <p className="font-bold text-[#1A6BFF]">{r.id}</p>
                    <p className="text-[11px] text-slate-500">{r.date}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-bold">{r.patient}</p>
                    <p className="text-[11px] text-slate-500">{r.patId}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold">{r.doctor}</p>
                    <p className="text-[11px] text-slate-500">{r.dept}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold">{r.medicineName} {r.strength} ({r.dosageForm})</p>
                    <p className="text-[11px] text-slate-500">{r.frequency} • {r.durationDays} • {r.foodInstruction}</p>
                  </td>
                  <td className="py-3 pr-3">{r.follow}</td>
                  <td className="py-3 pr-3"><StatusBadge status={r.status} /></td>
                  <td className="py-3">
                    <RowActions
                      onEdit={() => openEdit(r)}
                      onDelete={() => setRxList((prev) => prev.filter((x) => x.id !== r.id))}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editing ? `Edit Prescription (${editing.id})` : "Create Electronic Prescription"}
                </h2>
                <p className="text-xs text-slate-500">Complete medication dosage, generic, strength, frequency, and food instructions</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Patient Name *</label>
                  <input required type="text" value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="e.g. Amit Desai" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Patient ID / Age &amp; Gender</label>
                  <input type="text" value={patId} onChange={(e) => setPatId(e.target.value)} placeholder="PAT-1003 • M/45" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Prescribing Doctor</label>
                  <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2">
                    <option>Dr. Arjun Mehta</option>
                    <option>Dr. Neha Patel</option>
                    <option>Dr. Vikram Shah</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Department &amp; Diagnosis</label>
                  <input type="text" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="e.g. Essential Hypertension" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F7FE] p-3.5 space-y-3">
                <p className="text-[11px] font-bold uppercase text-slate-500">Medication Details</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Medicine Brand Name *</label>
                    <input required type="text" value={medicineName} onChange={(e) => setMedicineName(e.target.value)} placeholder="e.g. Telmisartan 40" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Generic Name</label>
                    <input type="text" value={genericName} onChange={(e) => setGenericName(e.target.value)} placeholder="e.g. Telmisartan" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">Strength</label>
                      <input type="text" value={strength} onChange={(e) => setStrength(e.target.value)} placeholder="40 mg" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">Dosage Form</label>
                      <select value={dosageForm} onChange={(e) => setDosageForm(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2">
                        <option>Tablet</option><option>Capsule</option><option>Syrup</option><option>Injection</option><option>Inhaler</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">Frequency</label>
                      <input type="text" value={frequency} onChange={(e) => setFrequency(e.target.value)} placeholder="1-0-1 (BD)" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold text-slate-700">Duration &amp; Qty</label>
                      <input type="text" value={durationDays} onChange={(e) => setDurationDays(e.target.value)} placeholder="30 Days" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Quantity to Dispense</label>
                    <input type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="30 Tabs" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2" />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">Food Instruction</label>
                    <select value={foodInstruction} onChange={(e) => setFoodInstruction(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <option>After Food</option><option>Before Food</option><option>Empty Stomach</option><option>Bedtime</option><option>SOS (As Needed)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Follow-up Date</label>
                  <input type="text" value={follow} onChange={(e) => setFollow(e.target.value)} placeholder="04 Dec 2026" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Prescription Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2">
                    <option>Issued</option><option>Pending</option><option>Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">Doctor Notes / Special Instructions</label>
                <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Additional clinical guidance for patient or pharmacist..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-5 py-2 font-semibold text-white hover:bg-[#0F52BA]">
                  {editing ? "Update Prescription" : "Issue Prescription"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
