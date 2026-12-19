"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { AuthCardLayout } from "@/components/auth/AuthCardLayout";

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/two-factor");
  };

  return (
    <AuthCardLayout>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Sign in to your account to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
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

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Password
          </label>
          <div className="relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:ring-2 focus:ring-blue-500/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-0.5 text-xs">
          <label className="flex items-center gap-2 text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#1A6BFF]"
            />
            Remember Me
          </label>
          <Link
            href="/forgot-password"
            className="font-semibold text-[#1A6BFF] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-[#1A6BFF] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#0F52BA]"
        >
          Sign In
        </button>
      </form>
    </AuthCardLayout>
  );
}
