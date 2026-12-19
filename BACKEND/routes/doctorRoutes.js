
import express from "express";
import Doctor from "../models/Doctor.js";

const router = express.Router();

// Get all available doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find({
      availability: "Available"
    })
      .select("-password -imagePublicId")
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });

  } catch (error) {
    console.error("Fetch doctors error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch doctors"
    });
  }
});

export default router;
