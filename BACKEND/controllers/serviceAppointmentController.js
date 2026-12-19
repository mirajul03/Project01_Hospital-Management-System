import ServiceAppointment from "../models/serviceAppointment.js";
import Service from "../models/Service.js";
import Stripe from "stripe";
import { getAuth } from "@clerk/express";

const stripeKey = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRE_KEY;
const stripe = stripeKey ? new Stripe(stripeKey) : null;
const validStatuses = ["Pending", "Confirmed", "Rescheduled", "Completed", "Canceled"];
const numberValue = (value) => { const n = Number(value); return Number.isFinite(n) ? n : null; };
const userId = (req) => { try { return req.auth?.userId || getAuth(req)?.userId || null; } catch { return null; } };
const frontendUrl = (req) => (process.env.FRONTEND_URL || req.get("origin") || "").replace(/\/$/, "");

function parseTime(time, hour, minute, ampm) {
  if (hour !== undefined || minute !== undefined || ampm !== undefined) {
    const h = numberValue(hour); const m = numberValue(minute); const suffix = String(ampm || "").toUpperCase();
    if (h === null || m === null || h < 1 || h > 12 || m < 0 || m > 59 || !["AM", "PM"].includes(suffix)) return null;
    return { hour: h, minute: m, ampm: suffix };
  }
  const match = String(time || "").trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  return parseTime(null, match[1], match[2], match[3]);
}

export const createServiceAppointment = async (req, res) => {
  try {
    const createdBy = userId(req);
    if (!createdBy) return res.status(401).json({ success: false, message: "Authentication is required." });
    const body = req.body || {};
    const { serviceId, patientName, mobile, date, time, hour, minute, ampm, age, gender = "", amount, fees, paymentMethod = "Online", email, notes = "" } = body;
    if (!serviceId || !patientName?.trim() || !mobile?.trim() || !date) return res.status(400).json({ success: false, message: "serviceId, patientName, mobile and date are required." });
    const slot = parseTime(time, hour, minute, ampm);
    if (!slot) return res.status(400).json({ success: false, message: "Provide a valid time (for example 09:30 AM)." });
    const total = numberValue(amount ?? fees ?? 0);
    if (total === null || total < 0) return res.status(400).json({ success: false, message: "Amount must be a non-negative number." });
    const service = await Service.findById(serviceId).lean();
    if (!service) return res.status(404).json({ success: false, message: "Service not found." });
    if (!service.available) return res.status(400).json({ success: false, message: "Service is not currently available." });
    const duplicate = await ServiceAppointment.exists({ serviceId, createdBy, date: String(date), ...slot, status: { $ne: "Canceled" } });
    if (duplicate) return res.status(409).json({ success: false, message: "You already have a booking in this slot." });
    const booking = { serviceId, serviceName: service.name, serviceImage: { url: service.imageUrl || "", publicId: service.imagePublicId || "" }, patientName: patientName.trim(), mobile: mobile.trim(), age: age === undefined || age === "" ? undefined : numberValue(age), gender, date: String(date), ...slot, fees: total, createdBy, notes };
    if (booking.age === null) return res.status(400).json({ success: false, message: "Age must be a number." });
    if (total === 0 || paymentMethod === "Cash") {
      const appointment = await ServiceAppointment.create({ ...booking, status: total === 0 ? "Confirmed" : "Pending", payment: { method: total === 0 ? "Online" : "Cash", status: total === 0 ? "Paid" : "Pending", amount: total, paidAt: total === 0 ? new Date() : null } });
      return res.status(201).json({ success: true, appointment, checkoutUrl: null });
    }
    if (!stripe) return res.status(500).json({ success: false, message: "Stripe is not configured." });
    const baseUrl = frontendUrl(req);
    if (!baseUrl) return res.status(500).json({ success: false, message: "FRONTEND_URL is not configured." });
    const session = await stripe.checkout.sessions.create({ mode: "payment", payment_method_types: ["card"], customer_email: email || undefined, line_items: [{ price_data: { currency: "inr", product_data: { name: `Service: ${service.name}` }, unit_amount: Math.round(total * 100) }, quantity: 1 }], success_url: `${baseUrl}/service-appointment/success?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${baseUrl}/service-appointment/cancel`, metadata: { serviceId: String(serviceId), createdBy } });
    const appointment = await ServiceAppointment.create({ ...booking, payment: { method: "Online", status: "Pending", amount: total, sessionId: session.id } });
    return res.status(201).json({ success: true, appointment, checkoutUrl: session.url });
  } catch (error) { console.error("createServiceAppointment:", error); return res.status(500).json({ success: false, message: "Server error" }); }
};

