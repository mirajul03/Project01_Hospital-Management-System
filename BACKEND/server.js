import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import { clerkMiddleware } from '@clerk/express'
import { connectDB} from './config/db.js';
import doctorRouter from './routes/doctorRouter.js';
import serviceRouter from './routes/serviceRouter.js';
import appoinmentRouter from './routes/apointmentRouter.js';
import serviceAppointmentRouter from './routes/servicesAppointmentRouter.js';
import adminRouter from './routes/adminRouter.js';



const app = express();
const port = process.env.PORT || 9999;
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
];



//middlewar
app.use(cors({
     origin: function (origin, callback){
        if(!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)){
            return callback (null, true)
        }

        return callback (new Error ("Not allowed by the Cors"));
     },
     credentials: true,
     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
     allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use (clerkMiddleware());
app.use(express.json({limit:"20mb"}));
app.use(express.urlencoded({ limit: "20mb", extended: true}));


// Db

connectDB().catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
});


//routes
app.use("/api/doctors", doctorRouter);
app.use("/api/admin", adminRouter);
app.use("/api/services", serviceRouter);
app.use("/api/appointments", appoinmentRouter);
app.use("/api/service-appointments", serviceAppointmentRouter);

app.get ('/', (req, res) => {
    res.send ("API is WORKING ");
});

app.listen(port,() => {
    console.log(`server started on http://localhost:${port}`);
})





