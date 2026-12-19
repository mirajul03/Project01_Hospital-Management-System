import express from 'express';
import { clerkMiddleware, requireAuth } from '@clerk/express';

import { cancelAppointment, confirmPayment, createAppointment, getAppointments, getAppointmentsByDoctor, getAppointmentsByPatient, getBookedSlots, getGuestAppointments, getRegisterUserCount, getStats, updateAppointment, updateDoctorAppointment } from '../controllers/appointmentController.js';
import doctorAuth from '../middlewares/doctorAuth.js';
import adminAuth from '../middlewares/adminAuth.js';

const appoinmentRouter = express.Router();

appoinmentRouter.get("/", adminAuth, getAppointments);
appoinmentRouter.get("/confirm",confirmPayment);
appoinmentRouter.get("/stats/summary", adminAuth, getStats);


// authenticate router.
appoinmentRouter.post("/", clerkMiddleware(), createAppointment);
appoinmentRouter.get('/me', clerkMiddleware(), requireAuth(), getAppointmentsByPatient);
appoinmentRouter.get("/guest/:guestId", getGuestAppointments);

appoinmentRouter.get("/doctor/:doctorId/slots", getBookedSlots);
appoinmentRouter.get("/doctor/:doctorId", doctorAuth, getAppointmentsByDoctor);
appoinmentRouter.put("/:id/doctor", doctorAuth, updateDoctorAppointment);

appoinmentRouter.post("/:id/cancel", adminAuth, cancelAppointment);
appoinmentRouter.get('/patients/count', adminAuth, getRegisterUserCount);
appoinmentRouter.get('/paitents/count', adminAuth, getRegisterUserCount);
appoinmentRouter.put("/:id", adminAuth, updateAppointment);

export default appoinmentRouter;



