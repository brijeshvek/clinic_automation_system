import { Cloud, Download, FileText, FolderOpen, Lock, Plus, ShieldCheck } from "lucide-react";
import { KpiCard, PageHeader, printDocument, SectionCard, StatusBadge } from "../components/ErpUi";

const DOCS = [
  { id: "DOC-2026-8814", title: "Comprehensive 2D-Echo & Doppler Study Report.pdf", patient: "Amit Desai (PAT-1003)", cat: "Cardiology Diagnostics", size: "3.8 MB • v1.2 Signed" },
  { id: "DOC-2026-8813", title: "Digital E-Prescription RX-2026-0842.pdf", patient: "Amit Desai (PAT-1003)", cat: "Prescriptions", size: "420 KB • v1.0 Final" },
  { id: "DOC-2026-8812", title: "Complete Lipid Profile & HbA1c Lab Report.pdf", patient: "Priya Shah (PAT-1002)", cat: "Biochemistry Lab", size: "1.4 MB • v1.1 Signed" },
  { id: "DOC-2026-8811", title: "Pre-Operative Laparoscopy Consent Form (Signed).pdf", patient: "Rahul Patel (PAT-1001)", cat: "Consents & Legal", size: "890 KB • v1.0 Scanned" },
];

export function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents Management"
        subtitle="Securely manage, upload, search, and access clinic documents, patient medical records, and diagnostic archives."
        actions={
          <button type="button" className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white">
            <Plus className="h-3.5 w-3.5" /> Upload Document
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL DOCUMENTS" value="28,490" badge="+12.4%" subtext="MoM archive" icon={FolderOpen} accent="blue" />
        <KpiCard label="PATIENT EHR FILES" value="19,240" subtext="67.5% of total" icon={FileText} accent="teal" />
        <KpiCard label="DIAGNOSTIC & LABS" value="5,840" badge="99.2%" subtext="NABL Verified" icon={ShieldCheck} accent="blue" />
        <KpiCard label="RECENT (48H)" value="412" subtext="28 Awaiting Review" icon={FileText} accent="amber" />
        <KpiCard label="PENDING SIGN-OFF" value="34" subtext="Action Req" icon={Lock} accent="red" />
        <KpiCard label="ENCRYPTED STORAGE" value="428.6 GB" subtext="42.8% of 1 TB Vault" icon={Cloud} accent="teal" />
      </div>

      <SectionCard
        title="Active File Inspection — #DOC-2026-8814 (NABL Verified)"
        subtitle="SHA-256: 7f8a9e...c412 • Terminal Session ID: TRM-DOC-MUM-8921"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#F4F7FE] p-5">
          <div>
            <p className="text-base font-bold text-slate-900">
              Comprehensive 2D-EchoCardiography &amp; Doppler Study Report.pdf
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Patient: Amit Desai (PAT-1003) • Uploaded: 28 Nov 2026 • Verified by Dr. Neha Patel (Chief Pathologist)
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              printDocument(
                "2D-ECHOCARDIOGRAPHY REPORT — #DOC-2026-8814",
                `<div style="font-size:12px;line-height:1.7;">
                  <div style="background:#F8FAFC;padding:12px;border-radius:8px;margin-bottom:14px;">
                    <strong>Patient:</strong> Amit Desai (PAT-1003) • Male, 45 Yrs • <strong>Ref By:</strong> Dr. Arjun Mehta
                  </div>
                  <p><strong>M-MODE &amp; 2D FINDINGS:</strong></p>
                  <ul><li>LVEDD: 4.8 cm (3.5–5.6)</li><li>LVEF (Simpson): 62% (Normal Left Ventricular Systolic Function)</li><li>No regional wall motion abnormality. No pericardial effusion.</li></ul>
                  <div style="margin-top:20px;text-align:right;"><strong>Dr. Neha Patel, MD</strong><br/><span style="font-size:11px;color:#0D9488;">NABL Verified • SHA-256: 7f8a9e...c412</span></div>
                </div>`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2.5 text-xs font-semibold text-white"
          >
            <Download className="h-3.5 w-3.5" /> Download Certified PDF
          </button>
        </div>
      </SectionCard>

      <SectionCard title="All Documents (28,490)">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Doc ID</th>
                <th className="py-3 pr-3">Document Title</th>
                <th className="py-3 pr-3">Patient / Subject</th>
                <th className="py-3 pr-3">Category</th>
                <th className="py-3">Size &amp; Version</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DOCS.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{d.id}</td>
                  <td className="py-3 pr-3 font-bold text-slate-900">{d.title}</td>
                  <td className="py-3 pr-3">{d.patient}</td>
                  <td className="py-3 pr-3"><StatusBadge status={d.cat} /></td>
                  <td className="py-3 font-semibold text-[#0D9488]">{d.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
