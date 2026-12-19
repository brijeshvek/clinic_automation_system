import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FlaskConical,
  HeartPulse,
  Pill,
  Stethoscope,
} from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CLINIC_IMAGES, DOCTORS, HOME_FAQS, SERVICES } from "@/data/clinicData";

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-14 lg:py-20">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                <BlurText text="Comprehensive Healthcare Services" />{" "}
                <GradientText>for You and Your Family</GradientText>
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Explore our general healthcare services designed to support your
                everyday health needs in a comfortable and welcoming clinical
                environment.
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
                  href="/contact"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Contact Us
                </Link>
              </div>
              <div className="flex flex-wrap gap-5 pt-2 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1A6BFF]" />
                  Verified Physicians
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  Digital Queuing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1A6BFF]" />
                  HIPAA Compliant
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={CLINIC_IMAGES.checkupCare}
                  alt="Comprehensive healthcare services"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[400px]"
                />
                <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-4 py-2.5 shadow-md backdrop-blur">
                  <span className="text-[11px] font-bold uppercase text-[#0D9488]">
                    ACTIVE • Triage Available
                  </span>
                  <p className="text-xs font-semibold text-slate-800">
                    Patient-Centered Care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEPARTMENT OVERVIEW - 4 CARDS */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
              DEPARTMENT OVERVIEW
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Healthcare Services Under One Roof
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              Discover the range of general healthcare services available at
              NEXVORA. Our services are designed to provide convenient access to
              essential healthcare support.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, idx) => (
              <SpotlightCard key={s.slug} className="flex flex-col p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1A6BFF]">
                  {idx === 0 && <Stethoscope className="h-5 w-5" />}
                  {idx === 1 && <HeartPulse className="h-5 w-5 text-[#0D9488]" />}
                  {idx === 2 && <FlaskConical className="h-5 w-5" />}
                  {idx === 3 && <Pill className="h-5 w-5 text-[#0D9488]" />}
                </div>
                <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600">{s.shortDesc}</p>
                <ul className="mt-4 flex-1 space-y-1.5 text-xs text-slate-700">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${s.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1A6BFF] hover:underline"
                >
                  Explore Service →
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ALTERNATING 4 DETAILED SERVICE SHOWCASES */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] space-y-16 px-3 sm:px-4 lg:px-6">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={service.slug}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-[300px] w-full object-cover sm:h-[360px]"
                    />
                  </div>
                </div>
                <div
                  className={`space-y-4 lg:col-span-6 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase text-[#0D9488]">
                    {service.category}
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.fullDesc}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.subItems.map((sub) => (
                      <div
                        key={sub.title}
                        className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-3.5"
                      >
                        <p className="text-xs font-bold text-slate-900">
                          {sub.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-600">
                          {sub.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A6BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F52BA]"
                    >
                      Explore {service.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/book-appointment"
                      className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Book Appointment
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SIMPLE PATHWAY - 4 STEPS */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
              SIMPLE PATHWAY
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Your Healthcare Journey Made Simple
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Choose a Service", d: "Explore the available healthcare service categories and determine your current clinical needs." },
              { n: "02", t: "Book an Appointment", d: "Submit an appointment request online or reach out directly to coordinate with our front desk." },
              { n: "03", t: "Visit the Clinic", d: "Visit the clinic at the confirmed appointment time with minimal waiting and rapid check-in." },
              { n: "04", t: "Receive Guidance", d: "Discuss your healthcare needs thoroughly and receive personalized, appropriate medical guidance." },
            ].map((st) => (
              <SpotlightCard key={st.n} className="p-6">
                <span className="text-xs font-extrabold text-[#1A6BFF]">
                  {st.n}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {st.t}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">{st.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. QUALIFIED PERSONNEL */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Care Supported by Medical Professionals
            </h2>
            <Link
              href="/doctors"
              className="text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              Meet Our Doctors →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DOCTORS.slice(0, 3).map((doc) => (
              <SpotlightCard key={doc.slug} className="p-5">
                <div className="flex items-center gap-4">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-16 w-16 rounded-2xl object-cover object-top"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0D9488]">
                      {doc.department}
                    </p>
                    <h3 className="text-base font-bold text-slate-900">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500">{doc.credentials}</p>
                  </div>
                </div>
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="mt-4 block rounded-xl border border-slate-200 py-2 text-center text-xs font-semibold text-[#1A6BFF] hover:bg-blue-50"
                >
                  View Profile
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Take the Next Step Toward Better Healthcare"
        subtitle="Explore our services and connect with our clinic to discuss your healthcare needs."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
      <ContactInquirySection />
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </div>
  );
}
