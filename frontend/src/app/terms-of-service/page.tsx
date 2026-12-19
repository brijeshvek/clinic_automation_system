"use client";

import Link from "next/link";
import { AlertTriangle, FileText, Info, Printer } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";

const termsSections = [
  { id: "t-01", num: "01", title: "Introduction", body: "Welcome to the official digital platform of NEXVORA General Clinic (\"NEXVORA\", \"we\", \"our\", or \"the Clinic\"). These Terms & Conditions govern your access to and use of nexvora.clinic, including all affiliated portals, electronic forms, and appointment request interfaces." },
  { id: "t-02", num: "02", title: "Acceptance of Terms", body: "By visiting, accessing, browsing, submitting inquiries, or scheduling appointments through the NEXVORA website, you unequivocally acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions." },
  { id: "t-03", num: "03", title: "Permitted Use of Website", body: "You agree to adhere to our 6 core behavioral tenets: Accurate Information, Intended Functional Purpose, Respect Rights and Privacy, No Service Interference, Zero Unauthorized Access, and No Fraudulent Submissions." },
  { id: "t-04", num: "04", title: "Medical Disclaimer", body: "Information published on the NEXVORA website is intended for general informational purposes only. Website content is not a substitute for professional medical consultation, diagnosis, or treatment." },
  { id: "t-05", num: "05", title: "Emergency Medical Situations", body: "The NEXVORA website and its online forms are not intended for emergency medical communication or emergency response. If you are experiencing a medical emergency, contact local emergency services (e.g. 911 / 112) or visit the nearest emergency facility immediately." },
  { id: "t-06", num: "06", title: "Appointment Requests and Bookings", body: "Web submissions do not constitute an instantaneous confirmed calendar booking. Requests are finalized only after our triage coordinators verify schedule availability via SMS or email. We kindly request at least 4 hours prior notice for rescheduling." },
  { id: "t-07", num: "07", title: "Healthcare Services", body: "All services cataloged on our site (General Consultation, Health Checkups, Laboratory Services, Pharmacy Services) reflect current outpatient capabilities. Specific clinical pathways are established during direct consultation." },
  { id: "t-08", num: "08", title: "Doctor Profiles and Professional Information", body: "All physician profiles, board certifications, and educational honors are verified by our clinical governance council. NEXVORA reserves the right to adjust on-call doctors during unexpected physician leaves." },
  { id: "t-09", num: "09", title: "Intellectual Property Rights", body: "The design, structure, proprietary algorithms, brand marks, clinical guides, and frontend code of this website are the sole property of NEXVORA Clinical Systems." },
  { id: "t-10", num: "10", title: "User Submissions and Information", body: "When transmitting information through contact interfaces or consultation forms, you warrant that you possess lawful authority to disclose such records and will not transmit malicious files." },
  { id: "t-11", num: "11", title: "Third-Party Websites and External Links", body: "Our platform may display hyperlinks to external third-party domains such as public health authorities or transit routing. NEXVORA exercises no control over third-party privacy or terms." },
  { id: "t-12", num: "12", title: "Website Availability and System Changes", body: "While NEXVORA strives to maintain 99.9% uptime, routine maintenance takes place during low-volume hours (02:00–04:00 AM UTC)." },
  { id: "t-13", num: "13", title: "Limitation of Liability", body: "To the maximum extent permitted by applicable law, NEXVORA shall not be liable for indirect or consequential damages resulting from website downtime or telco packet loss." },
  { id: "t-14", num: "14", title: "User Responsibilities and Indemnification", body: "You agree to indemnify and hold harmless NEXVORA against third-party claims arising out of site misuse, rights infringement, or willful breach of these terms." },
  { id: "t-15", num: "15", title: "Privacy and Personal Information", body: "All identifiable medical information collected during web booking inquiries is treated in compliance with our Privacy Policy." },
  { id: "t-16", num: "16", title: "Changes to These Terms", body: "NEXVORA reserves the right to revise these Terms & Conditions to reflect changes in medical legislation or clinic workflows." },
  { id: "t-17", num: "17", title: "Governing Law and Jurisdiction", body: "These Terms & Conditions shall be governed under the statutory laws of the state and municipal health jurisdiction in which NEXVORA operates." },
  { id: "t-18", num: "18", title: "Contact Us", body: "NEXVORA General Clinic • Office of Legal Counsel & Regulatory Compliance • 100 Medical Plaza Blvd, Suite 400 • legal@nexvora.clinic • +1 (800) 456-NEXV." },
];

export default function TermsOfServicePage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#F4F7FE] py-12">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1A6BFF]">
            LEGAL INFORMATION
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Please read these Terms &amp; Conditions carefully before using the
            NEXVORA website or submitting an appointment request.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
            <span className="rounded-full bg-white px-3 py-1">Last Updated: October 24, 2025</span>
            <span className="rounded-full bg-white px-3 py-1">Effective Date: November 1, 2025</span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-[#1A6BFF]">Version 2.1 (Active Release)</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Terms / Download PDF
            </button>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F4F7FE] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">Table of Contents</h2>
                  <span className="text-xs font-semibold text-[#1A6BFF]">18 Sections</span>
                </div>
                <ul className="mt-3 max-h-[420px] space-y-1 overflow-y-auto text-xs font-medium text-slate-600">
                  {termsSections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block rounded-lg px-2.5 py-1.5 hover:bg-white hover:text-[#1A6BFF]"
                      >
                        {s.num}. {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
                <h3 className="text-sm font-bold text-slate-900">Need Legal Assistance?</h3>
                <p className="mt-1 text-xs text-slate-600">Official Mail: legal@nexvora.clinic</p>
                <Link
                  href="/contact"
                  className="mt-3 inline-block text-xs font-bold text-[#1A6BFF] hover:underline"
                >
                  Contact Legal Team →
                </Link>
              </div>
            </div>
          </aside>

          <div className="space-y-5 lg:col-span-8">
            <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1A6BFF]" />
              <div className="text-xs leading-relaxed text-slate-700">
                <strong className="block text-sm text-slate-900">04. Medical Disclaimer</strong>
                Website content is for general informational purposes only and is not a substitute for professional medical consultation, diagnosis, or treatment.
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div className="text-xs leading-relaxed text-red-900">
                <strong className="block text-sm">05. Emergency Medical Situations</strong>
                In cases of acute chest distress, severe trauma, or stroke symptoms, contact <strong>911 / 112</strong> or visit the nearest emergency facility immediately.
              </div>
            </div>

            {termsSections.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 p-6"
              >
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <FileText className="h-4 w-4 text-[#1A6BFF]" />
                  {s.num}. {s.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Thank You for Visiting NEXVORA"
        subtitle="Please review these terms and our Privacy Policy to understand the conditions governing your use of our website and automated clinical channels."
        primaryLabel="Read Privacy Policy"
        primaryHref="/privacy-policy"
        secondaryLabel="Back to Home"
        secondaryHref="/"
      />
    </div>
  );
}
