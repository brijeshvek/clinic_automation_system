import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, CreditCard, Download, FileText, Plus, Printer, RotateCcw, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, printDocument, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { INVOICES_DATA } from "../data/erpData";

type Invoice = (typeof INVOICES_DATA)[number];

const emptyInv = {
  patient: "",
  patId: "PAT-1001",
  doctor: "Dr. Arjun Mehta",
  dept: "General Medicine",
  date: "Today",
  total: "₹1,200",
  paid: "Paid ₹0",
  due: "Due ₹1,200",
  status: "Pending",
};

export function BillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(INVOICES_DATA);
  const [payMethod, setPayMethod] = useState("UPI / QR");
  const [settled, setSettled] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Invoice | null>(null);
  const [form, setForm] = useState(emptyInv);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyInv);
    setModalOpen(true);
  };

  const openEdit = (inv: Invoice) => {
    setEditing(inv);
    setForm({
      patient: inv.patient,
      patId: inv.patId,
      doctor: inv.doctor,
      dept: inv.dept,
      date: inv.date,
      total: inv.total,
      paid: inv.paid,
      due: inv.due,
      status: inv.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === editing.id ? { ...inv, ...form } : inv))
      );
    } else {
      setInvoices((prev) => [
        { id: `INV-2026-${1049 + prev.length}`, ...form },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing & Payments"
        subtitle="Manage patient invoices, payments, receipts, refunds, outstanding dues, and financial transactions."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-invoices.csv", invoices)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" /> + Create Invoice
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TODAY'S REVENUE" value="₹1,28,450" badge="+18.2%" subtext="vs yesterday" icon={CreditCard} accent="teal" />
        <KpiCard label="TOTAL INVOICES" value={String(178 + invoices.length)} subtext="This Month" icon={FileText} accent="blue" />
        <KpiCard label="PAID INVOICES" value={String(invoices.filter((i) => i.status === "Paid").length)} badge="80.4%" subtext="Collection Rate" icon={CheckCircle2} accent="teal" />
        <KpiCard label="PENDING PAYMENTS" value={String(invoices.filter((i) => i.status === "Pending").length)} subtext="Awaiting" icon={Clock} accent="amber" />
        <KpiCard label="OVERDUE DUES" value={String(invoices.filter((i) => i.status.includes("Overdue")).length)} subtext="Past due" icon={AlertTriangle} accent="red" />
        <KpiCard label="TOTAL REFUNDS" value="₹6,200" subtext="3 Processed This Month" icon={RotateCcw} accent="blue" />
      </div>

      <SectionCard
        title="Fast-Track Billing & Checkout Terminal — #INV-2026-1048"
        subtitle="Amit Desai (PAT-1003) • Dr. Arjun Mehta (General Medicine) • Partially Paid — Balance Due"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Service / Item Description</th>
                  <th className="py-2.5 pr-3">Unit Price</th>
                  <th className="py-2.5 pr-3">Discount</th>
                  <th className="py-2.5 pr-3">GST (5%)</th>
                  <th className="py-2.5">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 font-bold">Consultation Fee — Dr. Arjun Mehta</td><td>₹800.00</td><td>₹0.00</td><td>₹0.00</td><td className="font-bold">₹800.00</td></tr>
                <tr><td className="py-2.5 font-bold">Complete Lipid Profile Lab</td><td>₹1,200.00</td><td>-₹100.00</td><td>₹55.00</td><td className="font-bold">₹1,155.00</td></tr>
                <tr><td className="py-2.5 font-bold">HbA1c Glycated Hemoglobin</td><td>₹650.00</td><td>-₹50.00</td><td>₹30.00</td><td className="font-bold">₹630.00</td></tr>
                <tr><td className="py-2.5 font-bold">Pharmacy Dispense RX-2026-0842</td><td>₹340.00</td><td>-₹40.00</td><td>₹55.00</td><td className="font-bold">₹355.00</td></tr>
                <tr><td className="py-2.5 font-bold">ECG Procedure (12-Lead)</td><td>₹500.00</td><td>₹0.00</td><td>₹25.00</td><td className="font-bold">₹525.00</td></tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-[#F4F7FE] p-5 lg:col-span-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span>Grand Total</span><span className="font-bold">₹3,465.00</span></div>
              <div className="flex justify-between text-emerald-700"><span>Advance / Paid (UPI)</span><span>₹2,000.00</span></div>
              <div className="flex justify-between rounded-xl bg-red-50 px-3 py-2 font-extrabold text-red-600">
                <span>Balance Due</span><span>{settled ? "₹0.00" : "₹1,465.00"}</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {["UPI / QR", "Cash", "Card", "Bank Transfer"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayMethod(m)}
                  className={`rounded-xl border py-2 text-xs font-semibold ${
                    payMethod === m ? "border-[#1A6BFF] bg-[#1A6BFF] text-white" : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSettled(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-3 text-xs font-bold text-white"
            >
              {settled ? "✓ Payment Recorded & Receipt Issued" : "Record Payment & Issue Receipt (₹1,465.00)"}
            </button>
            <button
              type="button"
              onClick={() =>
                printDocument(
                  "TAX INVOICE — #INV-2026-1048",
                  `<div style="font-size:12px;line-height:1.6;">
                    <div style="display:flex;justify-content:space-between;background:#F8FAFC;padding:12px;border-radius:8px;margin-bottom:14px;">
                      <div><strong>Billed To:</strong> Amit Desai (PAT-1003)<br/>Male, 45 Yrs • +91 98201 44521</div>
                      <div style="text-align:right;"><strong>Invoice #:</strong> INV-2026-1048<br/><strong>Physician:</strong> Dr. Arjun Mehta</div>
                    </div>
                    <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:14px;">
                      <thead><tr style="border-bottom:1px solid #CBD5E1;text-align:left;"><th style="padding:6px 0;">Service / Item</th><th>Price</th><th>Discount</th><th>GST</th><th style="text-align:right;">Total</th></tr></thead>
                      <tbody>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">Consultation Fee — Dr. Arjun Mehta</td><td>₹800.00</td><td>₹0.00</td><td>₹0.00</td><td style="text-align:right;">₹800.00</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">Complete Lipid Profile Lab</td><td>₹1,200.00</td><td>-₹100.00</td><td>₹55.00</td><td style="text-align:right;">₹1,155.00</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">HbA1c Glycated Hemoglobin</td><td>₹650.00</td><td>-₹50.00</td><td>₹30.00</td><td style="text-align:right;">₹630.00</td></tr>
                        <tr style="border-bottom:1px solid #F1F5F9;"><td style="padding:6px 0;">Pharmacy Dispense RX-2026-0842</td><td>₹340.00</td><td>-₹40.00</td><td>₹55.00</td><td style="text-align:right;">₹355.00</td></tr>
                        <tr><td style="padding:6px 0;">ECG Procedure (12-Lead)</td><td>₹500.00</td><td>₹0.00</td><td>₹25.00</td><td style="text-align:right;">₹525.00</td></tr>
                      </tbody>
                    </table>
                    <div style="text-align:right;font-size:13px;border-top:2px solid #E2E8F0;padding-top:10px;">
                      <div><strong>Grand Total:</strong> ₹3,465.00</div>
                      <div style="color:#0D9488;"><strong>Paid (UPI):</strong> ₹2,000.00</div>
                      <div style="color:#DC2626;font-size:15px;"><strong>Balance Due:</strong> ${settled ? "₹0.00 (Settled)" : "₹1,465.00"}</div>
                    </div>
                  </div>`
                )
              }
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700"
            >
              <Printer className="h-3.5 w-3.5" /> Print A4 Invoice
            </button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="All Invoices">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Invoice #</th>
                <th className="py-3 pr-3">Patient</th>
                <th className="py-3 pr-3">Doctor &amp; Dept</th>
                <th className="py-3 pr-3">Date</th>
                <th className="py-3 pr-3">Total Amount</th>
                <th className="py-3 pr-3">Paid / Due</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{inv.id}</td>
                  <td className="py-3 pr-3"><p className="font-bold">{inv.patient}</p><p className="text-[11px] text-slate-500">{inv.patId}</p></td>
                  <td className="py-3 pr-3"><p className="font-semibold">{inv.doctor}</p><p className="text-[11px] text-slate-500">{inv.dept}</p></td>
                  <td className="py-3 pr-3">{inv.date}</td>
                  <td className="py-3 pr-3 font-bold">{inv.total}</td>
                  <td className="py-3 pr-3"><p className="text-emerald-700">{inv.paid}</p><p className="text-[11px] text-red-600">{inv.due}</p></td>
                  <td className="py-3 pr-3"><StatusBadge status={inv.status} /></td>
                  <td className="py-3">
                    <RowActions
                      onEdit={() => openEdit(inv)}
                      onDelete={() => setInvoices((prev) => prev.filter((x) => x.id !== inv.id))}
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
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold">{editing ? `Edit Invoice (${editing.id})` : "Create Invoice"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div><label className="mb-1 block font-semibold">Patient Name *</label><input required type="text" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Patient ID</label><input type="text" value={form.patId} onChange={(e) => setForm({ ...form, patId: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Doctor</label><input type="text" value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Department</label><input type="text" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Total Amount *</label><input required type="text" value={form.total} onChange={(e) => setForm({ ...form, total: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Paid Amount</label><input type="text" value={form.paid} onChange={(e) => setForm({ ...form, paid: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Due Amount</label><input type="text" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Date</label><input type="text" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2"><option>Pending</option><option>Partially Paid</option><option>Paid</option><option>Overdue (9d)</option><option>Refunded</option></select></div>
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-6 py-2 font-semibold text-white">{editing ? "Update Invoice" : "Save Invoice"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
