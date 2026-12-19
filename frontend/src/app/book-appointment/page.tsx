"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Calendar, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { BRANCHES, CLINIC_IMAGES, DOCTORS, HOME_FAQS, SERVICES } from "@/data/clinicData";

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "11:45 AM",
  "02:00 PM",
  "03:30 PM",
  "04:45 PM",
];

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedDoc = searchParams.get("doctor") || DOCTORS[0].slug;

  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceSlug, setServiceSlug] = useState(SERVICES[0].slug);
  const [doctorSlug, setDoctorSlug] = useState(preselectedDoc);
  const [date, setDate] = useState("2026-12-21");
  const [apptType, setApptType] = useState("General");
  const [slot, setSlot] = useState("10:30 AM");
  const [reason, setReason] = useState("General Health Concern");
  const [notes, setNotes] = useState("");

  const handleClear = () => {
    setFullName("");
    setDob("");
    setGender("");
    setPhone("");
    setEmail("");
    setNotes("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `NX-${Math.floor(10000 + Math.random() * 90000)}-APT`;
    const params = new URLSearchParams({
      ref: refId,
      patient: fullName || "Jonathan Mercer",
      phone: phone || "+1 (555) 019-2834",
      email: email || "j.mercer@example.com",
      doctor: doctorSlug,
      branch: BRANCHES[0].id,
      date,
      slot,
      type: apptType,
    });
    router.push(`/book-appointment/confirmation?${params.toString()}`);
  };

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-12 lg:py-16">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                BOOK AN APPOINTMENT
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                <BlurText text="Schedule Your Appointment with" />{" "}
                <GradientText>NEXVORA</GradientText>
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Request an appointment with our clinic through a simple and
                convenient booking process. Share your preferred consultation
                details and our clinic team will contact you for confirmation.
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-slate-700">
                <span className="rounded-xl bg-white px-3.5 py-2 shadow-sm">
                  Simple Request • Intuitive intake
                </span>
                <span className="rounded-xl bg-white px-3.5 py-2 shadow-sm">
                  Verified Intake • Avg Verification: &lt; 2 Hours
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={CLINIC_IMAGES.doctorPatient}
                  alt="Schedule appointment with NEXVORA"
                  className="h-[290px] w-full rounded-2xl object-cover sm:h-[330px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. A/B/C/D APPOINTMENT REQUEST FORM */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Book Your Appointment
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Please provide the required information to submit your
              appointment request.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-8">
              {/* A: Patient Information */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A6BFF] text-xs text-white">
                    A
                  </span>
                  Patient Information
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Johnathan Mercer"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 000-0000"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Date of Birth (Optional)
                    </label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Gender (Optional)
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patient@example.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                </div>
              </div>

              {/* B: Appointment Details */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D9488] text-xs text-white">
                    B
                  </span>
                  Appointment Details
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Select Service *
                    </label>
                    <select
                      value={serviceSlug}
                      onChange={(e) => setServiceSlug(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Select Doctor
                    </label>
                    <select
                      value={doctorSlug}
                      onChange={(e) => setDoctorSlug(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none"
                    >
                      {DOCTORS.map((d) => (
                        <option key={d.slug} value={d.slug}>
                          {d.name} ({d.department})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Preferred Appointment Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Appointment Type
                    </label>
                    <div className="flex gap-2">
                      {["General", "Follow-up", "Other"].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setApptType(t)}
                          className={`flex-1 rounded-xl border py-2.5 text-xs font-semibold ${
                            apptType === t
                              ? "border-[#1A6BFF] bg-blue-50 text-[#1A6BFF]"
                              : "border-slate-200 text-slate-600"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Preferred Appointment Time * (Preferred request time, not confirmed availability)
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSlot(t)}
                        className={`rounded-xl border py-2.5 text-xs font-semibold ${
                          slot === t
                            ? "border-[#1A6BFF] bg-[#1A6BFF] text-white"
                            : "border-slate-200 text-slate-700 hover:border-blue-200"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* C: Additional Information */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A6BFF] text-xs text-white">
                    C
                  </span>
                  Additional Information
                </h3>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Reason for Visit
                  </label>
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any information relevant to your appointment request."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                </div>
              </div>

              {/* D: Consent and Submission */}
              <div className="space-y-3 rounded-2xl bg-[#F4F7FE] p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D9488] text-xs text-white">
                    D
                  </span>
                  Consent and Submission
                </h3>
                <label className="flex items-start gap-2.5 text-xs text-slate-700">
                  <input required type="checkbox" className="mt-0.5 h-4 w-4" />
                  <span>I confirm that the information provided is accurate. *</span>
                </label>
                <label className="flex items-start gap-2.5 text-xs text-slate-700">
                  <input required type="checkbox" className="mt-0.5 h-4 w-4" />
                  <span>
                    I agree to be contacted by the clinic regarding my
                    appointment request, clinical updates, and scheduling
                    notifications.
                  </span>
                </label>
                <p className="text-[11px] text-slate-500">
                  Important Notice: Submitting this form creates an appointment
                  request only. It does not confirm a booking or guarantee a
                  doctor/time slot until confirmed by our reception desk.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#0F52BA]"
                >
                  <Calendar className="h-4 w-4" />
                  Submit Appointment Request
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Clear Form
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3. HOW APPOINTMENT BOOKING WORKS */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            How Appointment Booking Works
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Fill in Your Details", d: "Provide basic patient information including your verified telephone number." },
              { n: "02", t: "Select Your Preferences", d: "Choose a medical service, preferred specialist, date, and consultation slot." },
              { n: "03", t: "Submit Your Request", d: "Review guidelines and dispatch your scheduling packet to reception." },
              { n: "04", t: "Receive Clinic Confirmation", d: "Our coordination team contacts you via phone or SMS with final confirmation." },
            ].map((s) => (
              <SpotlightCard key={s.n} className="p-6">
                <span className="text-xs font-extrabold text-[#1A6BFF]">{s.n}</span>
                <h3 className="mt-2 text-base font-bold text-slate-900">{s.t}</h3>
                <p className="mt-1.5 text-xs text-slate-600">{s.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Appointment Booking FAQs
          </h2>
          <FaqAccordion items={HOME_FAQS.slice(0, 4)} />
        </div>
      </section>

      <CtaBanner
        title="Your Healthcare Journey Starts Here"
        subtitle="Submit your appointment request and let our clinic team assist you with the next steps."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </div>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-slate-500">Loading...</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
