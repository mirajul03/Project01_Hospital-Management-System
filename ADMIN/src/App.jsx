import { Outlet, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./pages/Hero";
import Home from "./pages/Home";
import Add from "./pages/add";
import AddSer from "./pages/AddSer";
import ListPage from "./components/ListPage";
import AppointmentsPages from "./components/AppointmentsPages";
import SerDashboard from "./pages/serDashboard";
import ListService from "./pages/ListService";
import { ServiceAppoinntmnets } from "./pages/ServiceAppoinntmnets";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route element={<RequireAuth />}>
        <Route path="/h" element={<Home />} />
        <Route path="/add" element={<Add />}/>
        <Route path="/list" element={<ListPage />}/>
        <Route path="/available-doctors" element={<ListPage />}/>
        <Route path="/appointments" element={<AppointmentsPages />}/>
        <Route path="/service-dashboard" element={<SerDashboard />}/>
        <Route path="/add-service" element={<AddSer />}/>
        <Route path="/list-services" element={<ListService />}/>
        <Route path="/services-ppointments" element={<ServiceAppoinntmnets />}/>
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

function RequireAuth() {
  const isSignedIn = Boolean(localStorage.getItem("adminToken_v1"));
  if (isSignedIn) return <><Navbar /><Outlet /></>;

  return (
    <div className="grid min-h-screen place-items-center bg-emerald-50 px-4 text-center">
      <div className="w-full max-w-sm rounded-xl border border-emerald-100 bg-white p-6 shadow-md">
        <h1 className="text-xl font-bold text-slate-800">Log in required</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in with your Omni Care administrator account to continue.</p>
        <a href="/" className="mt-5 inline-flex rounded-full bg-emerald-600 px-5 py-2 font-medium text-white hover:bg-emerald-700">Go to admin sign in</a>
      </div>
    </div>
  );
};
