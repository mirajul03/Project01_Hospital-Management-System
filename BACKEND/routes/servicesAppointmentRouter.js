import express from "express";
import { clerkMiddleware, requireAuth } from "@clerk/express";

import { cancelServiceAppointment, confirmServicePayment,
    createServiceAppointment,
    getServiceAppointment,
    getServiceAppointmentById,
    getServiceAppointmentStats,
    updateServiceAppoitment,
    getServiceAppointmentByPatient
 } from "../controllers/serviceAppointmentController.js";
import adminAuth from "../middlewares/adminAuth.js";

const serviceAppointmentRouter = express.Router();

serviceAppointmentRouter.get("/", adminAuth, getServiceAppointment);
serviceAppointmentRouter.get ("/confirm", confirmServicePayment);
serviceAppointmentRouter.get ("/stats/summery", adminAuth, getServiceAppointmentStats);
serviceAppointmentRouter.get ("/stats/summary", adminAuth, getServiceAppointmentStats);

serviceAppointmentRouter.post("/", clerkMiddleware(), requireAuth(), createServiceAppointment);
serviceAppointmentRouter.get("/me", clerkMiddleware(), requireAuth(), getServiceAppointmentByPatient);

serviceAppointmentRouter.get("/:id", adminAuth, getServiceAppointmentById);
serviceAppointmentRouter.put("/:id", adminAuth, updateServiceAppoitment);
serviceAppointmentRouter.post("/:id/cancel", adminAuth, cancelServiceAppointment);

export default serviceAppointmentRouter;





