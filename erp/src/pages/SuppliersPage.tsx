import { useState } from "react";
import { CheckCircle2, Clock, CreditCard, Package, Plus, Truck } from "lucide-react";
import { KpiCard, PageHeader, SectionCard, StatusBadge } from "../components/ErpUi";

const POS = [
  { id: "PO-2026-0892", supplier: "Cipla Distribution Hub", branch: "SUP-001 • Mumbai Central", date: "19 Nov 2026", qty: "170 Boxes", val: "₹83,550.00", approval: "Approved", grn: "Pending Intake" },
  { id: "PO-2026-0891", supplier: "Sun Pharma Distributors", branch: "SUP-002 • Andheri East", date: "18 Nov 2026", qty: "320 Units", val: "₹1,42,800.00", approval: "Approved", grn: "GRN-402 Verified" },
  { id: "PO-2026-0890", supplier: "Glenmark Pharmaceuticals", branch: "SUP-003 • Thane West", date: "17 Nov 2026", qty: "80 Boxes", val: "₹48,200.00", approval: "Approved", grn: "Partial (40/80)" },
  { id: "PO-2026-0889", supplier: "Dr. Reddy's Stockist", branch: "SUP-004 • Dadar", date: "16 Nov 2026", qty: "450 Units", val: "₹2,15,000.00", approval: "Pending Approval", grn: "Awaiting Auth" },
];

export function SuppliersPage() {
  const [grnDone, setGrnDone] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Suppliers & Purchases"
        subtitle="Manage vendor partnerships, purchase orders, medicine procurement, goods receiving (GRN), and payables."
        actions={
          <button type="button" className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white">
            <Plus className="h-3.5 w-3.5" /> Create Purchase Order
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="TOTAL SUPPLIERS" value="42" subtext="3 Pending KYC" icon={Truck} accent="blue" />
        <KpiCard label="ACTIVE POS" value="18" subtext="5 Approval • 4 In Transit" icon={Package} accent="blue" />
        <KpiCard label="PENDING GRN" value="07" subtext="Intake Inspection Due" icon={Clock} accent="teal" />
        <KpiCard label="PURCHASES (MTD)" value="₹14,82,500" badge="+16.4%" subtext="vs last month" icon={CreditCard} accent="teal" />
        <KpiCard label="OUTSTANDING" value="₹3,42,800" subtext="Due within 15 days" icon={Clock} accent="amber" />
        <KpiCard label="OVERDUE BILLS" value="₹64,200" subtext="2 Invoices Past Term" icon={CreditCard} accent="red" />
      </div>

      <SectionCard
        title="Fast-Track Procurement Terminal — PO-2026-0892"
        subtitle="Supplier: Cipla Distribution Hub (Mumbai Central) • Expected Gate Delivery: Today, 02:00 PM"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Item Name &amp; Formula</th>
                  <th className="py-2.5 pr-3">Quantity</th>
                  <th className="py-2.5 pr-3">Unit Rate</th>
                  <th className="py-2.5 pr-3">GST</th>
                  <th className="py-2.5">Total Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 font-bold">Montair LC 10mg</td><td>50 Boxes</td><td>₹420.00</td><td>12%</td><td className="font-bold">₹23,520.00</td></tr>
                <tr><td className="py-2.5 font-bold">Azee 500mg</td><td>80 Boxes</td><td>₹380.00</td><td>12%</td><td className="font-bold">₹34,048.00</td></tr>
                <tr><td className="py-2.5 font-bold">Dolo 650mg</td><td>40 Boxes</td><td>₹580.00</td><td>12%</td><td className="font-bold">₹25,984.00</td></tr>
              </tbody>
            </table>
          </div>
          <div className="rounded-2xl bg-[#F4F7FE] p-5 lg:col-span-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span>Taxable Subtotal</span><span>₹74,596.43</span></div>
              <div className="flex justify-between"><span>CGST + SGST (12%)</span><span>₹8,953.58</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                <span>Grand Total (INR)</span><span className="text-[#1A6BFF]">₹83,550.00</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setGrnDone(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-3 text-xs font-bold text-white"
            >
              <CheckCircle2 className="h-4 w-4" />
              {grnDone ? "GRN Generated & Stock Received ✓" : "Receive Stock & Generate GRN"}
            </button>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Purchase Orders (18)">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">PO Number</th>
                <th className="py-3 pr-3">Supplier</th>
                <th className="py-3 pr-3">Ordered Date</th>
                <th className="py-3 pr-3">Qty / Items</th>
                <th className="py-3 pr-3">Net Value</th>
                <th className="py-3 pr-3">Approval</th>
                <th className="py-3">GRN Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {POS.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-3 font-bold text-[#1A6BFF]">{p.id}</td>
                  <td className="py-3 pr-3"><p className="font-bold">{p.supplier}</p><p className="text-[11px] text-slate-500">{p.branch}</p></td>
                  <td className="py-3 pr-3">{p.date}</td>
                  <td className="py-3 pr-3">{p.qty}</td>
                  <td className="py-3 pr-3 font-bold">{p.val}</td>
                  <td className="py-3 pr-3"><StatusBadge status={p.approval} /></td>
                  <td className="py-3"><StatusBadge status={p.grn} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
