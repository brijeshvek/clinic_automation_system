import Link from "next/link";
import { Calendar, Phone } from "lucide-react";
import { AuroraBackground } from "@/components/reactbits/AuroraBackground";
import { Magnet } from "@/components/reactbits/Magnet";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Ready to Prioritize Your Health?",
  subtitle = "Request an appointment online in under 60 seconds. Receive instant reference tracking and WhatsApp confirmation from our reception desk.",
  primaryLabel = "Book Appointment Now",
  primaryHref = "/book-appointment",
  secondaryLabel = "Call +91 79 4800 2200",
  secondaryHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-[1480px] overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F4C81] via-[#1A6BFF] to-[#0D9488] px-6 py-12 text-center text-white shadow-xl shadow-blue-900/10 sm:px-12 sm:py-16">
        <AuroraBackground variant="gradient" />
        <div className="relative z-10 mx-auto max-w-2xl space-y-5">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-blue-50/90 sm:text-base">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Magnet>
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#1A6BFF] shadow-md transition hover:bg-blue-50"
              >
                <Calendar className="h-4 w-4" />
                {primaryLabel}
              </Link>
            </Magnet>
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
