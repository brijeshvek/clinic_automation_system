"use client";

import Link from "next/link";
import { Lock, Mail, Printer, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";

const privacySections = [
  { id: "sec-1", num: "01", title: "Introduction", body: "Welcome to NEXVORA General Clinic (\"NEXVORA\", \"we\", \"our\", or \"us\"). We respect your personal privacy and are uncompromisingly committed to handling personal information responsibly, transparently, and in rigorous accordance with modern data protection standards." },
  { id: "sec-2", num: "02", title: "Information We Collect", body: "Depending on how you interact with our website and outpatient clinic services, we may collect Personal Information (full legal name, phone number, email, mailing address), Appointment Information (selected doctor, service category, preferred date/time), Enquiry Information, and Technical & Usage Logs." },
  { id: "sec-3", num: "03", title: "How We Use Your Information", body: "Data acquired via the NEXVORA digital ecosystem is leveraged exclusively for: 1. Appointment Coordination, 2. Direct Communication, 3. Service Preparation, 4. Systems Operations, 5. Security & Triage Integrity, and 6. Statutory Compliance." },
  { id: "sec-4", num: "04", title: "Medical and Health Information", body: "Warning: If you are experiencing a life-threatening medical emergency, call 911 or visit your nearest hospital emergency department immediately. All authenticated clinical records, physician chart reviews, pharmacy orders, and diagnostic imaging analyses are sequestered within our dedicated, HIPAA-compliant patient EHR repository, strictly isolated from public internet web forms." },
  { id: "sec-5", num: "05", title: "Cookies and Tracking Technologies", body: "We utilize minimal cookies necessary to deliver functional integrity: Essential Technical Cookies (Always Active), Functional Preferences (Configurable), Aggregated Diagnostics & Analytics (Anonymized), and Zero Ad Trackers (Third-Party Behavioral Advertising Trackers: None Installed)." },
  { id: "sec-6", num: "06", title: "How We Share Information", body: "Personal information is never sold, leased, rented, or monetized under any circumstances. We share submitted details only with Authorized Clinic Staff, Vetted Infrastructure under BAAs, Statutory Mandates, or with Explicit Affirmative Consent." },
  { id: "sec-7", num: "07", title: "Data Storage and Retention", body: "SOC-2 Type II and ISO-27001 certified regional cloud repositories with AES-256 encryption at rest. General inquiries are automatically purged after 24 months; formal outpatient booking records are archived in compliance with state medical board statutes." },
  { id: "sec-8", num: "08", title: "How We Protect Your Information", body: "1. Role-Based Access (RBAC), 2. TLS 1.3 Transmission with HSTS, 3. Round-the-clock Web Application Firewall (WAF) Threat Monitoring, and 4. Mandatory quarterly HIPAA privacy refresher certifications for staff." },
  { id: "sec-9", num: "09", title: "Your Privacy Rights and Choices", body: "You are empowered with the Right to Access, Right to Rectification, Right to Erasure, Right to Withdraw Consent, Right to Object & Restrict, and Right to Lodge Inquiries with our Data Protection Officer." },
  { id: "sec-10", num: "10", title: "Third-Party Websites and Services", body: "Our website may occasionally provide links to external resources such as public health bulletins or regional transit routing. These external platforms operate independently under their own privacy statements." },
  { id: "sec-11", num: "11", title: "Children's Privacy", body: "We do not knowingly solicit or collect personal information online from children under the age of 18 without verified parental consent. Pediatric appointments must be initiated by a parent or legal guardian." },
  { id: "sec-12", num: "12", title: "Changes to This Privacy Policy", body: "Version 2.4 (Active Release) — Updated: Oct 24, 2025 | Effective: Nov 1, 2025. Substantive updates will be published on this page alongside revised effective timestamps." },
  { id: "sec-13", num: "13", title: "Contact Us About Privacy", body: "NEXVORA General Clinic • Data Protection & Compliance Office • 742 Healthcare Blvd, Suite 100, West District Medical Center • privacy@nexvora.clinic • +1 (800) 456-NEXV (ext. 4)." },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#F4F7FE] py-12">
        <div className="mx-auto max-w-[1480px] px-3 sm:px-4 lg:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1A6BFF]">
            LEGAL INFORMATION
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Your privacy matters to us. This Privacy Policy explains how NEXVORA
            handles personal information when you visit our website, contact our
            clinic, or submit an appointment request.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
            <span className="rounded-full bg-white px-3 py-1">Last Updated: October 24, 2025</span>
            <span className="rounded-full bg-white px-3 py-1">Effective Date: November 1, 2025</span>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-[#0D9488]">256-Bit Encrypted Portal</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Policy / Download PDF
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
                  <span className="text-xs font-semibold text-[#1A6BFF]">13 Sections</span>
                </div>
                <ul className="mt-3 space-y-1 text-xs font-medium text-slate-600">
                  {privacySections.map((s) => (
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

              <div className="rounded-2xl border border-teal-200 bg-[#F0FDF9] p-5">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0D9488]">
                  <Mail className="h-4 w-4" />
                  Have Privacy Questions?
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">
                  Our designated data privacy officer is available to address
                  personal data concerns, subject access requests, and
                  compliance audits.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-block text-xs font-bold text-[#0D9488] hover:underline"
                >
                  Contact Privacy Officer →
                </Link>
              </div>
            </div>
          </aside>

          <div className="space-y-5 lg:col-span-8">
            <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#1A6BFF]" />
              <div className="text-xs leading-relaxed text-slate-700">
                <strong className="block text-sm text-slate-900">
                  HIPAA &amp; Data Protection Alignment
                </strong>
                All authenticated clinical records are isolated from public
                internet web forms inside our encrypted EHR repository.
              </div>
            </div>

            {privacySections.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 p-6"
              >
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <Lock className="h-4 w-4 text-[#0D9488]" />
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
        title="Your Privacy Is Important"
        subtitle="Please review this Privacy Policy periodically to stay informed about how personal information is handled through the NEXVORA website."
        primaryLabel="Book an Appointment"
        primaryHref="/book-appointment"
        secondaryLabel="Back to Home"
        secondaryHref="/"
      />
    </div>
  );
}
