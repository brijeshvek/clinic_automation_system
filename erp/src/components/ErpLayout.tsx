import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  BarChart3,
  Bell,
  Calendar,
  ChevronDown,
  CreditCard,
  FileText,
  FlaskConical,
  FolderOpen,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Pill,
  Plus,
  Receipt,
  Search,
  Settings,
  ShieldCheck,
  Stethoscope,
  Ticket,
  Truck,
  UserCheck,
  UserCog,
  Users,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/patients", label: "Patients", icon: Users },
  { to: "/appointments", label: "Appointments", icon: Calendar },
  { to: "/queue", label: "Queue / Tokens", icon: Ticket },
  { to: "/doctors-staff", label: "Doctors & Staff", icon: UserCog },
  { to: "/consultations", label: "Consultations", icon: Stethoscope },
  { to: "/prescriptions", label: "Prescriptions", icon: FileText },
  { to: "/pharmacy", label: "Pharmacy", icon: Pill },
  { to: "/laboratory", label: "Laboratory", icon: FlaskConical },
  { to: "/suppliers", label: "Suppliers & Purchases", icon: Truck },
  { to: "/billing", label: "Billing & Payments", icon: CreditCard },
  { to: "/expenses", label: "Expenses & Accounts", icon: Receipt },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/notifications", label: "Notifications / WhatsApp", icon: MessageSquare },
  { to: "/documents", label: "Documents", icon: FolderOpen },
  { to: "/patient-portal", label: "Patient Portal", icon: UserCheck },
  { to: "/website-management", label: "Clinic Website", icon: Globe },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/audit-security", label: "Audit & Security", icon: ShieldCheck },
];

export function ErpLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickMenuOpen, setQuickMenuOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "GU" | "HI">("EN");
  const [globalSearch, setGlobalSearch] = useState("");

  const currentNav =
    NAV_ITEMS.find((item) => location.pathname.startsWith(item.to)) ||
    NAV_ITEMS[0];

  return (
    <div className="flex min-h-screen bg-[#F5F7FB] text-slate-900">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white transition-transform duration-200 print:hidden lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
          <Link to="/dashboard" className="flex items-center gap-2">
            <img
              src="/images/logo-horizontal.png"
              alt="NEXVORA ERP"
              className="h-8 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="no-scrollbar flex-1 space-y-0.5 overflow-y-auto px-2.5 py-3">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all ${
                  isActive
                    ? "bg-blue-50/90 font-semibold text-[#1A6BFF] shadow-xs ring-1 ring-blue-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Bottom User Profile */}
        <div className="border-t border-slate-100 p-3">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1A6BFF] text-xs font-bold text-white">
                AM
              </div>
              <div className="truncate">
                <p className="truncate text-xs font-bold text-slate-900">
                  Dr. Arjun Mehta
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  Owner / Super Admin
                </p>
              </div>
            </div>
            <button
              type="button"
              title="Sign Out"
              onClick={() => navigate("/login")}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md print:hidden sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden items-center gap-1.5 text-xs sm:flex">
              <Link to="/dashboard" className="text-slate-400 hover:text-slate-700">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <span className="font-bold text-slate-800">{currentNav.label}</span>
            </div>
          </div>

          {/* Global Search */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search patients, appointments, invoices..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-10 pr-4 text-xs text-slate-900 outline-none transition focus:border-[#1A6BFF] focus:bg-white"
            />
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setQuickMenuOpen(!quickMenuOpen)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D9488]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Quick Action</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {quickMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {[
                    { label: "+ Book Appointment", to: "/appointments" },
                    { label: "+ Register Patient", to: "/patients" },
                    { label: "+ Start Consultation", to: "/consultations" },
                    { label: "+ Create Invoice", to: "/billing" },
                    { label: "+ New Lab Request", to: "/laboratory" },
                  ].map((qa) => (
                    <button
                      key={qa.label}
                      type="button"
                      onClick={() => {
                        setQuickMenuOpen(false);
                        navigate(qa.to);
                      }}
                      className="block w-full rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#1A6BFF]"
                    >
                      {qa.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/notifications"
              className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              title="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </Link>

            <Link
              to="/audit-security"
              className="hidden rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 sm:inline-flex"
              title="System Status & Security"
            >
              <Activity className="h-4 w-4 text-[#0D9488]" />
            </Link>

            <button
              type="button"
              onClick={() =>
                setLang((p) => (p === "EN" ? "GU" : p === "GU" ? "HI" : "EN"))
              }
              className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {lang}
            </button>

            <Link
              to="/settings"
              className="hidden h-8 w-8 items-center justify-center rounded-full bg-[#1A6BFF] text-xs font-bold text-white sm:flex"
              title="Settings & Profile"
            >
              AM
            </Link>
          </div>
        </header>

        {/* Print-Only Clinic Letterhead */}
        <div className="hidden items-center justify-between border-b-2 border-[#1A6BFF] pb-4 mb-5 print:flex">
          <div className="flex items-center gap-3">
            <img src="/images/logo-horizontal.png" alt="NEXVORA Clinic" className="h-10 w-auto" />
            <div>
              <p className="text-sm font-extrabold text-slate-900">NEXVORA General Clinic Automation System</p>
              <p className="text-[11px] text-slate-500">Sunrise Multispeciality Clinic • Andheri West, Mumbai • +91 22 2684 0000</p>
            </div>
          </div>
          <div className="text-right text-[11px] text-slate-500">
            <p className="font-bold text-slate-800">{currentNav.label} Report</p>
            <p>Printed: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Page Body */}
        <main className="flex-1 p-4 print:p-0 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
