import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";


const API_BASE = "http://localhost:9999";


const VerifyServicePaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        let cancelled = false;
        const VerifyServicePaymentPage = async() => {
            const params = new URLsearchParams(location.search || "");
            const sessionId = params.get("session_id");

            if(location.pathname === "/service-appointment/cancel"){
                if (!cancelled) {
                    navigate("/appointments?service_payment=failed", {
                        replace: true,
                    });
                }
                return;
            }
            try {
                const res = await axios.get(
                    `${API_BASE}/api/service-appointments/confirm`,
                    {
                        params: { session_id: sessionId},
                        timeout: 15000,
                    },
                );

                if(cancelled) return;
                if(res?.data?.success){
                    navigate("/appointments?services_payment=Paid", {
                        replace: true,
                });
                } else {
                    navigate("/appointments?services_payment=Failed",{
                        replace: true
                    })
                }
            } catch (error) {
                console.error("service Payment Verification Failed", error);
                if(!cancelled){
                    navigate("/appointments?services_payment=Failed", {
                        replace: true,
                    });
                }
            }
        };
        VerifyServicePaymentPage();
        return() => {
            cancelled = true;
        };
    }, [location, navigate]);
    return null;
};

export default VerifyServicePaymentPage;
