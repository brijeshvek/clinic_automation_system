import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Info,
  Mail,
  ShieldCheck,
} from "lucide-react";

function AuthShell({
  children,
  hipaaFooter = false,
}: {
  children: ReactNode;
  hipaaFooter?: boolean;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F6F8FC] px-4 py-12">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
        <div className="mb-6 flex justify-center">
          <Link to="/dashboard">
            <img
              src="/images/logo-horizontal.png"
              alt="NEXVORA General Clinic Automation System"
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>
        {children}
      </div>
      <div className="relative z-10 mt-6 text-center text-xs text-slate-500">
        {hipaaFooter ? (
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

export function LoginPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("dr.arjun@nexvora.clinic");
  const [password, setPassword] = useState("Nexvora@2026");
  const [showPwd, setShowPwd] = useState(false);

  return (
    <AuthShell>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Sign in to your account to continue.
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/two-factor");
        }}
        className="mt-7 space-y-4"
      >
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
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Password
          </label>
          <div className="relative">
            <input
              required
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm outline-none focus:border-[#1A6BFF]"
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
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-slate-600">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
            Remember Me
          </label>
          <Link
            to="/forgot-password"
            className="font-semibold text-[#1A6BFF] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[#1A6BFF] py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-[#0F52BA]"
        >
          Sign In
        </button>
        <div className="text-center">
          <Link
            to="/dashboard"
            className="text-xs font-medium text-slate-400 hover:text-[#1A6BFF]"
          >
            Quick Demo: Enter ERP Dashboard →
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  return (
    <AuthShell>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Forgot Password?</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your registered email address or username. We&apos;ll send you
          instructions to reset your password.
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/otp-verification");
        }}
        className="mt-7 space-y-5"
      >
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Email or Username
          </label>
          <input
            required
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email or username"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[#0B57D0] py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0842A0]"
        >
          Send Reset Link
        </button>
        <div className="text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

export function OtpVerificationPage() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [resent, setResent] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  return (
    <AuthShell hipaaFooter>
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
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/reset-password");
        }}
        className="mt-7 space-y-5"
      >
        <div className="grid grid-cols-6 gap-2.5">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(-1);
                const next = [...digits];
                next[i] = v;
                setDigits(next);
                if (v && i < 5) refs.current[i + 1]?.focus();
              }}
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#F4F6FB] text-center text-lg font-bold outline-none focus:border-[#1A6BFF] focus:bg-white"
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
          className="w-full rounded-xl bg-[#0B57D0] py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0842A0]"
        >
          Verify OTP
        </button>
        <div className="text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);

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

  return (
    <AuthShell>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">Create New Password</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Choose a strong password to secure your account.
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/login");
        }}
        className="mt-6 space-y-4"
      >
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
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm outline-none focus:border-[#1A6BFF]"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-2.5 text-slate-400"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-[#F4F6FD] p-4">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase text-slate-600">
            <span>SECURITY CRITERIA</span>
            <span className="text-[#1A6BFF]">{metCount}/5</span>
          </div>
          <div className="my-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#1A6BFF] transition-all"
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
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                ) : (
                  <Circle className="h-3.5 w-3.5 text-slate-400" />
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
          <input
            required
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Confirm your new password"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#1A6BFF]"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#1A6BFF] py-3 text-sm font-semibold text-white hover:bg-[#0F52BA]"
        >
          Reset Password
        </button>
        <div className="text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

export function TwoFactorPage() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(43);
  const [expired, setExpired] = useState(true);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  return (
    <AuthShell>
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

      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/dashboard");
        }}
        className="mt-6 space-y-4"
      >
        <div className="grid grid-cols-6 gap-2.5">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(-1);
                const next = [...digits];
                next[i] = v;
                setDigits(next);
                if (v && i < 5) refs.current[i + 1]?.focus();
              }}
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#F4F6FB] text-center text-lg font-bold outline-none focus:border-[#1A6BFF] focus:bg-white"
            />
          ))}
        </div>

        {expired && (
          <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-red-600">
            <AlertCircle className="h-3.5 w-3.5" />
            Authentication code has expired. Request a new one.
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-slate-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
            Remember this device for 30 days
          </label>
          <Info className="h-4 w-4 text-slate-400" />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#0B57D0] py-3 text-sm font-semibold text-white hover:bg-[#0842A0]"
        >
          Verify &amp; Continue
        </button>

        <p className="text-center text-xs text-slate-500">
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={() => {
              setExpired(false);
              setSeconds(45);
            }}
            className="font-semibold text-[#0B57D0] hover:underline"
          >
            Resend Code 0:{seconds.toString().padStart(2, "0")}
          </button>
        </p>

        <div className="text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
