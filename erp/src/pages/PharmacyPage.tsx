import { useState } from "react";
import { AlertTriangle, CheckCircle2, CreditCard, Download, Package, Pill, Plus, Search, X } from "lucide-react";
import { downloadCsv, KpiCard, PageHeader, RowActions, SectionCard, StatusBadge } from "../components/ErpUi";
import { PHARMACY_STOCK } from "../data/erpData";

type Med = (typeof PHARMACY_STOCK)[number];

const emptyMed = {
  sku: "",
  name: "",
  brand: "",
  cat: "Antibiotic",
  form: "Tablet (Strip of 10)",
  batch: "",
  exp: "Dec 2027",
  buy: "₹15.00",
  mrp: "₹25.00",
  stock: "100",
  reorder: "50",
  status: "In Stock",
};

export function PharmacyPage() {
  const [meds, setMeds] = useState<Med[]>(PHARMACY_STOCK);
  const [search, setSearch] = useState("");
  const [payMode, setPayMode] = useState<"Cash" | "UPI" | "Card">("UPI");
  const [dispensed, setDispensed] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Med | null>(null);
  const [form, setForm] = useState(emptyMed);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyMed, sku: `MED-0${900 + meds.length}` });
    setModalOpen(true);
  };

  const openEdit = (m: Med) => {
    setEditing(m);
    setForm({
      sku: m.sku,
      name: m.name,
      brand: m.brand,
      cat: m.cat,
      form: m.form,
      batch: m.batch,
      exp: m.exp,
      buy: m.buy,
      mrp: m.mrp,
      stock: String(m.stock),
      reorder: String(m.reorder),
      status: m.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numStock = Number(form.stock) || 0;
    const numReorder = Number(form.reorder) || 50;
    const autoStatus = numStock === 0 ? "Out of Stock" : numStock <= numReorder ? "Low Stock" : form.status;
    if (editing) {
      setMeds((prev) =>
        prev.map((m) =>
          m.sku === editing.sku
            ? { ...m, ...form, stock: numStock, reorder: numReorder, status: autoStatus }
            : m
        )
      );
    } else {
      setMeds((prev) => [
        { ...form, stock: numStock, reorder: numReorder, status: autoStatus },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  const filtered = meds.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pharmacy Management"
        subtitle="Manage medicines, inventory, POS sales, purchases, suppliers, and FIFO batch movements."
        actions={
          <>
            <button
              type="button"
              onClick={() => downloadCsv("nexvora-pharmacy-stock.csv", filtered)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" /> + Add Medicine
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL MEDICINES" value={String(836 + meds.length)} badge="+36" subtext="Active formulary" icon={Pill} accent="blue" />
        <KpiCard label="AVAILABLE STOCK" value="24,850" subtext="₹18.42 Lakh valuation" icon={Package} accent="teal" />
        <KpiCard label="LOW STOCK" value={String(meds.filter((m) => m.status === "Low Stock").length)} badge="Reorder" subtext="Needs Reorder" icon={AlertTriangle} accent="amber" />
        <KpiCard label="OUT OF STOCK" value={String(meds.filter((m) => m.status === "Out of Stock").length)} subtext="Immediate Requisition" icon={AlertTriangle} accent="red" />
        <KpiCard label="EXPIRING <60D" value={String(meds.filter((m) => m.status === "Expiring Soon").length)} subtext="Flagged for Return" icon={AlertTriangle} accent="amber" />
        <KpiCard label="TODAY'S SALES" value="₹42,850" subtext="38 Invoices (Avg ₹1,127)" icon={CreditCard} accent="teal" />
      </div>

      <SectionCard
        title="Live Prescription Dispense Terminal — RX-2026-0842"
        subtitle="Linked Patient: Amit Desai • PAT-1003 • Attending Doctor: Dr. Arjun Mehta"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Medicine Details</th>
                  <th className="py-2.5 pr-3">Batch &amp; Expiry</th>
                  <th className="py-2.5 pr-3">Qty</th>
                  <th className="py-2.5 pr-3">Unit Price</th>
                  <th className="py-2.5">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-3 pr-3 font-bold">Telmisartan 40mg Tab</td><td className="py-3 pr-3 text-slate-500">SP-9921 • Aug 2027</td><td className="py-3 pr-3">30</td><td className="py-3 pr-3">₹6.80</td><td className="py-3 font-bold">₹204.00</td></tr>
                <tr><td className="py-3 pr-3 font-bold">Amlodipine 5mg Tab</td><td className="py-3 pr-3 text-slate-500">CP-4012 • Nov 2026</td><td className="py-3 pr-3">30</td><td className="py-3 pr-3">₹3.20</td><td className="py-3 font-bold">₹96.00</td></tr>
                <tr><td className="py-3 pr-3 font-bold">Paracetamol 650mg Tab</td><td className="py-3 pr-3 text-slate-500">ML-8810 • Jan 2028</td><td className="py-3 pr-3">10</td><td className="py-3 pr-3">₹2.10</td><td className="py-3 font-bold">₹21.00</td></tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-[#F4F7FE] p-5 lg:col-span-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span>Subtotal</span><span>₹321.00</span></div>
              <div className="flex justify-between"><span>Integrated GST (12%)</span><span>₹38.52</span></div>
              <div className="flex justify-between text-emerald-700"><span>Clinic Loyalty Discount</span><span>- ₹19.52</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                <span>Net Payable</span><span>₹340.00</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {(["Cash", "UPI", "Card"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayMode(m)}
                  className={`rounded-xl border py-2 text-xs font-semibold ${
                    payMode === m ? "border-[#1A6BFF] bg-[#1A6BFF] text-white" : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setDispensed(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-3 text-xs font-bold text-white hover:bg-[#0D9488]"
            >
              <CheckCircle2 className="h-4 w-4" />
              {dispensed ? "Sale Completed & Dispensed ✓" : "Complete Sale & Dispense (₹340.00)"}
            </button>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Medicine Stock & Formulary Database"
        right={
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medicine or SKU..."
              className="rounded-xl border border-slate-200 py-1.5 pl-8 pr-3 text-xs outline-none"
            />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Medicine &amp; Brand</th>
                <th className="py-3 pr-3">Category &amp; Form</th>
                <th className="py-3 pr-3">Batch &amp; Expiry</th>
                <th className="py-3 pr-3">Buy / MRP</th>
                <th className="py-3 pr-3">Stock / Reorder</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((m) => (
                <tr key={m.sku} className={m.stock === 0 ? "bg-red-50/50" : "hover:bg-slate-50"}>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-900">{m.name}</p>
                    <p className="text-[11px] text-slate-500">{m.brand} • {m.sku}</p>
                  </td>
                  <td className="py-3 pr-3"><p className="font-semibold">{m.cat}</p><p className="text-[11px] text-slate-500">{m.form}</p></td>
                  <td className="py-3 pr-3"><p className="font-semibold">{m.batch}</p><p className="text-[11px] text-slate-500">{m.exp}</p></td>
                  <td className="py-3 pr-3">{m.buy} / {m.mrp}</td>
                  <td className="py-3 pr-3 font-bold">{m.stock} <span className="font-normal text-slate-400">/ {m.reorder}</span></td>
                  <td className="py-3 pr-3"><StatusBadge status={m.status} /></td>
                  <td className="py-3">
                    <RowActions
                      onEdit={() => openEdit(m)}
                      onDelete={() => setMeds((prev) => prev.filter((x) => x.sku !== m.sku))}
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
              <h2 className="text-lg font-bold">{editing ? `Edit Medicine (${editing.sku})` : "Add New Medicine"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div><label className="mb-1 block font-semibold">SKU *</label><input required type="text" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div className="sm:col-span-2"><label className="mb-1 block font-semibold">Medicine Name &amp; Strength *</label><input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Manufacturer / Brand</label><input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Category</label><input type="text" value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Dosage Form</label><input type="text" value={form.form} onChange={(e) => setForm({ ...form, form: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Batch Number</label><input type="text" value={form.batch} onChange={(e) => setForm({ ...form, batch: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Expiry Date</label><input type="text" value={form.exp} onChange={(e) => setForm({ ...form, exp: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Purchase Price</label><input type="text" value={form.buy} onChange={(e) => setForm({ ...form, buy: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">MRP *</label><input required type="text" value={form.mrp} onChange={(e) => setForm({ ...form, mrp: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Stock Qty *</label><input required type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
                <div><label className="mb-1 block font-semibold">Reorder Level</label><input type="number" value={form.reorder} onChange={(e) => setForm({ ...form, reorder: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" /></div>
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#0F766E] px-6 py-2 font-semibold text-white">{editing ? "Update Medicine" : "Save Medicine"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
