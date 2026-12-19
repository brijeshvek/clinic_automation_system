"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Search, ShieldCheck, Stethoscope } from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CLINIC_IMAGES, DOCTORS, HOME_FAQS } from "@/data/clinicData";

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("All");
  const [avail, setAvail] = useState("All");

  const filtered = useMemo(() => {
    return DOCTORS.filter((d) => {
      const mSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.department.toLowerCase().includes(search.toLowerCase());
      const mSpec = spec === "All" || d.department === spec;
      const mAvail = avail === "All" || d.availableStatus === avail;
      return mSearch && mSpec && mAvail;
    });
  }, [search, spec, avail]);

  const featured = DOCTORS[0];

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-14 lg:py-20">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                OUR DOCTORS
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                <BlurText text="Meet the Medical Professionals" />{" "}
                <GradientText>Behind Your Care</GradientText>
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Get to know the medical professionals who support our commitment
                to responsible, patient-focused healthcare. We believe in
                respectful communication, professional guidance, and a
                comfortable patient experience.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                >
                  <Calendar className="h-4 w-4" />
                  Book an Appointment
                </Link>
                <Link
                  href="/services"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Explore Our Services
                </Link>
              </div>
              <p className="text-xs font-semibold text-slate-500">
                Patient-Focused Clinical Team • NEXVORA General Clinic
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={CLINIC_IMAGES.heroConsultation}
                  alt="NEXVORA Medical Professionals"
                  className="h-[340px] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEDICAL PHILOSOPHY - PEOPLE WHO CARE ABOUT YOUR HEALTH */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold uppercase text-[#0D9488]">
              MEDICAL PHILOSOPHY
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              People Who Care About Your Health
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              At NEXVORA, we value the role of medical professionals in
              providing responsible healthcare guidance.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { t: "Professional Guidance", d: "Healthcare guidance based on appropriate professional evaluation." },
              { t: "Patient-Centered Communication", d: "Respectful communication and attention to patient concerns." },
              { t: "Supportive Care Environment", d: "A welcoming environment for patients and families." },
            ].map((p) => (
              <SpotlightCard key={p.t} className="p-6">
                <Stethoscope className="mb-3 h-6 w-6 text-[#1A6BFF]" />
                <h3 className="text-base font-bold text-slate-900">{p.t}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{p.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. QUICK DIRECTORY SEARCH + MEET OUR DOCTORS (6-CARD GRID) */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 rounded-2xl border border-slate-200 bg-[#F4F7FE] p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#1A6BFF]">
                QUICK DIRECTORY SEARCH • Find the Right Doctor
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Showing {filtered.length} Medical Professionals
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <div className="relative sm:col-span-2">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by doctor name..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#1A6BFF]"
                />
              </div>
              <select
                value={spec}
                onChange={(e) => setSpec(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none"
              >
                <option value="All">Specialization: All</option>
                <option value="Primary Care & Internal Medicine">Primary Care & Internal Medicine</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Family Medicine">Family Medicine</option>
                <option value="Pediatrics">Pediatrics</option>
              </select>
              <div className="flex gap-2">
                <select
                  value={avail}
                  onChange={(e) => setAvail(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="All">Availability: All</option>
                  <option value="Available">Available</option>
                  <option value="By Appointment">By Appointment</option>
                </select>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSpec("All");
                    setAvail("All");
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc) => (
              <SpotlightCard key={doc.slug} className="overflow-hidden">
                <div className="relative h-56 bg-slate-100">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                      doc.availableStatus === "Available"
                        ? "bg-teal-500 text-white"
                        : "bg-slate-800/80 text-white"
                    }`}
                  >
                    {doc.availableStatus}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#0D9488]">
                    {doc.department}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {doc.credentials} • {doc.experience}
                  </p>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {doc.bio}
                  </p>
                  <div className="mt-5 flex gap-2.5">
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="flex-1 rounded-xl border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      View Profile
                    </Link>
                    <Link
                      href={`/book-appointment?doctor=${doc.slug}`}
                      className="flex-1 rounded-xl bg-[#1A6BFF] py-2 text-center text-xs font-semibold text-white hover:bg-[#0F52BA]"
                    >
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROFILE - GET TO KNOW YOUR DOCTOR */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
            FEATURED PROFILE
          </span>
          <h2 className="mb-6 mt-1 text-2xl font-bold text-slate-900">
            Get to Know Your Doctor
          </h2>
          <SpotlightCard className="p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="h-64 w-full rounded-2xl object-cover object-top"
                />
              </div>
              <div className="space-y-3 lg:col-span-8">
                <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                  Accepting Appointments
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  {featured.name}
                </h3>
                <p className="text-xs font-semibold text-slate-500">
                  {featured.credentials} • {featured.department} •{" "}
                  {featured.experience}
                </p>
                <p className="text-sm leading-relaxed text-slate-600">
                  {featured.bio}
                </p>
                <div className="rounded-xl bg-[#F4F7FE] p-4">
                  <p className="text-xs font-bold text-slate-900">
                    Approach to Patient Care
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Focused on listening carefully to each patient&apos;s
                    concerns, explaining medical guidance in plain language, and
                    fostering a calm, supportive consultation environment.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/book-appointment?doctor=${featured.slug}`}
                    className="rounded-xl bg-[#1A6BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F52BA]"
                  >
                    Book Appointment
                  </Link>
                  <Link
                    href={`/doctors/${featured.slug}`}
                    className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    View Full Profile
                  </Link>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 5. SIMPLE 4-STEP JOURNEY */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            How to Consult Our Doctors
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Explore Doctors", d: "Review available doctor profiles." },
              { n: "02", t: "Choose a Doctor", d: "Select the appropriate doctor or consultation option." },
              { n: "03", t: "Request an Appointment", d: "Submit your appointment request." },
              { n: "04", t: "Visit the Clinic", d: "Attend at the confirmed appointment time." },
            ].map((s) => (
              <SpotlightCard key={s.n} className="p-6">
                <span className="text-xs font-extrabold text-[#1A6BFF]">
                  {s.n}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900">{s.t}</h3>
                <p className="mt-1 text-xs text-slate-600">{s.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Ready to Connect With Our Medical Team?"
        subtitle="Explore our doctors and submit an appointment request to begin your healthcare journey with NEXVORA."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
      <ContactInquirySection />
    </div>
  );
}
