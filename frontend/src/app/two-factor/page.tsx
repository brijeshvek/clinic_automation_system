"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Info, Mail } from "lucide-react";
import { AuthCardLayout } from "@/components/auth/AuthCardLayout";

export default function TwoFactorAuthPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(43);
  const [expired, setExpired] = useState(true);
  const [trustDevice, setTrustDevice] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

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

  const handleResend = () => {
    setExpired(false);
    setSeconds(45);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/patient-portal");
  };

  return (
    <AuthCardLayout>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Two-Factor Authentication
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          For your security, enter the verification code to complete your
          sign-in.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-[#0B57D0]">
          <Mail className="h-3.5 w-3.5" />
          Code sent to: dr.b***@nexvorahealth.com
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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

        {expired && (
          <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-red-600">
            <AlertCircle className="h-3.5 w-3.5" />
            Authentication code has expired. Request a new one.
          </p>
        )}

        <div className="flex items-center justify-between pt-1 text-xs text-slate-600">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={trustDevice}
              onChange={(e) => setTrustDevice(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#1A6BFF]"
            />
            Remember this device for 30 days
          </label>
          <Info className="h-4 w-4 text-slate-400" />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#0B57D0] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0842A0]"
        >
          Verify &amp; Continue
        </button>

        <p className="text-center text-xs text-slate-500">
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={handleResend}
            className="font-semibold text-[#0B57D0] hover:underline"
          >
            Resend Code 0:{seconds.toString().padStart(2, "0")}
          </button>
        </p>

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
