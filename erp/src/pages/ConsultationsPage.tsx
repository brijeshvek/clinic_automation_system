import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Download, FileText, Plus, Printer, Stethoscope, Users, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, printDocument, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";

type ConsultItem = {
  id: string;
  patient: string;
  patId: string;
  doctor: string;
  room: string;
  dept: string;
  time: string;
  dur: string;
  type: string;
  status: string;
  bp: string;
  pulse: string;
  temp: string;
  spo2: string;
  chiefComplaint: string;
  diagnosis: string;
  treatmentPlan: string;
  followUpDate: string;
};

const INITIAL_CONSULTS: ConsultItem[] = [
  {
    id: "CON-1001",
    patient: "Rahul Patel",
    patId: "PAT-1001 • M/32",
    doctor: "Dr. Arjun Mehta",
    room: "Room 101",
    dept: "General Medicine",
    time: "20 Nov 2026 • 09:30 AM",
    dur: "20 min",
    type: "New Visit",
    status: "Completed",
    bp: "122/80",
    pulse: "74",
    temp: "98.6",
    spo2: "99%",
    chiefComplaint: "Mild fever and seasonal cough for 2 days.",
    diagnosis: "Acute Upper Respiratory Tract Infection (J06.9)",
    treatmentPlan: "Oral antipyretics, steam inhalation, hydration.",
    followUpDate: "2026-11-27",
  },
  {
    id: "CON-1002",
    patient: "Priya Shah",
    patId: "PAT-1002 • F/06",
    doctor: "Dr. Neha Patel",
    room: "Room 102",
    dept: "Pediatrics",
    time: "20 Nov 2026 • 10:00 AM",
    dur: "15 min",
    type: "Follow-up",
    status: "Waiting",
    bp: "98/64",
    pulse: "92",
    temp: "99.1",
    spo2: "98%",
    chiefComplaint: "Follow-up for pediatric wheezing and appetite review.",
    diagnosis: "Mild Reactive Airway Disease",
    treatmentPlan: "Continue nebulization PRN and review in 5 days.",
    followUpDate: "2026-11-25",
  },
  {
    id: "CON-1003",
    patient: "Amit Desai",
    patId: "PAT-1003 • M/45",
    doctor: "Dr. Arjun Mehta",
    room: "Room 101",
    dept: "General Medicine",
    time: "20 Nov 2026 • 10:30 AM",
    dur: "18m (of 25m)",
    type: "New Visit",
    status: "In Progress",
    bp: "130/85",
    pulse: "78",
    temp: "98.4",
    spo2: "98%",
    chiefComplaint: "Recurrent episodic headache and fatigue for past 5 days.",
    diagnosis: "Essential (Primary) Hypertension - Grade 1 (I10)",
    treatmentPlan: "Start Telmisartan 40mg OD, daily BP log, Lipid Profile & HbA1c.",
    followUpDate: "2026-12-04",
  },
  {
    id: "CON-1004",
    patient: "Kiran Joshi",
    patId: "PAT-1004 • M/09",
    doctor: "Dr. Neha Patel",
    room: "Room 102",
    dept: "Pediatrics",
    time: "20 Nov 2026 • 11:00 AM",
    dur: "15 min",
    type: "Follow-up",
    status: "Completed",
    bp: "100/66",
    pulse: "88",
    temp: "98.2",
    spo2: "99%",
    chiefComplaint: "Routine post-viral recovery check.",
    diagnosis: "Resolved Viral Pyrexia",
    treatmentPlan: "Multivitamin syrup for 15 days.",
    followUpDate: "2026-12-05",
  },
  {
    id: "CON-1005",
    patient: "Meera Shah",
    patId: "PAT-1005 • F/58",
    doctor: "Dr. Arjun Mehta",
    room: "Room 101",
    dept: "General Medicine",
    time: "20 Nov 2026 • 11:15 AM",
    dur: "22 min",
    type: "Urgent",
    status: "In Progress",
    bp: "148/92",
    pulse: "84",
    temp: "98.8",
    spo2: "97%",
    chiefComplaint: "Dizziness and elevated blood sugar readings at home.",
    diagnosis: "Uncontrolled Type 2 Diabetes Mellitus (E11.65)",
    treatmentPlan: "Titrate Metformin, order Fasting Glucose & Renal Panel.",
    followUpDate: "2026-11-24",
  },
];