export const confirmServicePayment = async (req, res) => {
  try {
    const sessionId = req.query.session_id;
    if (!sessionId) return res.status(400).json({ success: false, message: "session_id is required." });
    if (!stripe) return res.status(500).json({ success: false, message: "Stripe is not configured." });
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return res.status(400).json({ success: false, message: "Payment not completed." });
    const appointment = await ServiceAppointment.findOneAndUpdate({ "payment.sessionId": sessionId }, { $set: { status: "Confirmed", "payment.status": "Paid", "payment.providerId": String(session.payment_intent || ""), "payment.paidAt": new Date() } }, { new: true });
    if (!appointment) return res.status(404).json({ success: false, message: "Service appointment not found." });
    return res.json({ success: true, appointment });
  } catch (error) { console.error("confirmServicePayment:", error); return res.status(500).json({ success: false, message: "Server error" }); }
};

export const getServiceAppointment = async (req, res) => {
  try {
    const { serviceId, mobile, status, search } = req.query;
    const limit = Math.min(200, Math.max(1, Number.parseInt(req.query.limit, 10) || 50)); const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const filter = {}; if (serviceId) filter.serviceId = serviceId; if (mobile) filter.mobile = mobile; if (status) filter.status = status;
    if (search?.trim()) { const expression = new RegExp(search.trim(), "i"); filter.$or = [{ patientName: expression }, { mobile: expression }, { notes: expression }]; }
    const [appointment, total] = await Promise.all([ServiceAppointment.find(filter).populate("serviceId", "name imageUrl").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(), ServiceAppointment.countDocuments(filter)]);
    return res.json({ success: true, appointment, meta: { page, limit, total, count: appointment.length } });
  } catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};

export const getServiceAppointmentById = async (req, res) => {
  try { const appointment = await ServiceAppointment.findById(req.params.id).lean(); return appointment ? res.json({ success: true, data: appointment }) : res.status(404).json({ success: false, message: "Service appointment not found." }); }
  catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};

export const updateServiceAppoitment = async (req, res) => {
  try {
    const appointment = await ServiceAppointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: "Service appointment not found." });
    if (["Completed", "Canceled"].includes(appointment.status)) return res.status(400).json({ success: false, message: "This appointment cannot be changed." });
    const { status, notes, rescheduledTo, payment } = req.body || {};
    if (status !== undefined) { if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: "Invalid status." }); appointment.status = status; }
    if (notes !== undefined) appointment.notes = notes;
    if (payment !== undefined) appointment.payment = { ...appointment.payment.toObject(), ...payment };
    if (rescheduledTo) {
      const slot = parseTime(rescheduledTo.time, rescheduledTo.hour, rescheduledTo.minute, rescheduledTo.ampm);
      if (!rescheduledTo.date || !slot) return res.status(400).json({ success: false, message: "A date and valid time are required to reschedule." });
      appointment.rescheduledTo = { date: rescheduledTo.date, ...slot }; appointment.date = rescheduledTo.date; Object.assign(appointment, slot); appointment.status = "Rescheduled";
    }
    await appointment.save(); return res.json({ success: true, data: appointment });
  } catch (error) { console.error("updateServiceAppointment:", error); return res.status(500).json({ success: false, message: "Server error" }); }
};

export const cancelServiceAppointment = async (req, res) => {
  try { const appointment = await ServiceAppointment.findById(req.params.id); if (!appointment) return res.status(404).json({ success: false, message: "Service appointment not found." }); if (appointment.status === "Completed") return res.status(400).json({ success: false, message: "Completed appointments cannot be canceled." }); appointment.status = "Canceled"; await appointment.save(); return res.json({ success: true, appointment }); }
  catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};

export const getServiceAppointmentStats = async (_req, res) => {
  try { const services = await Service.aggregate([{ $lookup: { from: "serviceappointments", localField: "_id", foreignField: "serviceId", as: "appointments" } }, { $project: { name: 1, price: 1, image: "$imageUrl", totalAppointments: { $size: "$appointments" }, completed: { $size: { $filter: { input: "$appointments", as: "a", cond: { $eq: ["$$a.status", "Completed"] } } } }, canceled: { $size: { $filter: { input: "$appointments", as: "a", cond: { $eq: ["$$a.status", "Canceled"] } } } } } }]); return res.json({ success: true, services, totalServices: services.length }); }
  catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};

export const getServiceAppointmentByPatient = async (req, res) => {
  try { const createdBy = userId(req) || req.query.createdBy; const { mobile } = req.query; if (!createdBy && !mobile) return res.status(401).json({ success: false, message: "Authentication required." }); const filter = {}; if (createdBy) filter.createdBy = createdBy; if (mobile) filter.mobile = mobile; const appointment = await ServiceAppointment.find(filter).sort({ createdAt: -1 }).lean(); return res.json({ success: true, appointment }); }
  catch (error) { return res.status(500).json({ success: false, message: "Server error" }); }
};
