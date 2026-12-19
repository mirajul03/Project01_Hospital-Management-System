import express from 'express';

import { 
    createService,
    deleteService,
    getService,
    getServiceById,
    updateService
 } from '../controllers/serviceController.js';
import upload from '../middlewares/multer.js';
import adminAuth from '../middlewares/adminAuth.js';
const serviceRouter = express.Router();

const uploadServiceImage = (req, res, next) => {
    upload.single("image")(req, res, (error) => {
        if (!error) return next();
        const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
        return res.status(status).json({
            success: false,
            message: error.message || "Could not read the uploaded service image.",
        });
    });
};

serviceRouter.get("/", getService);
serviceRouter.get ("/:id", getServiceById);

serviceRouter.post('/', adminAuth, uploadServiceImage, createService);
serviceRouter.put ("/:id", adminAuth, uploadServiceImage, updateService);

serviceRouter.delete("/:id", adminAuth, deleteService);

export default serviceRouter;
