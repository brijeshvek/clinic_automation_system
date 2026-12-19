"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthCardLayout } from "@/components/auth/AuthCardLayout";

export default function OtpVerificationPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [resent, setResent] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/reset-password");
  };

  return (
    <AuthCardLayout footerVariant="hipaa">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">OTP Verification</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter the verification code sent to your registered email address or
          mobile number.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
          <Mail className="h-3.5 w-3.5 text-[#0D9488]" />
          Sent to dr.******@nexvorahealth.com
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="grid grid-cols-6 gap-2.5">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#F4F6FB] text-center text-lg font-bold text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:bg-white focus:ring-2 focus:ring-blue-500/15"
            />
          ))}
        </div>

        <p className="text-center text-xs text-slate-500">
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={() => setResent(true)}
            className="font-semibold text-[#1A6BFF] hover:underline"
          >
            {resent ? "OTP Resent!" : "Resend OTP"}
          </button>
        </p>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#0B57D0] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0842A0]"
        >
          Verify OTP
        </button>

        <div className="pt-1 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>
      </form>
    </AuthCardLayout>
  );
}
