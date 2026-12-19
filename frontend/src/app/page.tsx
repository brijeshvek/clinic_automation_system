import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  FlaskConical,
  HeartPulse,
  Pill,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { BlurText } from "@/components/reactbits/BlurText";
import { FadeContent } from "@/components/reactbits/FadeContent";
import { GradientText } from "@/components/reactbits/GradientText";
import { Magnet } from "@/components/reactbits/Magnet";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import {
  CLINIC_IMAGES,
  DOCTORS,
  HOME_FAQS,
  SERVICES,
  TESTIMONIALS,
} from "@/data/clinicData";

export default function HomePage() {
  const featuredDocs = DOCTORS.slice(1, 4); // Dr. Arjun Mehta, Dr. Neha Patel, Dr. Rahul Sen

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FE] via-white to-white pb-14 pt-12 sm:pt-16 lg:pb-20">
        <AuroraBackground variant="light" />
        <div className="relative z-10 mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.15]">
                <BlurText text="Quality Healthcare You Can" />{" "}
                <GradientText>Trust</GradientText>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Experience compassionate healthcare with trusted medical
                professionals, modern facilities, and patient-focused services
                at NEXVORA General Clinic.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Magnet>
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-[#0F52BA]"
                  >
                    <Calendar className="h-4 w-4" />
                    Book an Appointment
                  </Link>
                </Magnet>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-slate-50"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-wrap gap-5 border-t border-slate-200/80 pt-5 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1A6BFF]" />
                  Experienced Doctors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  Patient-Centered
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1A6BFF]" />
                  Convenient Care
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-blue-900/10">
                <img
                  src={CLINIC_IMAGES.heroConsultation}
                  alt="Doctor consultation at NEXVORA General Clinic"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[420px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN TRUST HIGHLIGHTS */}
      <section className="bg-[#F4F7FE] py-12">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Stethoscope,
                title: "Experienced Professionals",
                desc: "Trusted healthcare professionals dedicated to diagnosis and comprehensive care.",
              },
              {
                icon: HeartPulse,
                title: "Patient-Centered Care",
                desc: "Care focused on individual patient needs with unhurried consultations.",
              },
              {
                icon: ShieldCheck,
                title: "Modern Facilities",
                desc: "Comfortable and well-organized clinic environment with advanced medical tools.",
              },
              {
                icon: Clock,
                title: "Convenient Appointments",
                desc: "Simple, zero-wait appointment booking experience via web and mobile.",
              },
            ].map((item, idx) => (
              <FadeContent key={item.title} delay={idx * 0.05}>
                <SpotlightCard className="h-full p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1A6BFF]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT NEXVORA GENERAL CLINIC */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-lg">
                <img
                  src={CLINIC_IMAGES.clinicInterior}
                  alt="NEXVORA General Clinic Interior"
                  className="h-[320px] w-full object-cover sm:h-[400px]"
                />
              </div>
              <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-md sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
                <Award className="h-7 w-7 text-[#0D9488]" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    NABH & NABL Aligned
                  </p>
                  <p className="text-xs text-slate-500">
                    Clinical Quality Standards
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                ABOUT NEXVORA GENERAL CLINIC
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Committed to providing accessible, quality, and patient-focused
                healthcare.
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                At NEXVORA General Clinic, we focus on providing quality
                healthcare through attentive consultations, reliable services,
                and a comfortable patient experience. Our goal is to make
                everyday healthcare more accessible and convenient.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Comprehensive outpatient diagnostic care and expert health reviews",
                  "Digital health records, instant queue tracking, and rapid e-prescriptions",
                  "Affordable transparent pricing with no hidden charges or unneeded tests",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-[#1A6BFF] transition hover:bg-blue-100"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZED DISCIPLINES - OUR HEALTHCARE SERVICES */}
      <section className="bg-[#F4F7FE] py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                SPECIALIZED DISCIPLINES
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                Our Healthcare Services
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore the essential healthcare services available at NEXVORA
                General Clinic, structured for rapid relief and long-term
                wellness.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, idx) => (
              <SpotlightCard key={s.slug} className="flex h-full flex-col p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1A6BFF]">
                  {idx === 0 && <Stethoscope className="h-5 w-5" />}
                  {idx === 1 && <HeartPulse className="h-5 w-5 text-[#0D9488]" />}
                  {idx === 2 && <FlaskConical className="h-5 w-5" />}
                  {idx === 3 && <Pill className="h-5 w-5 text-[#0D9488]" />}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {s.shortDesc}
                </p>
                <Link
                  href={`/services/${s.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#1A6BFF] hover:underline"
                >
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXCELLENCE IN PRACTICE - WHY CHOOSE NEXVORA? */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              EXCELLENCE IN PRACTICE
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Why Choose NEXVORA?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              We believe healthcare should be accessible, comfortable, and
              centered around every patient.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Patient-Focused Approach",
                desc: "Personalized treatment plans tailored to each patient's lifestyle and comprehensive medical history.",
              },
              {
                title: "Experienced Medical Professionals",
                desc: "Verified board-certified doctors with specialized clinical backgrounds across multiple medical disciplines.",
              },
              {
                title: "Convenient Appointment Booking",
                desc: "Instant online slot selection with automated reminders via SMS and instant WhatsApp notifications.",
              },
              {
                title: "Essential Healthcare Services",
                desc: "Under-one-roof physician consultation, state-of-the-art diagnostic testing, and direct pharmacy dispensing.",
              },
              {
                title: "Organized Clinic Experience",
                desc: "Digital token queue tracking minimizing clinic wait times and eliminating lobby congestion.",
              },
              {
                title: "Supportive Patient Care",
                desc: "Attentive post-consultation follow-up calls and fully secure digital access to clinical records.",
              },
            ].map((item, idx) => (
              <SpotlightCard key={item.title} className="p-6">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-[#1A6BFF]">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLINICAL SPECIALISTS - MEET OUR MEDICAL PROFESSIONALS */}
      <section className="bg-[#F4F7FE] py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                CLINICAL SPECIALISTS
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                Meet Our Medical Professionals
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Get to know the healthcare professionals dedicated to supporting
                your health.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              View All Doctors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredDocs.map((doc) => (
              <SpotlightCard key={doc.slug} className="overflow-hidden">
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0D9488] shadow-sm">
                    {doc.experience} (Demo)
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#1A6BFF]">
                    {doc.credentials} | {doc.specialty}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600">{doc.bio}</p>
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
                      Book Now
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMFORT & INFRASTRUCTURE - OUR CLINIC FACILITIES */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                COMFORT & INFRASTRUCTURE
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                Our Clinic Facilities
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore the facilities designed to support a comfortable and
                organized healthcare experience.
              </p>
            </div>
            <Link
              href="/facilities"
              className="text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              View Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: CLINIC_IMAGES.clinicInterior,
                title: "Reception & Triage Desk",
                desc: "Welcoming check-in area with digital self-kiosk and friendly reception desk.",
              },
              {
                img: CLINIC_IMAGES.heroConsultation,
                title: "Consultation Rooms",
                desc: "Private, sound-insulated examination cabins equipped with digital diagnostic tools.",
              },
              {
                img: CLINIC_IMAGES.waitingLounge,
                title: "Patient Waiting Lounge",
                desc: "Ergonomic, spacious lounge with live queue display screens and air sanitation.",
              },
              {
                img: CLINIC_IMAGES.labDiagnostics,
                title: "Diagnostic Laboratory",
                desc: "Modern sample collection center with automated hematology and biochemistry testing.",
              },
              {
                img: CLINIC_IMAGES.pharmacyCare,
                title: "In-House Pharmacy",
                desc: "Organized dispensation counter stocking authentic prescribed medicines and healthcare essentials.",
              },
              {
                img: CLINIC_IMAGES.checkupCare,
                title: "Minor Procedure Suite",
                desc: "Sterile dressing, suture and day-care observation room for quick outpatient treatment.",
              },
            ].map((item) => (
              <SpotlightCard key={item.title} className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 8. STREAMLINED BOOKING - 4 SIMPLE STEPS */}
      <section className="bg-[#F4F7FE] py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
              STREAMLINED BOOKING
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
              Book Your Appointment in Simple Steps
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Zero hassle, no waiting queues. Schedule your consultation online
              in under two minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "1",
                title: "Choose a Service",
                desc: "Select the healthcare service you need from general consult to specialized tests.",
              },
              {
                num: "2",
                title: "Select a Doctor",
                desc: "Choose an available medical professional based on your desired clinical specialization.",
              },
              {
                num: "3",
                title: "Choose Date & Time",
                desc: "Select a convenient available appointment slot that fits seamlessly with your daily schedule.",
              },
              {
                num: "4",
                title: "Confirm Appointment",
                desc: "Submit your details and receive instant SMS and WhatsApp confirmation with your digital token.",
              },
            ].map((s) => (
              <SpotlightCard key={s.num} className="p-6">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A6BFF] text-sm font-bold text-white">
                  {s.num}
                </div>
                <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            *Please note: Appointment requests are subject to clinic scheduling
            confirmation. For urgent emergencies, please visit Casualty directly.
          </p>
          <div className="mt-5 text-center">
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
            >
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* 9. VERIFIED FEEDBACK - WHAT OUR PATIENTS SAY */}
      <section className="py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              VERIFIED FEEDBACK
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
              What Our Patients Say
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Patient experiences help us continually improve our healthcare
              services. (Demonstration Reviews)
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <SpotlightCard key={t.name} className="p-6">
                <div className="mb-3 flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-[#1A6BFF]">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-[#0D9488]">{t.visitType}</p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA BANNER */}
      <CtaBanner
        title="Your Health Deserves Attentive Care"
        subtitle="Take the next step toward convenient healthcare. Schedule an appointment with NEXVORA General Clinic or talk directly with our care coordination team."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />

      {/* 11. DIRECT COMMUNICATION */}
      <ContactInquirySection />

      {/* 12. HELP & CLARITY - FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
              HELP & CLARITY
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Find straightforward answers regarding our clinic services,
              booking procedures, and patient access.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </div>
  );
}
