import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Target,
} from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";
import { GradientText } from "@/components/reactbits/GradientText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CLINIC_IMAGES, DOCTORS, SERVICES } from "@/data/clinicData";

export default function AboutPage() {
  const faculty = DOCTORS.slice(1, 4);

  return (
    <div className="bg-white">
      {/* 1. HERO - DEDICATED TO YOUR HEALTH AND WELL-BEING */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] to-white py-14 lg:py-20">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                ABOUT OUR FOUNDATION
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                <BlurText text="Dedicated to Your Health and" />{" "}
                <GradientText>Well-Being</GradientText>
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                At NEXVORA General Clinic, we are committed to providing
                accessible, patient-focused general healthcare in a welcoming
                environment where individuals and families receive thoughtful
                medical attention and trusted clinical guidance.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/book-appointment"
                  className="rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                >
                  Book an Appointment
                </Link>
                <Link
                  href="/services"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Explore Our Services
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-5">
                <div>
                  <p className="text-2xl font-extrabold text-slate-900">
                    <CountUp to={15} suffix="k+" />
                  </p>
                  <p className="text-xs text-slate-500">Patients Guided</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#0D9488]">
                    99.2%
                  </p>
                  <p className="text-xs text-slate-500">Patient Satisfaction</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#1A6BFF]">
                    <CountUp to={20} suffix="+" />
                  </p>
                  <p className="text-xs text-slate-500">Specialized Clinicians</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={CLINIC_IMAGES.doctorPatient}
                  alt="Patient-Centered Healthcare at NEXVORA"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src={CLINIC_IMAGES.clinicInterior}
                alt="NEXVORA Clinic Lobby"
                className="h-[330px] w-full rounded-3xl object-cover shadow-lg"
              />
            </div>
            <div className="space-y-4 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                ABOUT OUR FOUNDATION
              </span>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Who We Are
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                At NEXVORA, we believe healthcare should be accessible,
                comfortable, and centered around every patient. Our general
                clinic focuses on providing a welcoming environment where
                individuals and families can seek medical guidance, routine
                healthcare services, and support for their health needs.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  {
                    title: "Patient-Centered Care",
                    desc: "Prioritizing individual consultation time, empathetic communication, and clear explanations.",
                  },
                  {
                    title: "Comfortable Environment",
                    desc: "Modern, hygienic, and calming clinical spaces designed to minimize patient anxiety and waiting stress.",
                  },
                  {
                    title: "Accessible Healthcare",
                    desc: "Seamless access to general medicine, health screenings, diagnostics, and essential medications under one roof.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200/80 bg-[#F4F7FE] p-4"
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PURPOSE & DIRECTION - MISSION & VISION */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
              PURPOSE & DIRECTION
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Our Mission and Vision
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SpotlightCard className="border-l-4 border-l-[#1A6BFF] p-8">
              <span className="text-xs font-bold uppercase text-[#1A6BFF]">
                CORE PURPOSE
              </span>
              <div className="my-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1A6BFF]">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To provide accessible, responsible, and patient-focused
                healthcare through professional consultation, attentive service,
                and a welcoming clinical environment.
              </p>
              <p className="mt-4 text-xs font-semibold text-[#1A6BFF]">
                Patient First Philosophy • Accessible Healthcare
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-l-4 border-l-[#0D9488] bg-[#F0FDF9] p-8">
              <span className="text-xs font-bold uppercase text-[#0D9488]">
                FUTURE HORIZON
              </span>
              <div className="my-3 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-[#0D9488]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To build a trusted healthcare experience where patients feel
                informed, respected, and supported throughout their healthcare
                journey.
              </p>
              <p className="mt-4 text-xs font-semibold text-[#0D9488]">
                Community Trust • Patient Empowerment
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 4. GUIDING PRINCIPLES - 6 VALUES */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              GUIDING PRINCIPLES
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              The Values Behind Our Care
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Our values shape our clinical standards and define every
              interaction with our patients.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "1. Patient First", desc: "Prioritize patient needs, comfort, and respectful communication." },
              { title: "2. Compassion", desc: "Make every patient feel welcomed and supported." },
              { title: "3. Trust", desc: "Value transparency, responsibility, and clear communication." },
              { title: "4. Professionalism", desc: "Emphasize responsible healthcare practices." },
              { title: "5. Accessibility", desc: "Make general healthcare services approachable and convenient." },
              { title: "6. Continuous Improvement", desc: "Value learning and improving the patient experience." },
            ].map((v) => (
              <SpotlightCard key={v.title} className="p-6">
                <HeartHandshake className="mb-3 h-6 w-6 text-[#1A6BFF]" />
                <h3 className="text-base font-bold text-slate-900">{v.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{v.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CARE PHILOSOPHY - A PATIENT-FIRST APPROACH */}
      <section className="bg-[#F4F7FE] py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src={CLINIC_IMAGES.checkupCare}
                alt="A Patient-First Approach"
                className="h-[340px] w-full rounded-3xl object-cover shadow-lg"
              />
            </div>
            <div className="space-y-4 lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                CARE PHILOSOPHY
              </span>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                A Patient-First Approach
              </h2>
              <p className="text-sm text-slate-600">
                Every interaction is structured around attentive communication
                and compassionate medical guidance.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { n: "1", t: "Listen Carefully", d: "Understand patient concerns and healthcare needs." },
                  { n: "2", t: "Understand and Guide", d: "Provide clear information and appropriate guidance." },
                  { n: "3", t: "Focus on Comfort", d: "Maintain a welcoming and respectful clinic environment." },
                  { n: "4", t: "Support Your Journey", d: "Encourage patients to follow appropriate care recommendations." },
                ].map((s) => (
                  <div key={s.n} className="rounded-xl border border-slate-200 bg-white p-4">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1A6BFF] text-xs font-bold text-white">
                      {s.n}
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-slate-900">{s.t}</h3>
                    <p className="mt-1 text-xs text-slate-600">{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HEALTHCARE SERVICES UNDER ONE ROOF */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase text-[#0D9488]">
                COMPREHENSIVE CARE
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Healthcare Services Under One Roof
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              Explore All Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <SpotlightCard key={s.slug} className="flex flex-col p-5">
                <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-xs text-slate-600">{s.shortDesc}</p>
                <Link
                  href={`/services/${s.slug}`}
                  className="mt-4 text-xs font-semibold text-[#1A6BFF] hover:underline"
                >
                  Learn More →
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INFRASTRUCTURE - 5 SPACES */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                A Comfortable Environment for Your Care
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Explore the clinic spaces designed to support a comfortable,
                hygienic, and organized patient experience.
              </p>
            </div>
            <Link
              href="/facilities"
              className="text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              Explore Our Facilities →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { img: CLINIC_IMAGES.clinicInterior, title: "Reception Area", desc: "Welcoming check-in desk and patient registration." },
              { img: CLINIC_IMAGES.heroConsultation, title: "Consultation Room", desc: "Private, quiet suites for clinical evaluations." },
              { img: CLINIC_IMAGES.waitingLounge, title: "Waiting Area", desc: "Calm, spacious lounges for patient comfort." },
              { img: CLINIC_IMAGES.labDiagnostics, title: "Laboratory", desc: "Automated diagnostic equipment for rapid testing." },
              { img: CLINIC_IMAGES.pharmacyCare, title: "Pharmacy", desc: "In-house dispensary for prescribed medications." },
            ].map((sp) => (
              <div
                key={sp.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <img src={sp.img} alt={sp.title} className="h-32 w-full object-cover" />
                <div className="p-3">
                  <p className="text-xs font-bold text-slate-900">{sp.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{sp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLINICAL FACULTY - PEOPLE BEHIND YOUR CARE */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
                CLINICAL FACULTY
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                People Behind Your Care
              </h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              Meet Our Doctors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {faculty.map((doc) => (
              <SpotlightCard key={doc.slug} className="overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-56 w-full object-cover object-top"
                />
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase text-[#0D9488]">
                    {doc.credentials}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#1A6BFF]">
                    {doc.specialty}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">{doc.bio}</p>
                  <Link
                    href={`/doctors/${doc.slug}`}
                    className="mt-4 inline-block text-xs font-semibold text-[#1A6BFF] hover:underline"
                  >
                    View Profile →
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Your Health Deserves Attention"
        subtitle="Take the next step toward a more organized and comfortable healthcare experience."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
      <ContactInquirySection />
    </div>
  );
}
