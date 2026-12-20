import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 print:hidden">
      <div className="mx-auto max-w-[1480px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="inline-block rounded-lg bg-white px-3 py-1.5">
              <img
                src="/images/logo-horizontal.png"
                alt="NEXVORA General Clinic"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Pioneering patient-centered healthcare with clinical automation,
              modern facilities, and dedicated specialist teams available round
              the clock.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs text-teal-300">
              <ShieldCheck className="h-4 w-4" />
              Licensed Medical Authority
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About NEXVORA
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="transition hover:text-white">
                  Find a Doctor
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="transition hover:text-white">
                  Clinic Facilities
                </Link>
              </li>
              <li>
                <Link href="/patient-portal" className="transition hover:text-white">
                  Patient Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/general-consultation"
                  className="transition hover:text-white"
                >
                  General Medicine
                </Link>
              </li>
              <li>
                <Link
                  href="/services/health-checkups"
                  className="transition hover:text-white"
                >
                  Urgent Care & Triage
                </Link>
              </li>
              <li>
                <Link
                  href="/services/laboratory"
                  className="transition hover:text-white"
                >
                  Diagnostic Labs
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  Pediatric Care
                </Link>
              </li>
              <li>
                <Link
                  href="/services/pharmacy"
                  className="transition hover:text-white"
                >
                  Telehealth Consults
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>450 Healthcare Blvd, Suite 200, Metro Medical District</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#1A6BFF]" />
                <span>+1 (800) 555-NEXV</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#1A6BFF]" />
                <span>care@nexvora-clinic.org</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>Open Mon - Sun: 24/7 Triage</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-slate-500">
              Stay updated with clinical news, wellness advisories, and prevention guides.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 NEXVORA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="transition hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition hover:text-slate-300">
              Terms & Conditions
            </Link>
            <Link href="/faq" className="transition hover:text-slate-300">
              FAQ
            </Link>
            <Link href="/404" className="transition hover:text-slate-300">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
