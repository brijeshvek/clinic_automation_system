import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HOME_FAQS, SERVICES } from "@/data/clinicData";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="bg-gradient-to-b from-[#F4F7FE] to-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <Link
            href="/services"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A6BFF] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            OUR HEALTHCARE SERVICES
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
                {service.title}
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                {service.fullDesc}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  Patient-focused care
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1A6BFF]" />
                  Professional healthcare support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  Convenient appointment requests
                </span>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1A6BFF] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[320px] w-full rounded-2xl object-cover"
                />
                <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-4 py-2.5 shadow-md backdrop-blur">
                  <p className="text-[11px] font-bold uppercase text-[#0D9488]">
                    CLINICAL STATUS • Active OPD • Suites 101–105
                  </p>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <Clock className="h-3.5 w-3.5 text-[#1A6BFF]" />
                    Avg Wait: &lt; 15 mins
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THIS SERVICE + SERVICE SPECIFICATION */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
                OVERVIEW
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                About This Service
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {service.fullDesc} Whether you are managing sudden seasonal
                ailments, recurring physiological discomfort, or requiring
                trusted second opinions on chronic conditions, NEXVORA creates a
                structured pathway to recovery and long-term vitality.
              </p>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {service.subItems.map((sub) => (
                  <div
                    key={sub.title}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FE] p-4"
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {sub.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{sub.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="border-t-4 border-t-[#1A6BFF] p-6">
                <span className="text-[11px] font-bold uppercase text-[#0D9488]">
                  NEXVORA Standards
                </span>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  Service Specification
                </h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500">Service Name</span>
                    <span className="font-semibold text-slate-900">
                      {service.title}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500">Service Category</span>
                    <span className="font-semibold text-slate-900">
                      {service.category}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500">Availability</span>
                    <span className="font-semibold text-slate-900">
                      {service.availability}
                    </span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-slate-500">Appointment</span>
                    <span className="font-semibold text-[#0D9488]">
                      {service.appointmentNote}
                    </span>
                  </div>
                </div>
                <Link
                  href="/book-appointment"
                  className="mt-6 block w-full rounded-xl bg-[#1A6BFF] py-3 text-center text-sm font-semibold text-white hover:bg-[#0F52BA]"
                >
                  Request Appointment
                </Link>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW THE SERVICE WORKS (01-04) */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold uppercase text-[#1A6BFF]">
              SERVICE WORKFLOW
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              How the Service Works
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "1. Explore the Service", d: "Review clinical scopes, physician profiles, and OPD hours to find the service best suited for your needs." },
              { n: "02", t: "2. Request an Appointment", d: "Submit your preferred date, time slot, and preferred clinician via our online portal or front desk helpline." },
              { n: "03", t: "3. Clinic Confirmation", d: "Our coordination desk reviews slot availability, triages the request, and dispatches your confirmed visit schedule." },
              { n: "04", t: "4. Visit the Clinic", d: "Arrive for rapid digital check-in, initial triage vitals, comprehensive physician consultation, and recovery instructions." },
            ].map((s) => (
              <SpotlightCard key={stKey(s.n)} className="p-6">
                <span className="text-xs font-extrabold text-[#1A6BFF]">
                  {s.n}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {s.t}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">{s.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT TO EXPECT (BEFORE & DURING) */}
      <section className="py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            What to Expect
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SpotlightCard className="p-6">
              <h3 className="text-lg font-bold text-slate-900">
                1. Before Your Visit
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Bring government-issued photo ID and insurance cards if applicable</li>
                <li>• Compile a list of current medications, supplements, and known allergies</li>
                <li>• Arrive 10–15 minutes early to finalize check-in registration</li>
              </ul>
            </SpotlightCard>
            <SpotlightCard className="p-6">
              <h3 className="text-lg font-bold text-slate-900">
                2. During Your Visit
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Initial triage vitals screening (BP, temperature, heart rate)</li>
                <li>• Focused medical interview and systematic clinical examination</li>
                <li>• Personalized treatment plan, digital e-prescriptions, and care milestones</li>
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 5. EXPLORE OTHER SERVICES */}
      <section className="bg-[#F4F7FE] py-14">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {otherServices.map((os) => (
              <SpotlightCard key={os.slug} className="p-5">
                <h3 className="text-base font-bold text-slate-900">{os.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600">{os.shortDesc}</p>
                <Link
                  href={`/services/${os.slug}`}
                  className="mt-4 inline-block text-xs font-semibold text-[#1A6BFF] hover:underline"
                >
                  View Service →
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-3 sm:px-4 lg:px-6">
          <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
            Questions About {service.title}
          </h2>
          <FaqAccordion items={HOME_FAQS.slice(0, 4)} />
        </div>
      </section>

      <ContactInquirySection />
      <CtaBanner
        title="Ready to Get Started?"
        subtitle="Schedule your appointment today or reach out to our team with your healthcare inquiries."
        primaryLabel="Book Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </div>
  );
}

function stKey(n: string) {
  return `step-${n}`;
}
