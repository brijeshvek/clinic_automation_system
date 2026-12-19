"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Download,
  Home,
  MapPin,
  Phone,
} from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BRANCHES, DOCTORS } from "@/data/clinicData";

function ConfirmationContent() {
  const params = useSearchParams();
  const refId = params.get("ref") || "NX-84920-APT";
  const patient = params.get("patient") || "Jonathan Mercer";
  const phone = params.get("phone") || "+1 (555) 019-2834";
  const email = params.get("email") || "j.mercer@example.com";
  const date = params.get("date") || "Monday, October 28, 2025";
  const slot = params.get("slot") || "10:30 AM – 11:15 AM (EST)";
  const type = params.get("type") || "General In-Person Consultation";
  const docSlug = params.get("doctor") || DOCTORS[0].slug;

  const doctor = DOCTORS.find((d) => d.slug === docSlug) || DOCTORS[0];
  const branch = BRANCHES[0];

  return (
    <div className="bg-[#F4F7FE] py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-[#0D9488]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#1A6BFF]">
            CLINICAL RECORD REFERENCE • #{refId}
          </p>
          <span className="mt-2 inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold text-[#0D9488]">
            Status: Confirmed &amp; Reserved
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Your Appointment Has Been Confirmed!
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Thank you for choosing NEXVORA General Clinic. Your clinical slot is
            locked into our automation system. Please inspect your verified
            visit credentials below.
          </p>
        </div>

        {/* 4-Quadrant Details Card */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <SpotlightCard className="p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1A6BFF]">
              Appointment Information
            </h2>
            <div className="mt-4 space-y-2 text-xs text-slate-700">
              <p><strong>Booking ID:</strong> {refId}</p>
              <p><strong>Scheduled Date:</strong> {date}</p>
              <p><strong>Scheduled Window:</strong> {slot}</p>
              <p><strong>Consultation Type:</strong> {type}</p>
              <p><strong>Clinical Specialty:</strong> Preventive Health &amp; General Medicine</p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0D9488]">
              Patient Credentials
            </h2>
            <div className="mt-4 space-y-2 text-xs text-slate-700">
              <p><strong>Patient Full Name:</strong> {patient}</p>
              <p><strong>Contact Phone:</strong> {phone}</p>
              <p><strong>Registered Email:</strong> {email}</p>
              <p><strong>Patient File ID:</strong> NX-MR-44019</p>
              <p><strong>Check-In Method:</strong> Express Automation Kiosk</p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1A6BFF]">
              Attending Physician
            </h2>
            <div className="mt-4 flex items-center gap-4">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="h-14 w-14 rounded-2xl object-cover object-top"
              />
              <div className="space-y-1 text-xs text-slate-700">
                <p className="text-sm font-bold text-slate-900">{doctor.name}</p>
                <p>{doctor.specialty}</p>
                <p>Qualifications: {doctor.credentials}</p>
                <p>Assigned: {doctor.location}</p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0D9488]">
              Clinic Facility Hub
            </h2>
            <div className="mt-4 space-y-2 text-xs text-slate-700">
              <p><strong>Facility Name:</strong> {branch.name}</p>
              <p><strong>Campus Address:</strong> {branch.address}</p>
              <p><strong>Direct Helpline:</strong> {branch.phone}</p>
              <p><strong>Facility OPD Hours:</strong> {branch.hours}</p>
            </div>
          </SpotlightCard>
        </div>

        {/* Appointment Status Pathway */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase text-[#1A6BFF]">
                CLINICAL VERIFICATION PIPELINE
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                Appointment Status Pathway
              </h2>
            </div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
              Automated Tele-Triage Synced
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { s: "STEP 01", t: "Request Received", d: "Slot requested via NEXVORA web portal intake automation.", time: "Automated" },
              { s: "STEP 02", t: "Triage Verified", d: "Symptom questionnaire reviewed by attending clinical nurse.", time: "Verified" },
              { s: "STEP 03", t: "Confirmed & Reserved", d: `Slot secured with ${doctor.name} in ${doctor.location}.`, time: "Confirmed" },
            ].map((st) => (
              <div key={st.s} className="rounded-2xl bg-[#F4F7FE] p-5">
                <span className="text-xs font-extrabold text-[#1A6BFF]">{st.s}</span>
                <h3 className="mt-1 text-sm font-bold text-slate-900">{st.t}</h3>
                <p className="mt-1 text-xs text-slate-600">{st.d}</p>
                <p className="mt-2 text-[11px] font-semibold text-[#0D9488]">• {st.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Before Your Visit */}
        <div className="mt-8">
          <h2 className="mb-4 text-center text-xl font-bold text-slate-900">
            Before Your Visit
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Arrive on Time", d: "Please arrive 10–15 minutes before your confirmed window for contactless registration." },
              { t: "Bring Valid Documents", d: "Present a government-issued photo ID, insurance cards, and past diagnostic logs." },
              { t: "Keep Visit Code Handy", d: `Keep your digital ID (#${refId}) saved on your smartphone for lobby kiosk check-in.` },
              { t: "Need to Reschedule?", d: "Notify our coordination desk at least 24 hours prior to reassign without fees." },
            ].map((b) => (
              <SpotlightCard key={b.t} className="p-5">
                <h3 className="text-sm font-bold text-slate-900">{b.t}</h3>
                <p className="mt-1 text-xs text-slate-600">{b.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* What Would You Like to Do Next? */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-200"
          >
            <Download className="mb-2 h-5 w-5 text-[#1A6BFF]" />
            <p className="text-sm font-bold text-slate-900">Download PDF</p>
            <p className="text-xs text-slate-500">Save a signed appointment pass</p>
          </button>
          <Link
            href="/book-appointment"
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-200"
          >
            <Calendar className="mb-2 h-5 w-5 text-[#0D9488]" />
            <p className="text-sm font-bold text-slate-900">Book Another</p>
            <p className="text-xs text-slate-500">Schedule another family visit</p>
          </Link>
          <Link
            href="/contact"
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-200"
          >
            <Phone className="mb-2 h-5 w-5 text-[#1A6BFF]" />
            <p className="text-sm font-bold text-slate-900">Contact Clinic</p>
            <p className="text-xs text-slate-500">Speak to an OPD nurse</p>
          </Link>
          <Link
            href="/"
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-200"
          >
            <Home className="mb-2 h-5 w-5 text-[#0D9488]" />
            <p className="text-sm font-bold text-slate-900">Return to Home</p>
            <p className="text-xs text-slate-500">Back to NEXVORA official site</p>
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <CtaBanner
          title="Thank You for Choosing NEXVORA"
          subtitle="We deeply appreciate your trust in NEXVORA General Clinic. Our medical team looks forward to welcoming you."
          primaryLabel="Back to Home"
          primaryHref="/"
          secondaryLabel="Patient Portal"
          secondaryHref="/patient-portal"
        />
      </div>
    </div>
  );
}

export default function AppointmentConfirmationPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-slate-500">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
