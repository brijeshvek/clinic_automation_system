import { useState } from "react";
import { Calendar, CheckCircle2, Globe, MessageSquare, ShieldCheck, Users } from "lucide-react";
import { KpiCard, PageHeader, SectionCard, StatusBadge } from "../components/ErpUi";

const PAGES = [
  { title: "Home Page", slug: "/", seo: "100/100", status: "Published", mod: "Today, 10:15 AM • Dr. Arjun Mehta" },
  { title: "Doctors & Specialists", slug: "/doctors", seo: "98/100", status: "Published", mod: "Yesterday, 04:20 PM • Admin Pooja" },
  { title: "Cardiology & Heart Care", slug: "/services/cardiology", seo: "96/100", status: "Published", mod: "24 Nov 2026 • Dr. Priya Sharma" },
  { title: "Health Packages & NABL Lab", slug: "/health-packages", seo: "95/100", status: "Staged Changes", mod: "22 Nov 2026 • Admin Pooja" },
];

export function WebsiteManagementPage() {
  const [deployed, setDeployed] = useState(false);
  const [heroTitle, setHeroTitle] = useState("Advanced Multispeciality Healthcare You Can Trust");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clinic Website"
        subtitle="Manage your clinic's public website, CMS pages, doctor directory, online appointment booking engine, and SEO."
        actions={
          <button
            type="button"
            onClick={() => setDeployed(true)}
            className="rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white"
          >
            {deployed ? "✓ All Changes Published" : "Publish (3 Pending)"}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="WEBSITE STATUS" value="v2.4.1" badge="Published" subtext="99.98% Uptime (30d)" icon={Globe} accent="teal" />
        <KpiCard label="TOTAL VISITORS (MTD)" value="42,850" badge="+24.6%" subtext="36,410 unique IPs" icon={Users} accent="blue" />
        <KpiCard label="VISITORS TODAY" value="1,640" badge="LIVE" subtext="68 active browsing now" icon={Users} accent="teal" />
        <KpiCard label="WEB APPOINTMENTS" value="348" badge="+18.2%" subtext="24 pending confirmation" icon={Calendar} accent="blue" />
        <KpiCard label="LEADS & ENQUIRIES" value="86" subtext="98% responded < 2h" icon={MessageSquare} accent="teal" />
        <KpiCard label="CMS HEALTH SCORE" value="98 / 100" subtext="14 / 14 Pages Active" icon={ShieldCheck} accent="teal" />
      </div>

      {/* Homepage Hero Section Controller + Live Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SectionCard title="Homepage Hero Section Controller (Live Mode)" className="lg:col-span-6">
          <div className="space-y-3 text-xs">
            <div>
              <label className="mb-1 block font-semibold text-slate-700">Hero Main Title (H1)</label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#1A6BFF]"
              />
            </div>
            <p className="text-slate-500">
              Changes sync immediately to your Next.js public clinic website upon deployment.
            </p>
          </div>
        </SectionCard>

        <SectionCard title="Live Visual Canvas Preview" className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FE] p-5">
            <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-[10px] font-bold text-[#0D9488]">
              NABH &amp; NABL Accredited Care
            </span>
            <h3 className="mt-2 text-lg font-extrabold text-slate-900">{heroTitle}</h3>
            <p className="mt-1 text-xs text-slate-600">
              NABL Accredited Diagnostics, 18 Specialists &amp; 24/7 Casualty in Andheri West, Mumbai.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-lg bg-[#1A6BFF] px-3 py-1.5 text-[11px] font-semibold text-white">Book OPD Appointment</span>
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700">Call Casualty</span>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Website Content Pages Directory (14 Pages)">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-3 pr-3">Page Title &amp; Slug</th>
                <th className="py-3 pr-3">SEO Score</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3">Last Modified</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PAGES.map((p) => (
                <tr key={p.slug} className="hover:bg-slate-50">
                  <td className="py-3 pr-3"><p className="font-bold text-slate-900">{p.title}</p><p className="text-[11px] text-[#1A6BFF]">{p.slug}</p></td>
                  <td className="py-3 pr-3 font-bold text-emerald-700">{p.seo}</td>
                  <td className="py-3 pr-3"><StatusBadge status={p.status} /></td>
                  <td className="py-3 text-slate-500">{p.mod}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Clinic Branding & Visual Identity (Public Header Logo & Browser Favicon)">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
            <img src="/images/logo-horizontal.png" alt="Public Header Logo" className="h-9 w-auto" />
            <span className="text-xs font-semibold text-slate-500">Active Public Header Logo</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
            <img src="/images/logo-square.png" alt="Browser Favicon" className="h-9 w-9 rounded-lg object-contain" />
            <span className="text-xs font-semibold text-slate-500">Active Browser Favicon</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488]">
            <CheckCircle2 className="h-4 w-4" /> Synced with Frontend &amp; ERP
          </span>
        </div>
      </SectionCard>
    </div>
  );
}
