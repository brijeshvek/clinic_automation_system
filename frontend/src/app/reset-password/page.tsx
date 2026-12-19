"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Eye, EyeOff } from "lucide-react";
import { AuthCardLayout } from "@/components/auth/AuthCardLayout";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const criteria = useMemo(
    () => [
      { label: "Minimum 8 characters", met: password.length >= 8 },
      { label: "At least one uppercase letter (A-Z)", met: /[A-Z]/.test(password) },
      { label: "At least one lowercase letter (a-z)", met: /[a-z]/.test(password) },
      { label: "At least one number (0-9)", met: /[0-9]/.test(password) },
      { label: "At least one special character (!@#$%)", met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
    ],
    [password]
  );

  const metCount = criteria.filter((c) => c.met).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return;
    router.push("/login");
  };

  return (
    <AuthCardLayout>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Create New Password
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Choose a strong password to secure your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            New Password
          </label>
          <div className="relative">
            <input
              required
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your new password"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 outline-none focus:border-[#1A6BFF]"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Security Criteria Box */}
        <div className="rounded-xl border border-blue-100 bg-[#F4F6FD] p-4">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-600">
            <span>SECURITY CRITERIA</span>
            <span className="text-[#1A6BFF]">{metCount}/5</span>
          </div>
          <div className="my-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#1A6BFF] transition-all duration-300"
              style={{ width: `${(metCount / 5) * 100}%` }}
            />
          </div>
          <ul className="space-y-1.5 text-xs">
            {criteria.map((c) => (
              <li
                key={c.label}
                className={`flex items-center gap-2 ${
                  c.met ? "font-semibold text-[#0D9488]" : "text-slate-500"
                }`}
              >
                {c.met ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                ) : (
                  <Circle className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                )}
                {c.label}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Confirm Password
          </label>
          <div className="relative">
            <input
              required
              type={showConfirm ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm your new password"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 outline-none focus:border-[#1A6BFF]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              {showConfirm ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {confirm && password !== confirm && (
            <p className="mt-1 text-xs text-red-600">Passwords do not match.</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#1A6BFF] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0F52BA]"
        >
          Reset Password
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
