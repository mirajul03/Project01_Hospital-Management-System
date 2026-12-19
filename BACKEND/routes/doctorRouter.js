import express from 'express';

import {
  createDoctor,
  getDoctors,
  getDoctorByID,
  updateDoctor,
  toggleAvailability,
  deleteDoctor,
  doctorLogIn,
} from "../controllers/doctorController.js";
import doctorAuth from '../middlewares/doctorAuth.js';
import upload from '../middlewares/multer.js';
import adminAuth from '../middlewares/adminAuth.js';

const doctorRouter = express.Router();

doctorRouter.get("/", getDoctors);
doctorRouter.post('/login', doctorLogIn);

doctorRouter.get("/:id", getDoctorByID);
doctorRouter.post("/", adminAuth, upload.single("image"), createDoctor);

//after login 
doctorRouter.put("/:id", doctorAuth, upload.single("image"), updateDoctor);
doctorRouter.post("/:id/toggle-availability", doctorAuth, toggleAvailability);
doctorRouter.delete ("/:id", adminAuth, deleteDoctor);

export default doctorRouter;



