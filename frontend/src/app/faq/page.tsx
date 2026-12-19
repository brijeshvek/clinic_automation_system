"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { HelpCircle, Phone, Search, Send } from "lucide-react";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FAQ_CATEGORIES } from "@/data/clinicData";

export default function FaqPage() {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const filteredCategories = useMemo(() => {
    return FAQ_CATEGORIES.filter(
      (cat) => selectedCat === "all" || cat.id === selectedCat
    )
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (it) =>
            it.question.toLowerCase().includes(search.toLowerCase()) ||
            it.answer.toLowerCase().includes(search.toLowerCase())
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [search, selectedCat]);

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-[#F4F7FE] to-white py-14 text-center">
        <div className="mx-auto max-w-3xl px-3 sm:px-4 lg:px-6">
          <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
            HELP &amp; SUPPORT
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-5xl">
            <BlurText text="Frequently Asked" />{" "}
            <GradientText>Questions</GradientText>
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Find helpful answers to common questions about NEXVORA General
            Clinic, our healthcare services, doctors, appointments, and patient
            support.
          </p>

          <div className="relative mx-auto mt-7 max-w-xl">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your question here..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 shadow-sm outline-none focus:border-[#1A6BFF]"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-4">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCat === "all"
                ? "bg-[#1A6BFF] text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Questions
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCat === cat.id
                  ? "bg-[#1A6BFF] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl space-y-10 px-3 sm:px-4 lg:px-6">
          {filteredCategories.map((cat) => (
            <div key={cat.id}>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <HelpCircle className="h-5 w-5 text-[#0D9488]" />
                {cat.title}
              </h2>
              <p className="mb-4 text-xs text-slate-500">{cat.subtitle}</p>
              <FaqAccordion items={cat.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              Still Have Questions?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Didn&apos;t find the answer you were looking for? Our clinic team
              can help you.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <SpotlightCard className="p-6">
              <Phone className="mb-3 h-6 w-6 text-[#1A6BFF]" />
              <h3 className="text-base font-bold text-slate-900">
                Contact Our Clinic
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                +1 (800) 456-NEXV • care@nexvora.clinic
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block text-xs font-semibold text-[#1A6BFF] hover:underline"
              >
                Contact Us →
              </Link>
            </SpotlightCard>
            <SpotlightCard className="p-6">
              <Send className="mb-3 h-6 w-6 text-[#0D9488]" />
              <h3 className="text-base font-bold text-slate-900">
                Send an Enquiry
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Our clinical administration team typically responds within 24
                business hours.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block text-xs font-semibold text-[#0D9488] hover:underline"
              >
                Send an Enquiry →
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Your Healthcare Questions Matter"
        subtitle="Explore our healthcare services or contact NEXVORA for assistance with your questions."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
      />
    </div>
  );
}
