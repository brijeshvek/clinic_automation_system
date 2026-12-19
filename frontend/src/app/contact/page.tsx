"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HOME_FAQS, SERVICES } from "@/data/clinicData";

const WEEKLY_HOURS = [
  { day: "Monday", time: "07:00 AM – 09:00 PM", note: "Standard Routine OPD" },
  { day: "Tuesday", time: "07:00 AM – 09:00 PM", note: "Standard Routine OPD" },
  { day: "Wednesday", time: "07:00 AM – 09:00 PM", note: "TODAY'S SCHEDULE • Standard Routine OPD" },
  { day: "Thursday", time: "07:00 AM – 09:00 PM", note: "Standard Routine OPD" },
  { day: "Friday", time: "07:00 AM – 09:00 PM", note: "Standard Routine OPD" },
  { day: "Saturday", time: "08:00 AM – 06:00 PM", note: "Weekend Screening & Walk-ins" },
  { day: "Sunday", time: "08:00 AM – 04:00 PM", note: "Emergency & Urgent Triage Only" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-14">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                CONTACT NEXVORA
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                <BlurText text="We're Here to" />{" "}
                <GradientText>Help You</GradientText>
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Have a question, need assistance, or want to learn more about
                our healthcare services? Get in touch with the NEXVORA team.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#send-message"
                  className="rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F52BA]"
                >
                  Send an Enquiry
                </a>
                <Link
                  href="/book-appointment"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Book an Appointment
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <SpotlightCard className="p-5">
                <p className="text-2xl font-extrabold text-[#1A6BFF]">100%</p>
                <p className="text-xs text-slate-500">Care Coverage</p>
              </SpotlightCard>
              <SpotlightCard className="p-5">
                <p className="text-2xl font-extrabold text-[#0D9488]">15 Min</p>
                <p className="text-xs text-slate-500">Triage Speed</p>
              </SpotlightCard>
              <SpotlightCard className="p-5">
                <p className="text-2xl font-extrabold text-slate-900">4.9 / 5</p>
                <p className="text-xs text-slate-500">Patient Rating</p>
              </SpotlightCard>
              <SpotlightCard className="p-5">
                <p className="text-2xl font-extrabold text-[#1A6BFF]">&lt; 2 Hours</p>
                <p className="text-xs text-slate-500">Average Response Time</p>
              </SpotlightCard>
            </div>
          </div>

          {/* 4 Top Contact Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SpotlightCard className="p-5">
              <MapPin className="mb-2.5 h-5 w-5 text-[#1A6BFF]" />
              <p className="text-sm font-bold text-slate-900">Visit Our Clinic</p>
              <p className="mt-1 text-xs text-slate-600">
                742 Healthcare Blvd, Suite 100, West District Medical Center
              </p>
              <Link href="/facilities" className="mt-3 inline-block text-xs font-semibold text-[#1A6BFF]">
                Get Directions →
              </Link>
            </SpotlightCard>
            <SpotlightCard className="p-5">
              <Phone className="mb-2.5 h-5 w-5 text-[#0D9488]" />
              <p className="text-sm font-bold text-slate-900">Call Us</p>
              <p className="mt-1 text-xs text-slate-600">
                +1 (800) 456-NEXV • (555) 019-2834
              </p>
              <span className="mt-3 inline-block text-xs font-semibold text-[#0D9488]">
                Call Now →
              </span>
            </SpotlightCard>
            <SpotlightCard className="p-5">
              <Mail className="mb-2.5 h-5 w-5 text-[#1A6BFF]" />
              <p className="text-sm font-bold text-slate-900">Email Us</p>
              <p className="mt-1 text-xs text-slate-600">
                care@nexvora.clinic • triage@nexvora.clinic
              </p>
              <a href="#send-message" className="mt-3 inline-block text-xs font-semibold text-[#1A6BFF]">
                Send Email →
              </a>
            </SpotlightCard>
            <SpotlightCard className="p-5">
              <Clock className="mb-2.5 h-5 w-5 text-[#0D9488]" />
              <p className="text-sm font-bold text-slate-900">Opening Hours</p>
              <p className="mt-1 text-xs text-slate-600">
                Mon - Fri: 07:00 AM - 09:00 PM | Sat - Sun: 08:00 AM - 06:00 PM
              </p>
              <a href="#hours" className="mt-3 inline-block text-xs font-semibold text-[#0D9488]">
                View Details →
              </a>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 2. SEND US A MESSAGE + FIND OUR CLINIC */}
      <section id="send-message" className="py-14">
        <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
            <span className="text-xs font-bold uppercase text-[#1A6BFF]">
              DIRECT INQUIRIES
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Send Us a Message
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Complete the form below and share your enquiry.
            </p>
            {sent ? (
              <div className="mt-6 rounded-2xl bg-teal-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#0D9488]" />
                <p className="mt-3 text-base font-bold text-slate-900">
                  Enquiry Sent Successfully!
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-xl bg-[#1A6BFF] px-5 py-2 text-xs font-semibold text-white"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-5 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Full Name * (e.g. Dr. Eleanor Vance)"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address * (patient@example.com)"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Subject *"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="How can our clinical team assist you today? *"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
                />
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input required type="checkbox" className="h-4 w-4" />
                  <span>
                    I agree to the Privacy Policy and consent to being contacted
                    regarding my enquiry.
                  </span>
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F52BA]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <SpotlightCard className="p-6">
              <span className="text-xs font-bold uppercase text-[#0D9488]">
                FACILITY ADDRESS
              </span>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Find Our Clinic
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                742 Healthcare Blvd, Suite 100, West District Medical Center
              </p>
              <div className="mt-4 space-y-2 text-xs text-slate-700">
                <p><strong>Direct Line:</strong> (800) 456-NEXV</p>
                <p><strong>OPD Hours:</strong> Monday – Saturday: 07:30 AM – 08:30 PM</p>
                <p>
                  <strong>Transit &amp; Accessibility:</strong> Level 1 ADA ramp
                  entrance, parking structure B validation, Metro Blue Line
                  (Healthcare Blvd Station, Exit 3).
                </p>
              </div>
              <div className="mt-5 flex gap-2.5">
                <Link
                  href="/facilities"
                  className="flex-1 rounded-xl bg-[#1A6BFF] py-2.5 text-center text-xs font-semibold text-white hover:bg-[#0F52BA]"
                >
                  Explore All Branches
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 3. WEEKLY OPERATING SCHEDULE */}
      <section id="hours" className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <div className="mb-6 text-center">
            <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
              WEEKLY OPERATING SCHEDULE
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Our Opening Hours
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {WEEKLY_HOURS.map((w) => (
              <div
                key={w.day}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5 text-sm last:border-b-0"
              >
                <span className="font-bold text-slate-900">{w.day}</span>
                <span className="font-semibold text-[#1A6BFF]">{w.time}</span>
                <span className="text-xs text-slate-500">{w.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW CAN WE HELP YOU? (4 DEPARTMENTS) */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            How Can We Help You?
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <SpotlightCard key={s.slug} className="p-5">
                <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600">{s.shortDesc}</p>
                <a
                  href="#send-message"
                  className="mt-4 inline-block text-xs font-semibold text-[#1A6BFF] hover:underline"
                >
                  Enquire Now →
                </a>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Contact &amp; Support FAQs
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Let's Stay Connected"
        subtitle="Whether you have a question about our services or need help with an appointment, the NEXVORA team is ready to assist."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Send an Enquiry"
        secondaryHref="#send-message"
      />
    </div>
  );
}
