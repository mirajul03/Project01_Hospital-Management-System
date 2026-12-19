import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { CircleChevronUp } from "lucide-react";
import Home from "./pages/Home";
import DoctorsDetails from "./pages/DoctorsDetails";
import Service from "./pages/Service";
import ServicesDetailPage from "./pages/ServicesDetailPage";
import { Contact } from "./pages/Contact";
import Doctors from "./components/DoctorsPage";
import Login from "./pages/Login";
import DHome from "./pages/DHome";
import List from "./doctor/List";
import Appointments from "./pages/Appointments";
import EditProfile from "./doctor/EditProfile";
import VerifyPaymentPage from "../VerifyPaymentPage";
import VerifyServicePaymentPage from "../VerifyServicePaymentPage";
import PublicLayout from "./components/PublicLayout";

const ScrillToTop = () => {
  const { pathname } = useLocation();


  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.scrolTop = 0;
  }, [pathname]);
  return null;
};


//scroll

const ScrollButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollTop}
      className={`fixed right-4 bottom-6 z-50 w-11 h-11 rounded-full flex items-center justify-center 
      bg-emerald-600 text-white shadow-lg transition-all duration-300 
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} 
      hover:scale-110 hover:shadow-xl`}
      title="Go to top"
    >
      <CircleChevronUp size={22} />
    </button>
  );
};



const App = () => {

  //to lock horizontal overflow for all pages 
  useEffect(() => {
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";
    return () => {
      document.body.style.overflowX = "auto";
      document.documentElement.style.overflowX = "auto";
    };
  }, []);
  return (
    <>
      <ScrillToTop />
      <div className="overflow-x-hidden bg-white text-gray-900">
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorsDetails />} />
            <Route path="/services" element={<Service />} />
            <Route path="/service/:id" element={<ServicesDetailPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/appointments" element={<Appointments />} />
          </Route>

          {/* Doctors  */}
          <Route path="/doctor-admin/login" element={<Login />} />
          <Route path="/doctor-admin/:id" element={<DHome />} />
          <Route path="/doctor-admin/:id/appointments" element={<List />} />
          <Route path="/doctor-admin/:id/profile/edit" element={<EditProfile />} />



          {/* for payment verification */}
          <Route path="/appointment/success" element={<VerifyPaymentPage/>}/>
          <Route path="/appointment/cancel" element={<VerifyPaymentPage/>}/>

          <Route path="/service-appointment/success" element={<VerifyServicePaymentPage/>}/>
          <Route path="/service-appointment/cancel" element={<VerifyServicePaymentPage/>}/>
        </Routes>
      </div>
      <ScrollButton/>
    </>
  );
};

export default App;
