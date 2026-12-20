import { useState } from "react";
import { CheckCircle2, Clock, Download, FlaskConical, Plus, Printer, ShieldAlert, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, printDocument, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { LAB_REQUESTS } from "../data/erpData";

type LabRequestItem = (typeof LAB_REQUESTS)[number] & {
  category?: string;
  sampleType?: string;
  observedValue?: string;
  unit?: string;
  refRange?: string;
};

export function LaboratoryPage() {
  const [orders, setOrders] = useState<LabRequestItem[]>(
    LAB_REQUESTS.map((l) => ({
      ...l,
      category: "Biochemistry / Hematology",
      sampleType: "EDTA + Fluoride Blood",
      observedValue: "Pending",
      unit: "mg/dL",
      refRange: "Standard",
    }))
  );
  const [approved, setApproved] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<LabRequestItem | null>(null);
  const [patient, setPatient] = useState("");
  const [patId, setPatId] = useState("");
  const [doctor, setDoctor] = useState("Dr. Arjun Mehta");
  const [tests, setTests] = useState("");
  const [category, setCategory] = useState("Biochemistry");
  const [sampleType, setSampleType] = useState("EDTA Whole Blood");
  const [priority, setPriority] = useState("Routine");
  const [sampleStatus, setSampleStatus] = useState("Collected");
  const [processing, setProcessing] = useState("Processing");
  const [reportStatus, setReportStatus] = useState("Pending");
  const [observedValue, setObservedValue] = useState("");
  const [unit, setUnit] = useState("mg/dL");
  const [refRange, setRefRange] = useState("");

  const openCreate = () => {
    setEditing(null);
    setPatient("");
    setPatId("PAT-1006");
    setDoctor("Dr. Arjun Mehta");
    setTests("");
    setCategory("Biochemistry");
    setSampleType("EDTA Whole Blood");
    setPriority("Routine");
    setSampleStatus("Pending Collection");
    setProcessing("Pending");
    setReportStatus("Pending");
    setObservedValue("");
    setUnit("mg/dL");
    setRefRange("");
    setModalOpen(true);
  };

  const openEdit = (l: LabRequestItem) => {
    setEditing(l);
    setPatient(l.patient);
    setPatId(l.patId);
    setDoctor(l.doctor);
    setTests(l.tests);
    setCategory(l.category || "Biochemistry");
    setSampleType(l.sampleType || "EDTA Whole Blood");
    setPriority(l.priority);
    setSampleStatus(l.sample);
    setProcessing(l.processing);
    setReportStatus(l.report);
    setObservedValue(l.observedValue || "");
    setUnit(l.unit || "mg/dL");
    setRefRange(l.refRange || "");
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      patient,
      patId: patId || "PAT-NEW",
      doctor,
      tests,
      category,
      sampleType,
      priority,
      sample: sampleStatus,
      processing,
      report: reportStatus,
      observedValue,
      unit,
      refRange,
    };
    if (editing) {
      setOrders((prev) => prev.map((o) => (o.id === editing.id ? { ...o, ...payload } : o)));
    } else {
      setOrders((prev) => [
        {
          id: `LAB-REQ-2026-${420 + prev.length}`,
          bar: `#BAR-${882915 + prev.length}`,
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
        title="Laboratory Management"
        subtitle="Manage laboratory tests, test requests, sample collection, analyzer processing, and diagnostic reports."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-lab-orders.csv", orders)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F52BA]"
            >
              <Plus className="h-3.5 w-3.5" /> + Create Test Request
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL REQUESTS" value={String(orders.length)} badge="+24" subtext="This week" icon={FlaskConical} accent="blue" />
        <KpiCard label="TODAY'S REQUESTS" value="42" subtext="18 Walk-ins • 24 OPD" icon={Clock} accent="teal" />
        <KpiCard label="PENDING COLLECTION" value={String(orders.filter((o) => o.sample.includes("Pending")).length)} badge="3 Urgent" subtext="Phlebotomy bay" icon={ShieldAlert} accent="red" />
        <KpiCard label="UNDER PROCESSING" value={String(orders.filter((o) => o.processing === "Processing").length)} subtext="Roche / Sysmex Analyzers" icon={FlaskConical} accent="blue" />
        <KpiCard label="PENDING VERIFICATION" value={String(orders.filter((o) => o.report === "Pending").length)} subtext="Pathologist Sign-off" icon={Clock} accent="amber" />
        <KpiCard label="COMPLETED TODAY" value={String(orders.filter((o) => o.report === "Verified" || o.report === "Completed").length)} badge="96.7% SLA" subtext="Turnaround SLA" icon={CheckCircle2} accent="teal" />
      </div>

      {/* Real-Time Parameter Entry */}
      <SectionCard
        title="LAB-REQ-2026-0419 (#BAR-882910) — Amit Desai"
        subtitle="Processing in Automated Analyzer • EDTA + Fluoride Vacutainers (12h Fasting Confirmed)"
        right={
          <button
            type="button"
            onClick={() => setApproved(true)}
            className="rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0D9488]"
          >
            {approved ? "✓ Report Approved & Dispatched" : "✓ Approve & Dispatch Digital Report"}
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Test Name / Biomarker</th>
                  <th className="py-2.5 pr-3">Result</th>
                  <th className="py-2.5 pr-3">Ref Range</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 font-bold">Serum Cholesterol</td><td className="font-bold text-red-600">214 mg/dL</td><td>&lt; 200 mg/dL</td><td><StatusBadge status="HIGH" /></td></tr>
                <tr><td className="py-2.5 font-bold">Serum Triglycerides</td><td className="font-bold text-red-600">182 mg/dL</td><td>&lt; 150 mg/dL</td><td><StatusBadge status="HIGH" /></td></tr>
                <tr><td className="py-2.5 font-bold">HDL Cholesterol</td><td className="font-bold text-emerald-700">42 mg/dL</td><td>&gt; 40 mg/dL</td><td><StatusBadge status="OPTIMAL" /></td></tr>
                <tr><td className="py-2.5 font-bold">Fasting Blood Glucose</td><td className="font-bold text-amber-600">118 mg/dL</td><td>70–99 mg/dL</td><td><StatusBadge status="IMPAIRED" /></td></tr>
                <tr><td className="py-2.5 font-bold">Serum Creatinine</td><td className="font-bold text-emerald-700">1.1 mg/dL</td><td>0.7–1.3 mg/dL</td><td><StatusBadge status="NORMAL" /></td></tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-xs">
              <p className="font-bold text-red-700">Clinical Flags Detected</p>
              <p className="mt-1 text-red-800">
                Borderline Dyslipidemia &amp; Diabetic Monitoring: Elevate priority for HbA1c verification.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                printDocument(
                  "NABL DIAGNOSTIC LAB REPORT — LAB-REQ-2026-0419",
                  `<div style="font-size:12px;line-height:1.6;">
                    <div style="display:flex;justify-content:space-between;background:#F8FAFC;padding:12px;border-radius:8px;margin-bottom:14px;">
                      <div><strong>Patient:</strong> Amit Desai (PAT-1003) • 45 Yrs / Male<br/><strong>Sample Barcode:</strong> #BAR-882910 (12h Fasting)</div>
                      <div style="text-align:right;"><strong>Referred By:</strong> Dr. Arjun Mehta, MD<br/><strong>NABL ISO-15189 Certified</strong></div>
                    </div>
                    <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:16px;">
                      <thead><tr style="border-bottom:1px solid #CBD5E1;text-align:left;"><th style="padding:6px 0;">Biomarker / Investigation</th><th>Observed</th><th>Reference Range</th><th>Status</th></tr></thead>
                      <tbody>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">Serum Cholesterol</td><td style="color:#DC2626;font-weight:700;">214 mg/dL</td><td>&lt; 200 mg/dL</td><td>HIGH</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">Serum Triglycerides</td><td style="color:#DC2626;font-weight:700;">182 mg/dL</td><td>&lt; 150 mg/dL</td><td>HIGH</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">HDL Cholesterol</td><td style="color:#0D9488;font-weight:700;">42 mg/dL</td><td>&gt; 40 mg/dL</td><td>OPTIMAL</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">Fasting Blood Glucose</td><td style="color:#D97706;font-weight:700;">118 mg/dL</td><td>70–99 mg/dL</td><td>IMPAIRED</td></tr>
                        <tr><td style="padding:6px 0;">Serum Creatinine</td><td style="color:#0D9488;font-weight:700;">1.1 mg/dL</td><td>0.7–1.3 mg/dL</td><td>NORMAL</td></tr>
                      </tbody>
                    </table>
                    <div style="margin-top:20px;text-align:right;"><strong>Dr. Rajesh Rao, MD</strong><br/><span style="font-size:11px;color:#0D9488;">Consultant Pathologist • Verified &amp; Digitally Signed</span></div>
                  </div>`
                )
              }
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700"
            >
              <Printer className="h-3.5 w-3.5" /> Print Barcodes &amp; Certified PDF
            </button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title={`Test Requests (${orders.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Request ID</th>
                <th className="py-3 pr-3">Patient</th>
                <th className="py-3 pr-3">Requested Tests</th>
                <th className="py-3 pr-3">Doctor</th>
                <th className="py-3 pr-3">Sample</th>
                <th className="py-3 pr-3">Report Status</th>
                <th className="py-3 pr-3">Priority</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3"><p className="font-bold text-[#1A6BFF]">{l.id}</p><p className="text-[11px] text-slate-500">{l.bar}</p></td>
                  <td className="py-3 pr-3"><p className="font-bold">{l.patient}</p><p className="text-[11px] text-slate-500">{l.patId}</p></td>
                  <td className="py-3 pr-3">
                    <p className="font-medium">{l.tests}</p>
                    {l.observedValue && l.observedValue !== "Pending" && (
                      <p className="text-[11px] text-slate-500">Result: {l.observedValue} {l.unit}</p>
                    )}
                  </td>
                  <td className="py-3 pr-3">{l.doctor}</td>
                  <td className="py-3 pr-3"><StatusBadge status={l.sample} /></td>
                  <td className="py-3 pr-3"><StatusBadge status={l.report} /></td>
                  <td className="py-3 pr-3"><StatusBadge status={l.priority} /></td>
                  <td className="py-3">
                    <RowActions
                      onEdit={() => openEdit(l)}
                      onDelete={() => setOrders((prev) => prev.filter((x) => x.id !== l.id))}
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
                  {editing ? `Edit Lab Request & Result (${editing.id})` : "Create Laboratory Test Request"}
                </h2>
                <p className="text-xs text-slate-500">Order diagnostic tests, track sample collection, and record observed results</p>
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
                  <label className="mb-1 block font-semibold text-slate-700">Patient ID</label>
                  <input type="text" value={patId} onChange={(e) => setPatId(e.target.value)} placeholder="PAT-1003" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Referring Doctor</label>
                  <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2">
                    <option>Dr. Arjun Mehta</option><option>Dr. Neha Patel</option><option>Dr. Vikram Shah</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Test Category &amp; Priority</label>
                  <div className="grid grid-cols-2 gap-2">
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2">
                      <option>Biochemistry</option><option>Hematology</option><option>Microbiology</option><option>Pathology</option><option>Radiology</option>
                    </select>
                    <select value={priority} onChange={(e) => setPriority(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2">
                      <option>Routine</option><option>Urgent</option><option>STAT</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">Requested Tests / Investigations *</label>
                <input required type="text" value={tests} onChange={(e) => setTests(e.target.value)} placeholder="e.g. Lipid Profile, HbA1c, CBC, Serum Creatinine" className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Sample Type</label>
                  <input type="text" value={sampleType} onChange={(e) => setSampleType(e.target.value)} placeholder="EDTA Whole Blood" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Sample Status</label>
                  <select value={sampleStatus} onChange={(e) => setSampleStatus(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                    <option>Pending Collection</option><option>Collected</option><option>Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Report Status</label>
                  <select value={reportStatus} onChange={(e) => setReportStatus(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                    <option>Pending</option><option>Processing</option><option>Completed</option><option>Verified</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F7FE] p-3.5">
                <p className="mb-2 text-[11px] font-bold uppercase text-slate-500">Observed Result Entry (Optional)</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">Observed Value</label>
                    <input type="text" value={observedValue} onChange={(e) => setObservedValue(e.target.value)} placeholder="e.g. 214" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">Unit</label>
                    <input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="mg/dL" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">Reference Range</label>
                    <input type="text" value={refRange} onChange={(e) => setRefRange(e.target.value)} placeholder="< 200 mg/dL" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-5 py-2 font-semibold text-white hover:bg-[#0F52BA]">
                  {editing ? "Update Lab Request" : "Create Test Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
