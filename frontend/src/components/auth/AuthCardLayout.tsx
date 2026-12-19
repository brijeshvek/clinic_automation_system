import { ReactNode } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

interface AuthCardLayoutProps {
  children: ReactNode;
  footerVariant?: "copyright" | "hipaa";
}

export function AuthCardLayout({
  children,
  footerVariant = "copyright",
}: AuthCardLayoutProps) {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden bg-[#F6F8FC] px-4 py-12">
      {/* Subtle radial glow matching the Figma auth screens */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/45 blur-3xl" />

      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-slate-200/70 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
        {/* Top Brand Logo */}
        <div className="mb-6 flex justify-center">
          <Link href="/">
            <img
              src="/images/logo-horizontal.png"
              alt="NEXVORA General Clinic Automation System"
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>

        {children}
      </div>

      {/* Bottom Footer Text */}
      <div className="relative z-10 mt-6 text-center text-xs text-slate-500">
        {footerVariant === "hipaa" ? (
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            End-to-End HIPAA Compliant Session • Nexvora Identity Gateway
          </span>
        ) : (
          <span>© 2025 Nexvora Systems Inc. All rights reserved.</span>
        )}
      </div>
    </div>
  );
}