export function ConsultationsPage() {
  const [consults, setConsults] = useState<ConsultItem[]>(INITIAL_CONSULTS);
  const [signed, setSigned] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ConsultItem | null>(null);
  const [patient, setPatient] = useState("");
  const [patId, setPatId] = useState("");
  const [doctor, setDoctor] = useState("Dr. Arjun Mehta");
  const [room, setRoom] = useState("Room 101");
  const [dept, setDept] = useState("General Medicine");
  const [visitType, setVisitType] = useState("New Visit");
  const [dur, setDur] = useState("20 min");
  const [bp, setBp] = useState("120/80");
  const [pulse, setPulse] = useState("76");
  const [temp, setTemp] = useState("98.6");
  const [spo2, setSpo2] = useState("99%");
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatmentPlan, setTreatmentPlan] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [status, setStatus] = useState("In Progress");

  const openCreate = () => {
    setEditing(null);
    setPatient("");
    setPatId("PAT-1006 • M/35");
    setDoctor("Dr. Arjun Mehta");
    setRoom("Room 101");
    setDept("General Medicine");
    setVisitType("New Visit");
    setDur("20 min");
    setBp("120/80");
    setPulse("76");
    setTemp("98.6");
    setSpo2("99%");
    setChiefComplaint("");
    setDiagnosis("");
    setTreatmentPlan("");
    setFollowUpDate("");
    setStatus("In Progress");
    setModalOpen(true);
  };

  const openEdit = (c: ConsultItem) => {
    setEditing(c);
    setPatient(c.patient);
    setPatId(c.patId);
    setDoctor(c.doctor);
    setRoom(c.room);
    setDept(c.dept);
    setVisitType(c.type);
    setDur(c.dur);
    setBp(c.bp);
    setPulse(c.pulse);
    setTemp(c.temp);
    setSpo2(c.spo2);
    setChiefComplaint(c.chiefComplaint);
    setDiagnosis(c.diagnosis);
    setTreatmentPlan(c.treatmentPlan);
    setFollowUpDate(c.followUpDate);
    setStatus(c.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      patient,
      patId: patId || "PAT-NEW",
      doctor,
      room,
      dept,
      type: visitType,
      dur,
      bp,
      pulse,
      temp,
      spo2,
      chiefComplaint,
      diagnosis,
      treatmentPlan,
      followUpDate,
      status,
    };
    if (editing) {
      setConsults((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...payload } : c)));
    } else {
      setConsults((prev) => [
        {
          id: `CON-${1006 + prev.length}`,
          time: "Today • Just now",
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
        title="Consultations"
        subtitle="Manage patient consultations, clinical examinations, diagnoses, treatment plans, and follow-up visits."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-consultations.csv", consults)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
            >
              <Plus className="h-3.5 w-3.5" /> + Start Consultation
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL CONSULTS" value={String(consults.length)} badge="+14%" subtext="Today's consultations" icon={Stethoscope} accent="blue" />
        <KpiCard label="WAITING" value={String(consults.filter((c) => c.status === "Waiting").length)} subtext="In Lobby" icon={Clock} accent="amber" />
        <KpiCard label="IN PROGRESS" value={String(consults.filter((c) => c.status === "In Progress").length)} subtext="Rm 101-104 active" icon={Users} accent="teal" />
        <KpiCard label="COMPLETED" value={String(consults.filter((c) => c.status === "Completed").length)} subtext="Bills & Rx Discharged" icon={CheckCircle2} accent="teal" />
        <KpiCard label="PENDING NOTES" value="03" badge="Sign-off" subtext="Needs Doctor Sign-off" icon={FileText} accent="red" />
        <KpiCard label="FOLLOW-UPS" value="08" subtext="Next 7 Days scheduled" icon={Clock} accent="blue" />
      </div>

      {/* Active Consultation Workspace */}
      <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1A6BFF] text-sm font-bold text-white">
              AD
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">
                Amit Desai <span className="text-xs font-semibold text-[#1A6BFF]">PAT-1003 • Token #T-023 • APT-8930</span>
              </p>
              <p className="text-xs text-slate-500">
                Male • 45 Yrs • Rm 101 • Consulting: Dr. Arjun Mehta • Session Elapsed: 18m
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-red-600">
              <AlertTriangle className="h-3.5 w-3.5" /> Allergy: Penicillin, Sulfa
            </span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-[#1A6BFF]">Type 2 Diabetes (HbA1c 7.4)</span>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-[#0D9488]">Hypertension</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <p className="mb-2 text-xs font-bold uppercase text-slate-500">Current Patient Vitals</p>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {[
                  { k: "BP (Sys/Dia)", v: "130/85", u: "mmHg" },
                  { k: "Pulse", v: "78", u: "bpm" },
                  { k: "Temp", v: "98.4", u: "°F" },
                  { k: "Resp Rate", v: "16", u: "/min" },
                  { k: "SpO2", v: "98%", u: "Room Air" },
                  { k: "BMI", v: "25.1", u: "76kg/174cm" },
                ].map((vt) => (
                  <div key={vt.k} className="rounded-xl bg-[#F4F7FE] p-2.5 text-center">
                    <p className="text-[10px] text-slate-500">{vt.k}</p>
                    <p className="text-sm font-extrabold text-slate-900">{vt.v}</p>
                    <p className="text-[10px] text-slate-400">{vt.u}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-900">Chief Complaints &amp; Clinical History (Moderate 6/10)</p>
              <p className="mt-1 text-xs text-slate-600">
                &ldquo;Recurrent episodic headache and fatigue for past 5 days, aggravated by work screen time.&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-900">Provisional &amp; Final Diagnoses</p>
              <div className="mt-2 space-y-2 text-xs">
                <div className="rounded-lg bg-blue-50/70 p-2.5">
                  <strong className="text-[#1A6BFF]">Primary:</strong> Essential (Primary) Hypertension - Grade 1 (ICD-10: I10)
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <strong>Secondary:</strong> Tension-type Headache (ICD-10: G44.2)
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-900">Prescription (Rx)</p>
              <ul className="mt-2 space-y-2 text-xs">
                <li className="rounded-lg bg-[#F4F7FE] p-2.5">
                  <strong>1. Telmisartan 40mg Tablet</strong> — 1 tab OD • Morning After Food (30 Days)
                </li>
                <li className="rounded-lg bg-[#F4F7FE] p-2.5">
                  <strong>2. Paracetamol 650mg Tablet</strong> — 1 tab SOS for headache (5 Days)
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-900">Laboratory Requisitions (Order Sent)</p>
              <p className="mt-1 text-xs text-slate-600">• Lipid Profile - Fasting • Serum Creatinine &amp; eGFR • HbA1c</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  printDocument(
                    "CLINICAL PRESCRIPTION (Rx)",
                    `<div style="font-size:12px;line-height:1.6;">
                      <div style="display:flex;justify-content:space-between;background:#F8FAFC;padding:12px;border-radius:8px;margin-bottom:14px;">
                        <div><strong>Patient:</strong> Amit Desai (PAT-1003) • Male, 45 Yrs<br/><strong>Vitals:</strong> BP 130/85 • Pulse 78 • Temp 98.4°F • SpO2 98%</div>
                        <div style="text-align:right;"><strong>Doctor:</strong> Dr. Arjun Mehta, MD<br/><strong>Token:</strong> #T-023 • Room 101</div>
                      </div>
                      <div style="margin-bottom:12px;"><strong>Diagnosis:</strong> Essential Hypertension - Grade 1 (ICD-10: I10), Tension-type Headache</div>
                      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:16px;">
                        <thead><tr style="border-bottom:1px solid #CBD5E1;text-align:left;"><th style="padding:6px 0;">Medicine</th><th>Dosage &amp; Timing</th><th>Duration</th></tr></thead>
                        <tbody>
                          <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:8px 0;"><strong>1. Telmisartan 40mg Tab</strong></td><td>1 tab once daily (OD) • Morning After Food</td><td>30 Days (30 Tabs)</td></tr>
                          <tr><td style="padding:8px 0;"><strong>2. Paracetamol 650mg Tab</strong></td><td>1 tab SOS for severe headache</td><td>5 Days (10 Tabs)</td></tr>
                        </tbody>
                      </table>
                      <div><strong>Lab Requisitions:</strong> Lipid Profile (Fasting), Serum Creatinine &amp; eGFR, HbA1c</div>
                      <div style="margin-top:24px;text-align:right;"><strong>Dr. Arjun Mehta, MD</strong><br/><span style="font-size:11px;color:#0D9488;">Digitally Signed • Reg: MMC-49281-A</span></div>
                    </div>`
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700"
              >
                <Printer className="h-3.5 w-3.5" /> Print Rx Slip
              </button>
              <button
                type="button"
                onClick={() => setSigned(true)}
                className="flex-1 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0D9488]"
              >
                {signed ? "✓ Consultation Signed & Saved" : "✓ Complete Consultation & Sign"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Consultations Table */}
      <SectionCard title={`All Consultations (${consults.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Consultation ID</th>
                <th className="py-3 pr-3">Patient</th>
                <th className="py-3 pr-3">Doctor &amp; Room</th>
                <th className="py-3 pr-3">Department &amp; Vitals</th>
                <th className="py-3 pr-3">Diagnosis</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {consults.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3">
                    <p className="font-bold text-[#1A6BFF]">{c.id}</p>
                    <p className="text-[11px] text-slate-500">{c.time}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-900">{c.patient}</p>
                    <p className="text-[11px] text-slate-500">{c.patId}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold">{c.doctor}</p>
                    <p className="text-[11px] text-slate-500">{c.room} • {c.dur}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-medium">{c.dept}</p>
                    <p className="text-[11px] text-slate-500">BP {c.bp} • {c.pulse} bpm • {c.spo2}</p>
                  </td>
                  <td className="py-3 pr-3 max-w-[200px] truncate text-slate-700">{c.diagnosis || c.chiefComplaint}</td>
                  <td className="py-3 pr-3"><StatusBadge status={c.status} /></td>
                  <td className="py-3">
                    <RowActions
                      onEdit={() => openEdit(c)}
                      onDelete={() => setConsults((prev) => prev.filter((x) => x.id !== c.id))}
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
                  {editing ? `Edit Consultation (${editing.id})` : "Start New Consultation"}
                </h2>
                <p className="text-xs text-slate-500">Enter patient vitals, chief complaints, clinical diagnosis, and treatment plan</p>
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
                  <label className="mb-1 block font-semibold text-slate-700">Consulting Doctor</label>
                  <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2">
                    <option>Dr. Arjun Mehta</option>
                    <option>Dr. Neha Patel</option>
                    <option>Dr. Vikram Shah</option>
                    <option>Dr. Priya Nair</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Department</label>
                  <input type="text" value={dept} onChange={(e) => setDept(e.target.value)} placeholder="General Medicine" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Room &amp; Visit Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" value={room} onChange={(e) => setRoom(e.target.value)} placeholder="Room 101" className="rounded-xl border border-slate-200 px-3 py-2" />
                    <select value={visitType} onChange={(e) => setVisitType(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2">
                      <option>New Visit</option>
                      <option>Follow-up</option>
                      <option>Urgent</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Duration &amp; Status</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" value={dur} onChange={(e) => setDur(e.target.value)} placeholder="20 min" className="rounded-xl border border-slate-200 px-3 py-2" />
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2">
                      <option>Waiting</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F7FE] p-3">
                <p className="mb-2 text-[11px] font-bold uppercase text-slate-500">Vital Signs</p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">BP (mmHg)</label>
                    <input type="text" value={bp} onChange={(e) => setBp(e.target.value)} placeholder="120/80" className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">Pulse (bpm)</label>
                    <input type="text" value={pulse} onChange={(e) => setPulse(e.target.value)} placeholder="76" className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">Temp (°F)</label>
                    <input type="text" value={temp} onChange={(e) => setTemp(e.target.value)} placeholder="98.6" className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">SpO2</label>
                    <input type="text" value={spo2} onChange={(e) => setSpo2(e.target.value)} placeholder="99%" className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5" />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">Chief Complaints &amp; Symptoms *</label>
                <textarea required rows={2} value={chiefComplaint} onChange={(e) => setChiefComplaint(e.target.value)} placeholder="Describe symptoms, duration, and severity..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Provisional / Final Diagnosis (ICD-10)</label>
                  <input type="text" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="e.g. Essential Hypertension (I10)" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Follow-Up Date</label>
                  <input type="date" value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Treatment Plan &amp; Clinical Notes</label>
                <textarea rows={2} value={treatmentPlan} onChange={(e) => setTreatmentPlan(e.target.value)} placeholder="Medication advice, lab orders, diet/lifestyle instructions..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-5 py-2 font-semibold text-white hover:bg-[#0F52BA]">
                  {editing ? "Update Consultation" : "Save Consultation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
