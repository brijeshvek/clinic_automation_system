import { useState } from "react";
import { Building2, CheckCircle2, CreditCard, Download, Plus, Receipt, TrendingDown, TrendingUp, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { EXPENSES_DATA } from "../data/erpData";

type Expense = (typeof EXPENSES_DATA)[number] & { notes?: string };

export function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(EXPENSES_DATA);
  const [approved, setApproved] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState("Clinic Operations");
  const [vendor, setVendor] = useState("");
  const [method, setMethod] = useState("HDFC Main Op (•••• 8921)");
  const [date, setDate] = useState("Today");
  const [amount, setAmount] = useState("₹12,000");
  const [status, setStatus] = useState("Pending Approval");
  const [notes, setNotes] = useState("");

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setCat("Clinic Operations");
    setVendor("");
    setMethod("HDFC Main Op (•••• 8921)");
    setDate("Today");
    setAmount("₹12,000");
    setStatus("Pending Approval");
    setNotes("");
    setModalOpen(true);
  };

  const openEdit = (ex: Expense) => {
    setEditing(ex);
    setTitle(ex.title);
    setCat(ex.cat);
    setVendor(ex.vendor);
    setMethod(ex.method);
    setDate(ex.date);
    setAmount(ex.amount);
    setStatus(ex.status);
    setNotes(ex.notes || "");
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, cat, vendor, method, date, amount, status, notes };
    if (editing) {
      setExpenses((prev) =>
        prev.map((ex) => (ex.id === editing.id ? { ...ex, ...payload } : ex))
      );
    } else {
      setExpenses((prev) => [
        {
          id: `EXP-2026-${420 + prev.length}`,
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
        title="Expenses & Accounts"
        subtitle="Track clinic expenses, income, accounts, transactions, cash flow, and financial performance."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-expenses.csv", expenses)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" /> + Add Expense
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL INCOME" value="₹24,85,600" badge="+14.8%" subtext="vs last month" icon={TrendingUp} accent="teal" />
        <KpiCard label="TOTAL EXPENSES" value="₹16,42,150" subtext="5.2% vs budget • OPEX" icon={TrendingDown} accent="red" />
        <KpiCard label="NET OPERATING PROFIT" value="₹8,43,450" subtext="33.9% Net Margin" icon={Receipt} accent="blue" />
        <KpiCard label="CASH IN HAND" value="₹1,48,250" subtext="OPD & Pharmacy Balanced" icon={CreditCard} accent="teal" />
        <KpiCard label="BANK BALANCE" value="₹18,92,400" subtext="HDFC Main + ICICI Escrow" icon={Building2} accent="blue" />
        <KpiCard label="OUTSTANDING PAYABLES" value="₹3,42,800" subtext="14 Vendor Invoices" icon={CreditCard} accent="red" />
      </div>

      <SectionCard
        title="Fast-Track Expense Requisition — #EXP-2026-0419"
        subtitle="Payee: Inox Air Products Ltd. • Disbursing: HDFC Operational A/c (•••• 8921)"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Item &amp; Specification</th>
                  <th className="py-2.5 pr-3">Qty</th>
                  <th className="py-2.5 pr-3">Unit Rate</th>
                  <th className="py-2.5">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 font-bold">Liquid Medical Oxygen (LMO) 99.5%</td><td>500 L</td><td>₹85.00</td><td className="font-bold">₹42,500.00</td></tr>
                <tr><td className="py-2.5 font-bold">High Pressure Cryogenic Cylinder Valve</td><td>4 Nos</td><td>₹1,800.00</td><td className="font-bold">₹7,200.00</td></tr>
                <tr><td className="py-2.5 font-bold">NABL Calibration &amp; Cryogenic Safety</td><td>1 Job</td><td>₹5,500.00</td><td className="font-bold">₹5,500.00</td></tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-[#F4F7FE] p-5 lg:col-span-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span>Taxable Base Value</span><span>₹55,200.00</span></div>
              <div className="flex justify-between"><span>GST Input Tax (CGST+SGST)</span><span>₹6,624.00</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                <span>Net Payable</span><span className="text-[#1A6BFF]">₹61,824.00</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setApproved(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-3 text-xs font-bold text-white"
            >
              <CheckCircle2 className="h-4 w-4" />
              {approved ? "Voucher Approved & Disbursed ✓" : "Approve & Disburse Voucher (₹61,824.00)"}
            </button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="All Expenses">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Expense ID</th>
                <th className="py-3 pr-3">Date</th>
                <th className="py-3 pr-3">Title &amp; Category</th>
                <th className="py-3 pr-3">Vendor / Payee</th>
                <th className="py-3 pr-3">Amount</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((ex) => (
                <tr key={ex.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{ex.id}</td>
                  <td className="py-3 pr-3">{ex.date}</td>
                  <td className="py-3 pr-3"><p className="font-bold">{ex.title}</p><p className="text-[11px] text-slate-500">{ex.cat}</p></td>
                  <td className="py-3 pr-3">{ex.vendor}</td>
                  <td className="py-3 pr-3 font-bold">{ex.amount}</td>
                  <td className="py-3 pr-3"><StatusBadge status={ex.status} /></td>
                  <td className="py-3">
                    <RowActions
                      onEdit={() => openEdit(ex)}
                      onDelete={() => setExpenses((prev) => prev.filter((x) => x.id !== ex.id))}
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
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editing ? `Edit Expense (${editing.id})` : "Add Clinic Expense"}
                </h2>
                <p className="text-xs text-slate-500">Record vendor payment, category, account, and approval status</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Expense Title *</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Liquid Medical Oxygen Refill" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Category</label>
                  <select value={cat} onChange={(e) => setCat(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                    <option>Clinic Operations</option>
                    <option>Medical Supplies</option>
                    <option>Pharmacy Purchase</option>
                    <option>Equipment &amp; Maintenance</option>
                    <option>Staff Payroll</option>
                    <option>Utilities &amp; Rent</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Vendor / Payee *</label>
                  <input required type="text" value={vendor} onChange={(e) => setVendor(e.target.value)} placeholder="e.g. Inox Air Products Ltd." className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Payment Account / Method</label>
                  <select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                    <option>HDFC Main Op (•••• 8921)</option>
                    <option>ICICI Escrow (•••• 4410)</option>
                    <option>Petty Cash Drawer</option>
                    <option>UPI Corporate</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Expense Date</label>
                  <input type="text" value={date} onChange={(e) => setDate(e.target.value)} placeholder="20 Nov 2026" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Amount *</label>
                  <input required type="text" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="₹12,000" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Approval Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                    <option>Pending Approval</option><option>Approved</option><option>Partially Paid</option><option>Paid</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Voucher Notes / Invoice Ref</label>
                <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="GST invoice number, approval remarks..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2" />
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#1A6BFF] px-5 py-2 font-semibold text-white hover:bg-[#0F52BA]">
                  {editing ? "Update Expense" : "Save Expense"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
