"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  Calendar,
  Headphones,
  Home,
  MapPin,
  Phone,
  Search,
  Stethoscope,
  Users,
} from "lucide-react";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export default function NotFoundPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push("/faq");
  };

  return (
    <div className="bg-gradient-to-b from-[#F4F7FE] to-white py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Top Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          ERROR 404 • CLINICAL PATHWAY NOT FOUND
        </span>

        {/* ECG Vital Signal Monitor Card (matching 404 Not Found Page.png) */}
        <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-[11px]">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono font-semibold text-slate-500">
              SYS.SIG // OFFLINE_URI
            </span>
            <Activity className="h-3.5 w-3.5 text-[#1A6BFF]" />
          </div>

          <div className="relative my-4 flex h-16 items-center justify-center">
            <svg
              viewBox="0 0 260 50"
              className="h-full w-full stroke-[#1A6BFF]"
              fill="none"
              strokeWidth="2"
            >
              <path d="M0 25 H60 L72 10 L82 42 L94 16 L104 25 H260" strokeDasharray="0" />
            </svg>
            <div className="absolute rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-sm">
              Zero Vital Signal at URI
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-[10px] font-mono text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
              Triage Automation Node #04
            </span>
            <span className="font-bold text-[#1A6BFF]">
              DISP_STATUS: 404_PAGE_ABSENT
            </span>
          </div>
        </div>

        {/* 404 Display */}
        <p className="mt-5 text-7xl font-black tracking-tight sm:text-8xl">
          <GradientText>404</GradientText>
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Oops! Clinical Record or Page Not Found
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
          The specific directory, doctor profile, or patient workflow you
          requested has been relocated, archived, or was entered with a
          typographical error. NEXVORA automated triage is ready to redirect you.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
          >
            <Home className="h-4 w-4" />
            Return to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Explore Our Services
          </Link>
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <Calendar className="h-4 w-4" />
            Quick Booking
          </Link>
        </div>

        {/* Search Clinic Directory */}
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">Search Clinic Directory</span>
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-semibold text-[#0D9488]">
              Live Index
            </span>
          </div>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages or services (e.g., Doctor, Lab, Pharmacy)..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#1A6BFF]"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#1A6BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F52BA]"
            >
              Search
            </button>
          </form>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>Popular:</span>
            {[
              { label: "Cardiology", href: "/doctors" },
              { label: "Diagnostic Lab", href: "/services/laboratory" },
              { label: "Pediatrics", href: "/doctors" },
              { label: "Patient Login", href: "/patient-portal" },
            ].map((tag) => (
              <Link
                key={tag.label}
                href={tag.href}
                className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-[#1A6BFF]"
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Directory Hub - 4 Cards */}
        <div className="mt-12 text-left">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase text-[#1A6BFF]">
                DIRECTORY HUB
              </span>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Looking for Something Specific?
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#0D9488]">
              NEXVORA Certified Secure Routing
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/about">
              <SpotlightCard className="h-full p-5">
                <Home className="mb-2.5 h-5 w-5 text-[#1A6BFF]" />
                <p className="text-sm font-bold text-slate-900">About Our Clinic</p>
                <p className="mt-1 text-xs text-slate-600">
                  Learn about our credentials, facilities, and accreditations.
                </p>
                <span className="mt-3 inline-block text-xs font-semibold text-[#1A6BFF]">
                  Explore Mission →
                </span>
              </SpotlightCard>
            </Link>
            <Link href="/doctors">
              <SpotlightCard className="h-full p-5">
                <Users className="mb-2.5 h-5 w-5 text-[#0D9488]" />
                <p className="text-sm font-bold text-slate-900">Our Specialists</p>
                <p className="mt-1 text-xs text-slate-600">
                  Review credentialed physicians and schedule consultations.
                </p>
                <span className="mt-3 inline-block text-xs font-semibold text-[#0D9488]">
                  Find a Doctor →
                </span>
              </SpotlightCard>
            </Link>
            <Link href="/services">
              <SpotlightCard className="h-full p-5">
                <Stethoscope className="mb-2.5 h-5 w-5 text-[#1A6BFF]" />
                <p className="text-sm font-bold text-slate-900">Clinical Services</p>
                <p className="mt-1 text-xs text-slate-600">
                  Diagnostics, preventive checkups, pharmacy &amp; primary care.
                </p>
                <span className="mt-3 inline-block text-xs font-semibold text-[#1A6BFF]">
                  View Services →
                </span>
              </SpotlightCard>
            </Link>
            <Link href="/contact">
              <SpotlightCard className="h-full p-5">
                <MapPin className="mb-2.5 h-5 w-5 text-[#0D9488]" />
                <p className="text-sm font-bold text-slate-900">Contact &amp; Triage</p>
                <p className="mt-1 text-xs text-slate-600">
                  Find clinic locations and direct administrative support desks.
                </p>
                <span className="mt-3 inline-block text-xs font-semibold text-[#0D9488]">
                  Get in Touch →
                </span>
              </SpotlightCard>
            </Link>
          </div>
        </div>

        {/* Gateway Status Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-left text-xs shadow-sm">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <Activity className="h-4 w-4 text-[#0D9488]" />
            Clinical Automation Gateway Status: EHR, Lab Diagnostics &amp; Tele-Triage are operational.
          </div>
          <span className="font-bold text-[#0D9488]">
            99.98% System Uptime • Cluster: US-EAST-CLINIC-01
          </span>
        </div>

        {/* Still Need Immediate Assistance? */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 text-left">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A6BFF] text-white">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">
                Still Need Immediate Assistance?
              </p>
              <p className="text-xs text-slate-600">
                If you cannot locate your required appointment or clinical chart,
                our outpatient care coordination desk is available Mon–Sat
                (08:00 – 20:00 EST).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/contact"
              className="rounded-xl bg-[#1A6BFF] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F52BA]"
            >
              Contact Care Desk
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700">
              <Phone className="h-3.5 w-3.5 text-[#0D9488]" />
              (800) 555-0199
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
