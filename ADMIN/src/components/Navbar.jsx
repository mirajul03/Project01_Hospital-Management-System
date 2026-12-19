import { useState } from "react";
import { CalendarDays, ClipboardList, LayoutDashboard, List, LogOut, PlusSquare, Stethoscope, UserPlus, Users, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const navigationItems = [
  { label: "Dashboard", path: "/h", icon: LayoutDashboard },
  { label: "Add Doctor", path: "/add", icon: UserPlus },
  { label: "List Doctors", path: "/list", icon: Users },
 // { label: "Available Doctors", path: "/available-doctors", icon: Users },
  { label: "Appointments", path: "/appointments", icon: CalendarDays },
  { label: "Services Dashboard", path: "/service-dashboard", icon: Stethoscope },
  { label: "Add Services", path: "/add-service", icon: PlusSquare },
  { label: "List Services", path: "/list-services", icon: List },
  { label: "Service Appointments", path: "/services-ppointments", icon: ClipboardList },
];

export default function Navbar() {
  const isSignedIn = Boolean(localStorage.getItem("adminToken_v1"));
  const navigate = useNavigate();
  const [showLoginRequired, setShowLoginRequired] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  const handleSignOut = () => {
    localStorage.removeItem("adminToken_v1");
    navigate("/");
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginBusy(true);
    setLoginError("");
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:9999"}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.token) throw new Error(body.message || "Unable to sign in.");
      localStorage.setItem("adminToken_v1", body.token);
      window.location.assign("/h");
    } catch (error) {
      setLoginError(error.message || "Could not reach the admin server.");
    } finally {
      setLoginBusy(false);
    }
  };

  return (
    <header className="mb-6 border-b border-emerald-100 bg-white px-4 py-3 shadow-sm">
      <div className="mx-auto flex max-w-[1500px] items-center gap-4">
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <img src={logo} alt="Omni Care" className="h-10 w-10 rounded-full object-cover" />
          <div><p className="text-sm font-semibold text-emerald-700">Omni Care</p><p className="text-xs text-slate-500">Care yourself by own</p></div>
        </div>

        <nav aria-label="Admin navigation" className="flex min-w-0 flex-1 items-center justify-center overflow-x-auto">
          <div className="flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 p-1.5 shadow-inner">
            {navigationItems.map(({ label, path, icon: Icon }) => isSignedIn ? (
              <NavLink key={path} to={path} className={({ isActive }) => `inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${isActive ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-emerald-700"}`}>
                <Icon size={15} /> {label}
              </NavLink>
            ) : (
              <button key={path} type="button" onClick={() => setShowLoginRequired(true)} className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-emerald-700 hover:shadow-sm">
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        </nav>

        {isSignedIn ? (
          <button type="button" onClick={handleSignOut} className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-amber-500 px-3 py-2 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-amber-600"><LogOut size={16} /> Sign Out</button>
        ) : (
          <button type="button" onClick={() => setShowLoginRequired(true)} className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-700">Admin Login</button>
        )}
      </div>
      {showLoginRequired && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/35 px-4" role="dialog" aria-modal="true" aria-labelledby="login-required-title">
          <div className="relative w-full max-w-sm rounded-xl border border-emerald-100 bg-white p-6 text-center shadow-xl">
            <button type="button" onClick={() => setShowLoginRequired(false)} className="absolute right-3 top-3 rounded-full p-1 text-slate-500 hover:bg-slate-100" aria-label="Close login popup"><X size={18} /></button>
            <img src={logo} alt="Omni Care" className="mx-auto mb-3 h-12 w-12 rounded-full object-cover" />
            <h2 id="login-required-title" className="text-xl font-bold text-slate-800">Admin sign in</h2>
            <p className="mt-1 text-sm text-slate-600">Sign in to manage Omni Care.</p>
            <form onSubmit={handleLogin} className="mt-5 space-y-3 text-left">
              <label className="block text-sm font-medium text-slate-700">Email
                <input autoComplete="username" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className="mt-1 w-full rounded-lg border border-emerald-100 px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
              </label>
              <label className="block text-sm font-medium text-slate-700">Password
                <input autoComplete="current-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required className="mt-1 w-full rounded-lg border border-emerald-100 px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
              </label>
              {loginError && <p role="alert" className="text-sm text-rose-600">{loginError}</p>}
              <button disabled={loginBusy} type="submit" className="w-full rounded-full bg-emerald-600 px-5 py-2 font-medium text-white hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60">{loginBusy ? "Signing in…" : "Sign in"}</button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
