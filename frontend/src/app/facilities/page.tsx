"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, Navigation, Phone, Search } from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { BRANCHES, CLINIC_IMAGES, FAQ_CATEGORIES } from "@/data/clinicData";

export default function FacilitiesPage() {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Branches");
  const [activePin, setActivePin] = useState(BRANCHES[0]);

  const filtered = useMemo(() => {
    return BRANCHES.filter((b) => {
      const mCity =
        selectedCity === "All Branches" || b.cityTag === selectedCity;
      const mSearch =
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.address.toLowerCase().includes(search.toLowerCase());
      return mCity && mSearch;
    });
  }, [search, selectedCity]);

  const branchFaqs =
    FAQ_CATEGORIES.find((c) => c.id === "facilities")?.items || [];

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-14 lg:py-20">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                OUR CLINIC NETWORK
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                <BlurText text="Find a NEXVORA Clinic" />{" "}
                <GradientText>Near You</GradientText>
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Explore our state-of-the-art clinic locations across the
                metropolitan region. Access verified facility details, real-time
                operating timetables, direct specialist lines, and navigational
                directions.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#branches"
                  className="rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F52BA]"
                >
                  Explore Branches
                </a>
                <Link
                  href="/book-appointment"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Book an Appointment
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-5 text-xs">
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">4</p>
                  <p className="text-slate-500">Configured Clinical Hubs</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#0D9488]">100%</p>
                  <p className="text-slate-500">Accredited Doctors</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#1A6BFF]">08:00+</p>
                  <p className="text-slate-500">Daily OPD Openings</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={CLINIC_IMAGES.clinicBuilding}
                  alt="West Medical Campus"
                  className="h-[340px] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEARCH & FILTER + DARK SPATIAL DIRECTORY MAP */}
      <section className="py-10">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 rounded-2xl border border-slate-200 bg-[#F4F7FE] p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase text-[#1A6BFF]">
                SEARCH &amp; FILTER • Explore Our Clinic Locations
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Showing {filtered.length} Clinic Locations
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="relative min-w-[240px] flex-1">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search branch name, city, or area..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none"
                />
              </div>
              {["All Branches", "West District", "North Medical Parkway", "Central Civic Plaza", "East Sector"].map(
                (city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                      selectedCity === city
                        ? "bg-[#1A6BFF] text-white"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {city}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Dark Spatial Directory Map */}
          <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#112240] to-[#0D3B4C] p-6 text-white shadow-xl sm:p-10">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase text-teal-300">
                SPATIAL DIRECTORY
              </span>
              <h2 className="mt-1 text-2xl font-bold">Find Us on the Map</h2>
              <p className="text-xs text-slate-300">
                District Focus: Entire Metro Region
              </p>
            </div>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur lg:col-span-5">
                <span className="text-[11px] font-bold uppercase text-teal-300">
                  {activePin.district}
                </span>
                <h3 className="mt-1 text-lg font-bold">{activePin.name}</h3>
                <p className="mt-2 text-xs text-slate-300">{activePin.address}</p>
                <p className="mt-2 text-xs text-slate-300">{activePin.hours}</p>
                <p className="mt-1 text-xs font-semibold text-blue-300">
                  {activePin.phone}
                </p>
                <div className="mt-4 flex gap-2">
                  <Link
                    href="/book-appointment"
                    className="rounded-xl bg-[#1A6BFF] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Book at This Branch
                  </Link>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(activePin.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-white/25 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Directions
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-7">
                {BRANCHES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActivePin(b)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      activePin.id === b.id
                        ? "border-teal-400 bg-[#1A6BFF]/30"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <MapPin className="mb-2 h-5 w-5 text-teal-300" />
                    <p className="text-xs font-bold">{b.name}</p>
                    <p className="text-[11px] text-slate-300">{b.district}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4 BRANCH CARDS */}
      <section id="branches" className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-2xl font-bold text-slate-900">
            Our Clinic Branches
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((b) => (
              <SpotlightCard key={b.id} className="overflow-hidden">
                <img src={b.image} alt={b.name} className="h-40 w-full object-cover" />
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase text-[#0D9488]">
                    {b.badge}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {b.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600">{b.address}</p>
                  <p className="mt-2 text-xs font-semibold text-[#1A6BFF]">
                    {b.phone}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{b.hours}</p>
                  <Link
                    href="/book-appointment"
                    className="mt-4 block rounded-xl bg-[#1A6BFF] py-2 text-center text-xs font-semibold text-white hover:bg-[#0F52BA]"
                  >
                    Book at This Branch
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMFORTABLE CLINIC FACILITIES */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            Comfortable Clinic Facilities
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { img: CLINIC_IMAGES.clinicInterior, t: "Modern Reception & Concierge", tag: "Main Pavilion & Northside" },
              { img: CLINIC_IMAGES.waitingLounge, t: "Spacious Sterile Waiting Lounge", tag: "All Branches" },
              { img: CLINIC_IMAGES.heroConsultation, t: "Confidential Consultation Suites", tag: "All Branches" },
              { img: CLINIC_IMAGES.labDiagnostics, t: "Automated Diagnostic Laboratory", tag: "Main & Central" },
              { img: CLINIC_IMAGES.pharmacyCare, t: "Certified Clinical Pharmacy", tag: "Main & Central" },
            ].map((f) => (
              <SpotlightCard key={f.t} className="overflow-hidden">
                <img src={f.img} alt={f.t} className="h-32 w-full object-cover" />
                <div className="p-3.5">
                  <span className="text-[10px] font-bold uppercase text-[#0D9488]">
                    {f.tag}
                  </span>
                  <p className="mt-1 text-xs font-bold text-slate-900">{f.t}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Branch-Related FAQs
          </h2>
          <FaqAccordion items={branchFaqs} />
        </div>
      </section>

      <CtaBanner
        title="Find Your Branch and Plan Your Visit"
        subtitle="Experience seamless scheduling, compassionate physicians, and certified modern healthcare centers designed around your well-being."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </div>
  );
}
