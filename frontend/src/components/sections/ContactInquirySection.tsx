"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export function ContactInquirySection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F4F7FE] py-16">
      <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
            Get in Touch
          </span>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Have Questions? Reach Our Clinic Desk
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Call our reception, visit our SG Highway medical plaza, or send a quick
            inquiry and our care coordinator will respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5 cols: Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <SpotlightCard className="p-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1A6BFF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Reception & Appointments
                  </p>
                  <p className="mt-0.5 text-base font-bold text-slate-900">
                    +91 79 4800 2200
                  </p>
                  <p className="text-xs text-slate-500">Emergency Desk: +91 79 4800 2299</p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Email Support
                  </p>
                  <p className="mt-0.5 text-base font-bold text-slate-900">
                    care@nexvoraclinic.in
                  </p>
                  <p className="text-xs text-slate-500">Response within 2 business hours</p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1A6BFF]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Main Clinic Address
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    104, HealthSquare Medical Plaza, SG Highway, Ahmedabad 380054
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Clinic Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Mon – Sat: 8:00 AM – 8:30 PM | Sun: 9:00 AM – 1:00 PM
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1A6BFF] transition hover:bg-blue-50"
            >
              View All Branches & Directions
            </Link>
          </div>

          {/* Right 7 cols: Quick Inquiry Form */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-[#0D9488]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  Inquiry Received!
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-600">
                  Thank you for contacting NEXVORA Clinic. Our reception coordinator
                  will call or message you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl bg-[#1A6BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F52BA]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Send a Quick Message
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Aarav Patel"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Department
                    </label>
                    <select className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15">
                      <option>General Medicine</option>
                      <option>Pediatrics & Child Care</option>
                      <option>Diagnostics & Lab</option>
                      <option>Cardiology</option>
                      <option>Pharmacy & Billing</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="How can we help you today?"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1A6BFF] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:bg-[#0F52BA] sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
