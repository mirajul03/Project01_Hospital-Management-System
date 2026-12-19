import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Stripe from "stripe";
import { getAuth } from "@clerk/express";
import { clerkClient } from "@clerk/clerk-sdk-node";

const stripeKey = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRE_KEY;
const stripe = stripeKey
  ? new Stripe(stripeKey)
  : null;

const numberValue = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const BOOKABLE_TIMES = new Set(
  Array.from({ length: 10 }, (_, index) => {
    const hour = index + 9;
    return `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;
  }),
);

const getIndiaDateKey = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const isValidBookingSlot = (date, time) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || "")) || !BOOKABLE_TIMES.has(String(time || ""))) return false;
  const parsed = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === date && parsed.getUTCDay() !== 0 && date >= getIndiaDateKey();
};

const userId = (req) => {
  try { return req.auth?.userId || getAuth(req)?.userId || null; } catch { return null; }
};

const frontendUrl = (req) => {
  const value = process.env.FRONTEND_URL || req.get("origin");
  return value ? value.replace(/\/$/, "") : null;
};

const pagination = (query) => {
  const limit = Math.min(200, Math.max(1, Number.parseInt(query.limit, 10) || 50));
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  return { limit, page, skip: (page - 1) * limit };
};

export const getAppointments = async (req, res) => {
  try {
    const { doctorId, mobile, status, createdBy, patientClerkId, search } = req.query;
    const { limit, page, skip } = pagination(req.query);
    const filter = {};
    if (doctorId) filter.doctorId = doctorId;
    if (mobile) filter.mobile = mobile;
    if (status) filter.status = status;
    if (createdBy || patientClerkId) filter.createdBy = createdBy || patientClerkId;
    if (search?.trim()) {
      const expression = new RegExp(search.trim(), "i");
      filter.$or = [{ patientName: expression }, { mobile: expression }, { notes: expression }];
    }
    const [appointment, total] = await Promise.all([
      Appointment.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit)
        .populate("doctorId", "name specialization imageUrl").lean(),
      Appointment.countDocuments(filter),
    ]);
    return res.json({ success: true, appointment, meta: { page, limit, total, count: appointment.length } });
  } catch (error) {
    console.error("getAppointments:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAppointmentsByPatient = async (req, res) => {
  try {
    const createdBy = userId(req) || req.query.createdBy;
    const { mobile } = req.query;
    if (!createdBy && !mobile) return res.status(401).json({ success: false, message: "Authentication required." });
    const filter = {};
    if (createdBy) filter.createdBy = createdBy;
    if (mobile) filter.mobile = mobile;
    const appointment = await Appointment.find(filter).sort({ date: 1, time: 1 }).lean();
    return res.json({ success: true, appointment });
  } catch (error) {
    console.error("getAppointmentsByPatient:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getBookedSlots = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query;
    if (!doctorId || !/^\d{4}-\d{2}-\d{2}$/.test(String(date || ""))) {
      return res.status(400).json({ success: false, message: "A valid doctor and date are required." });
    }
    const bookedSlots = await Appointment.distinct("time", {
      doctorId,
      date: String(date),
      status: { $in: ["Pending", "Confirmed", "Completed", "Rescheduled"] },
    });
    return res.json({ success: true, bookedSlots });
  } catch (error) {
    console.error("getBookedSlots:", error);
    return res.status(500).json({ success: false, message: "Could not load slot availability." });
  }
};

export const getGuestAppointments = async (req, res) => {
  try {
    const { guestId } = req.params;
    if (!/^[a-f0-9-]{32,64}$/i.test(String(guestId || ""))) {
      return res.status(400).json({ success: false, message: "Invalid guest booking ID." });
    }
    const appointment = await Appointment.find({ createdBy: `guest:${guestId}` })
      .populate("doctorId", "name specialization imageUrl")
      .sort({ date: 1, time: 1 })
      .lean();
    return res.json({ success: true, appointment });
  } catch (error) {
    console.error("getGuestAppointments:", error);
    return res.status(500).json({ success: false, message: "Could not load guest appointments." });
  }
};

export const createAppointment = async (req, res) => {
  try {
    const { doctorId, patientName, mobile, date, time, age, gender = "", fee, fees,
      notes = "", email, paymentMethod = "Online" } = req.body || {};
    const authenticatedUserId = userId(req);
    const guestId = req.body?.guestId;
    const validGuestId = /^[a-f0-9-]{32,64}$/i.test(String(guestId || ""));
    const createdBy = authenticatedUserId || (validGuestId ? `guest:${guestId}` : null);
    if (!createdBy) return res.status(401).json({ success: false, message: "Authentication is required." });
    if (!doctorId || !patientName?.trim() || !mobile?.trim() || !date || !time) {
      return res.status(400).json({ success: false, message: "doctorId, patientName, mobile, date and time are required." });
    }
    const patientEmail = String(email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail)) {
      return res.status(400).json({ success: false, message: "A valid patient email address is required." });
    }
    if (!isValidBookingSlot(String(date), String(time))) {
      return res.status(400).json({ success: false, message: "Choose a Monday–Saturday slot between 9 AM and 7 PM." });
    }
    const amount = numberValue(fee ?? fees ?? 0);
    if (amount === null || amount < 0) return res.status(400).json({ success: false, message: "Fee must be a non-negative number." });
    const doctor = await Doctor.findById(doctorId).lean();
    if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found." });
    const duplicate = await Appointment.exists({
      doctorId,
      date: String(date),
      time: String(time),
      status: { $in: ["Pending", "Confirmed", "Completed", "Rescheduled"] },
    });
    if (duplicate) return res.status(409).json({ success: false, message: "This appointment slot was just booked. Please select another time." });
    const base = {
      owner: process.env.MAJOR_ADMIN_ID || String(doctor._id), createdBy, doctorId,
      patientEmail,
      doctorName: doctor.name, speciality: doctor.specialization || "",
      doctorImage: { url: doctor.imageUrl || "", publicId: doctor.imagePublicId || "" },
      patientName: patientName.trim(), mobile: mobile.trim(), age: age === "" || age === undefined ? undefined : numberValue(age),
      gender, date: String(date), time: String(time), fees: amount, notes,
    };
    if (base.age === null) return res.status(400).json({ success: false, message: "Age must be a number." });
    if (amount === 0 || paymentMethod === "Cash") {
      const paymentStatus = amount === 0 ? "Paid" : "Pending";
      const appointment = await Appointment.create({ ...base, status: amount === 0 ? "Confirmed" : "Pending", payment: { method: amount === 0 ? "Online" : "Cash", status: paymentStatus, amount }, paidAt: amount === 0 ? new Date() : null });
      return res.status(201).json({ success: true, appointment, checkoutUrl: null });
    }
    if (!stripe) return res.status(500).json({ success: false, message: "Stripe is not configured." });
    const baseUrl = frontendUrl(req);
    if (!baseUrl) return res.status(500).json({ success: false, message: "FRONTEND_URL is not configured." });
    const session = await stripe.checkout.sessions.create({
      mode: "payment", payment_method_types: ["card"], customer_email: email || undefined,
      line_items: [{ price_data: { currency: "inr", product_data: { name: `Appointment - ${doctor.name}` }, unit_amount: Math.round(amount * 100) }, quantity: 1 }],
      success_url: `${baseUrl}/appointment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/appointment/cancel`, metadata: { doctorId: String(doctorId), createdBy },
    });
    const appointment = await Appointment.create({ ...base, status: "Pending", sessionId: session.id, payment: { method: "Online", status: "Pending", amount } });
    return res.status(201).json({ success: true, appointment, checkoutUrl: session.url });
  } catch (error) {
    console.error("createAppointment:", error);
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "This appointment slot was just booked. Please select another time." });
    }
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const confirmPayment = async (req, res) => {
  try {
    const { session_id: sessionId } = req.query;
    if (!sessionId) return res.status(400).json({ success: false, message: "session_id is required." });
    if (!stripe) return res.status(500).json({ success: false, message: "Stripe is not configured." });
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return res.status(400).json({ success: false, message: "Payment not completed." });
    const appointment = await Appointment.findOneAndUpdate({ sessionId }, { $set: { status: "Confirmed", "payment.status": "Paid", "payment.providerId": String(session.payment_intent || ""), paidAt: new Date() } }, { new: true });
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found for this payment session." });
    return res.json({ success: true, appointment });
  } catch (error) {
    console.error("confirmPayment:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found." });
    if (["Completed", "Canceled"].includes(appointment.status)) return res.status(400).json({ success: false, message: "This appointment cannot be changed." });
    const { status, notes, date, time } = req.body || {};
    if (status !== undefined) {
      const validStatuses = ["Pending", "Confirmed", "Rescheduled", "Completed", "Canceled"];
      if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: "Invalid status." });
      appointment.status = status;
    }
    if (notes !== undefined) appointment.notes = notes;
    if (date !== undefined || time !== undefined) {
      if (!date || !time) return res.status(400).json({ success: false, message: "Both date and time are required to reschedule." });
      appointment.rescheduledTo = { date, time }; appointment.date = date; appointment.time = time; appointment.status = "Rescheduled";
    }
    await appointment.save();
    return res.json({ success: true, appointment });
  } catch (error) {
    console.error("updateAppointment:", error);
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "That time slot is already booked. Please select another slot." });
    }
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found." });
    if (appointment.status === "Completed") return res.status(400).json({ success: false, message: "Completed appointments cannot be canceled." });
    appointment.status = "Canceled"; await appointment.save();
    return res.json({ success: true, appointment });
  } catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};

export const getStats = async (_req, res) => {
  try {
    const sevenDaysAgo = new Date(); sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const [total, recent, aggregate] = await Promise.all([Appointment.countDocuments(), Appointment.countDocuments({ createdAt: { $gte: sevenDaysAgo } }), Appointment.aggregate([{ $match: { "payment.status": "Paid" } }, { $group: { _id: null, total: { $sum: "$fees" } } }])]);
    return res.json({ success: true, stats: { total, revenue: aggregate[0]?.total || 0, recentLast7Days: recent } });
  } catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};

export const getAppointmentsByDoctor = (req, res) => {
  if (!req.doctor || String(req.doctor._id) !== String(req.params.doctorId)) {
    return res.status(403).json({ success: false, message: "You can only view your own appointments." });
  }
  req.query.doctorId = req.params.doctorId;
  return getAppointments(req, res);
};

export const updateDoctorAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findOne({ _id: id, doctorId: req.doctor?._id });
    if (!appointment) return res.status(404).json({ success: false, message: "Appointment not found." });
    if (["Completed", "Canceled"].includes(appointment.status)) {
      return res.status(400).json({ success: false, message: "This appointment can no longer be changed." });
    }

    const { status, notes, date, time } = req.body || {};
    if (status !== undefined) {
      const validStatuses = ["Pending", "Confirmed", "Rescheduled", "Completed", "Canceled"];
      if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: "Invalid status." });
      appointment.status = status;
    }
    if (notes !== undefined) appointment.notes = notes;
    if (date !== undefined || time !== undefined) {
      if (!date || !time) return res.status(400).json({ success: false, message: "Both date and time are required to postpone/reschedule." });
      appointment.rescheduledTo = { date, time };
      appointment.date = date;
      appointment.time = time;
      appointment.status = "Rescheduled";
    }

    await appointment.save();
    return res.json({ success: true, appointment });
  } catch (error) {
    console.error("updateDoctorAppointment:", error);
    if (error?.code === 11000) return res.status(409).json({ success: false, message: "That time slot is already booked. Please choose another." });
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getRegisterUserCount = async (_req, res) => {
  try { return res.json({ success: true, totalUsers: await clerkClient.users.getCount() }); }
  catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};
