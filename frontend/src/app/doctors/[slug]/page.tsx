import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  Clock,
  Globe,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { DOCTORS, HOME_FAQS } from "@/data/clinicData";

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = DOCTORS.find((d) => d.slug === slug);

  if (!doctor) {
    notFound();
  }

  const otherDoctors = DOCTORS.filter((d) => d.slug !== doctor.slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. PROFILE HERO */}
      <section className="bg-gradient-to-b from-[#F4F7FE] to-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <Link
            href="/doctors"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A6BFF] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Doctors Directory
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-[340px] w-full rounded-2xl object-cover object-top"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-8">
              <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1A6BFF]">
                {doctor.department}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {doctor.name}
              </h1>
              <p className="text-sm font-semibold text-[#0D9488]">
                {doctor.specialty} • {doctor.credentials}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {doctor.bio}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs sm:grid-cols-4">
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-slate-500">Status</p>
                  <p className="font-bold text-slate-900">
                    Consultation by Appointment
                  </p>
                </div>
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-slate-500">Location</p>
                  <p className="font-bold text-slate-900">{doctor.location}</p>
                </div>
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-slate-500">Medical License</p>
                  <p className="font-bold text-[#1A6BFF]">{doctor.license}</p>
                </div>
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-slate-500">Clinical Practice</p>
                  <p className="font-bold text-[#0D9488]">{doctor.experience}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/book-appointment?doctor=${doctor.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4" />
                  Contact Clinic
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHYSICIAN PROFILE & CLINICAL HIGHLIGHTS */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
                PHYSICIAN PROFILE
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                About {doctor.name}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {doctor.bio}
              </p>
              <blockquote className="rounded-2xl border-l-4 border-l-[#1A6BFF] bg-[#F4F7FE] p-5 text-sm italic text-slate-700">
                &ldquo;{doctor.quote}&rdquo;
                <footer className="mt-2 text-xs font-bold not-italic text-slate-900">
                  — {doctor.name}
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="border-t-4 border-t-[#0D9488] p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  Clinical Highlights
                </h3>
                <div className="mt-4 space-y-3 text-xs">
                  <div className="border-b border-slate-100 pb-2.5">
                    <p className="text-slate-500">Primary Affiliation</p>
                    <p className="font-bold text-slate-900">
                      NEXVORA {doctor.department}
                    </p>
                  </div>
                  <div className="border-b border-slate-100 pb-2.5">
                    <p className="text-slate-500">Languages Spoken</p>
                    <p className="flex items-center gap-1.5 font-bold text-slate-900">
                      <Globe className="h-3.5 w-3.5 text-[#0D9488]" />
                      {doctor.languages}
                    </p>
                  </div>
                  <div className="border-b border-slate-100 pb-2.5">
                    <p className="text-slate-500">Patient Reviews</p>
                    <p className="flex items-center gap-1 font-bold text-amber-600">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      {doctor.rating} / 5.0 ({doctor.reviewsCount}+ verified visits)
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[#0D9488]">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="font-semibold">
                      Credentialed & Verified • Good standing with Medical Board
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUALIFICATIONS & PROFESSIONAL BACKGROUND */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
            CERTIFIED RIGOR
          </span>
          <h2 className="mb-8 mt-1 text-2xl font-bold text-slate-900">
            Qualifications & Professional Background
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SpotlightCard className="p-6">
              <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900">
                <GraduationCap className="h-5 w-5 text-[#1A6BFF]" />
                Formal Education
              </h3>
              <div className="space-y-4">
                {doctor.education.map((e) => (
                  <div key={e.degree} className="border-l-2 border-blue-200 pl-4">
                    <p className="text-xs font-bold text-[#1A6BFF]">{e.period}</p>
                    <p className="text-sm font-bold text-slate-900">{e.degree}</p>
                    <p className="text-xs text-slate-600">{e.institution}</p>
                    <p className="text-[11px] text-slate-500">{e.note}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900">
                <Award className="h-5 w-5 text-[#0D9488]" />
                Experience History
              </h3>
              <div className="space-y-4">
                {doctor.experienceHistory.map((ex) => (
                  <div key={ex.role} className="border-l-2 border-teal-200 pl-4">
                    <p className="text-xs font-bold text-[#0D9488]">{ex.period}</p>
                    <p className="text-sm font-bold text-slate-900">{ex.role}</p>
                    <p className="text-xs text-slate-600">{ex.org}</p>
                    <p className="text-[11px] text-slate-500">{ex.note}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 4. AREAS OF CLINICAL INTEREST + CONSULTATION INFO */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Areas of Clinical Interest
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {doctor.clinicalInterests.map((ci) => (
                  <SpotlightCard key={ci.title} className="p-5">
                    <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1A6BFF]">
                      {ci.tag}
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-slate-900">
                      {ci.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{ci.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="bg-[#F4F7FE] p-6">
                <span className="text-xs font-semibold uppercase text-[#0D9488]">
                  OFFICE DETAILS
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  Consultation Information
                </h3>
                <div className="mt-4 space-y-3 text-xs text-slate-700">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 text-[#1A6BFF]" />
                    <span>{doctor.location}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 text-[#0D9488]" />
                    <span>{doctor.hours}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-4 w-4 text-[#1A6BFF]" />
                    <span>(800) 456-NEXV · Direct clinic triage coordinator</span>
                  </p>
                </div>
                <Link
                  href={`/book-appointment?doctor=${doctor.slug}`}
                  className="mt-5 block w-full rounded-xl bg-[#1A6BFF] py-3 text-center text-sm font-semibold text-white hover:bg-[#0F52BA]"
                >
                  Book with {doctor.name}
                </Link>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OTHER DOCTORS */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Explore Other Doctors
            </h2>
            <Link
              href="/doctors"
              className="text-sm font-semibold text-[#1A6BFF] hover:underline"
            >
              View All Doctors →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherDoctors.map((doc) => (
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

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={HOME_FAQS.slice(0, 4)} />
        </div>
      </section>

      <ContactInquirySection />
      <CtaBanner
        title="Take the Next Step in Your Healthcare Journey"
        subtitle={`Connect with our clinic today to schedule a comprehensive evaluation with ${doctor.name} or our internal medical triage team.`}
        primaryLabel="Book an Appointment"
        primaryHref={`/book-appointment?doctor=${doctor.slug}`}
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </div>
  );
}
