"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AuthCardLayout } from "@/components/auth/AuthCardLayout";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/otp-verification");
  };

  return (
    <AuthCardLayout>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Forgot Password?</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Enter your registered email address or username. We&apos;ll send you
          instructions to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Email or Username
          </label>
          <input
            required
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Enter your email or username"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#0B57D0] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0842A0]"
        >
          Send Reset Link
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
