import "dotenv/config";
import mongoose from "mongoose";
import { randomBytes } from "node:crypto";
import Doctor from "../models/Doctor.js";
import Service from "../models/Service.js";

const PRICE_NOTE =
  "CGHS 2025 Tier-I NABH reference rate. Actual charges can vary by provider, accreditation, and the service delivered; confirm the final charge with the hospital.";

const services = [
  ["General OPD Consultation", 350, "Outpatient consultation", "General physician consultation."],
  ["Super-specialist OPD Consultation", 700, "Outpatient consultation", "Super-specialist or psychiatry consultation."],
  ["Complete Blood Count (CBC)", 300, "Laboratory", "Complete haemogram with blood cell counts and indices."],
  ["Urine Routine Examination", 100, "Laboratory", "Urine pH, specific gravity, sugar, protein, and microscopy."],
  ["Stool Routine Examination", 80, "Laboratory", "Routine stool examination and microscopy."],
  ["Blood Glucose (Fasting or Random)", 40, "Laboratory", "Single blood glucose measurement."],
  ["Fasting and Post-meal Blood Glucose", 80, "Laboratory", "Fasting and post-prandial glucose measurements."],
  ["HbA1c", 300, "Laboratory", "Glycosylated haemoglobin laboratory investigation."],
  ["Liver Function Test (LFT)", 500, "Laboratory", "Liver function laboratory panel."],
  ["Kidney Function Test (KFT)", 500, "Laboratory", "Kidney function laboratory panel."],
  ["Lipid Profile", 490, "Laboratory", "Total cholesterol, triglycerides, LDL, HDL, and VLDL."],
  ["Thyroid Stimulating Hormone (TSH)", 200, "Laboratory", "Single TSH laboratory investigation."],
  ["Thyroid Function Test (T3, T4, TSH)", 450, "Laboratory", "T3, T4, and TSH laboratory panel."],
  ["Vitamin D (25-OH) Assay", 1000, "Laboratory", "25-hydroxy Vitamin D laboratory assay."],
  ["Vitamin B12 Assay", 600, "Laboratory", "Vitamin B12 laboratory assay."],
  ["Dengue NS1 Antigen", 400, "Laboratory", "Dengue NS1 antigen laboratory investigation."],
  ["Dengue IgM and IgG", 800, "Laboratory", "Dengue IgM and IgG laboratory investigation."],
  ["C-Reactive Protein (Quantitative)", 300, "Laboratory", "Quantitative CRP laboratory investigation."],
  ["Serum Uric Acid", 150, "Laboratory", "Serum uric acid laboratory investigation."],
  ["Electrocardiogram (ECG)", 175, "Cardiology", "12-lead electrocardiogram investigation."],
  ["Treadmill Test (TMT)", 1120, "Cardiology", "Treadmill cardiac stress investigation."],
  ["2D Echocardiography", 1475, "Cardiology", "Two-dimensional echocardiography investigation."],
  ["Chest X-Ray (PA/AP/Oblique, one film)", 230, "Radiology", "Single-film chest radiography."],
  ["Extremity X-Ray (two views)", 380, "Radiology", "Two-view extremity bone or joint radiography."],
  ["USG Whole Abdomen with Pelvis", 800, "Radiology", "Ultrasound of whole abdomen including pelvis."],
  ["Pelvic Ultrasound", 500, "Radiology", "Pelvic ultrasound investigation."],
  ["Thyroid Ultrasound", 770, "Radiology", "Small-parts ultrasound, including thyroid."],
  ["First-trimester Pregnancy Ultrasound", 700, "Radiology", "Dating, nuchal translucency, or early-pregnancy ultrasound."],
  ["Pregnancy Growth Scan", 2000, "Radiology", "Growth scan including BPP, AFI, and Doppler."],
  ["Carotid Doppler (Bilateral)", 1000, "Radiology", "Bilateral carotid Doppler ultrasound."],
  ["Mammography (Unilateral or Bilateral)", 1375, "Radiology", "Unilateral or bilateral X-ray mammography."],
  ["CT Brain (Without Contrast)", 1035, "Radiology", "Non-contrast CT scan of head or brain."],
  ["CT Chest (Without Contrast)", 2000, "Radiology", "Non-contrast CT scan of chest."],
  ["High-resolution CT Chest (HRCT)", 2000, "Radiology", "High-resolution computed tomography of chest."],
  ["MRI Brain (Without Contrast)", 2750, "Radiology", "Non-contrast MRI of head or brain."],
  ["CT Abdomen and Pelvis (Without Contrast)", 3500, "Radiology", "Non-contrast CT of lower abdomen including pelvis."],
];

const specialties = [
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Orthopaedics",
  "Pediatrics",
  "Obstetrics and Gynecology",
  "ENT",
  "Ophthalmology",
  "Neurology",
  "Neurosurgery",
  "Urology",
  "Nephrology",
  "Gastroenterology",
  "Pulmonology",
  "Endocrinology",
  "Psychiatry",
  "Medical Oncology",
  "General Surgery",
  "Cardiothoracic Surgery",
  "Rheumatology",
  "Infectious Diseases",
  "Radiology",
  "Anesthesiology",
  "Dentistry",
  "Physical Medicine and Rehabilitation",
];

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is not configured.");
}

await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });

try {
  let insertedServices = 0;
  let existingServices = 0;
  for (const [name, price, category, description] of services) {
    const exists = await Service.exists({ name });
    if (exists) {
      existingServices += 1;
      continue;
    }
    await Service.create({
      name,
      price,
      available: true,
      shortDescription: `${category} · ${description}`,
      about: `${description} ${PRICE_NOTE}`,
      instructions: [PRICE_NOTE],
    });
    insertedServices += 1;
  }

  let insertedDoctors = 0;
  let existingDoctors = 0;
  for (const [index, specialization] of specialties.entries()) {
    const number = String(index + 1).padStart(2, "0");
    const email = `demo.doctor.${number}@example.invalid`;
    if (await Doctor.exists({ email })) {
      existingDoctors += 1;
      continue;
    }
    await Doctor.create({
      email,
      password: randomBytes(32).toString("hex"),
      name: `Demo Doctor ${number}`,
      specialization,
      availability: "Unavailable",
      experience: "Demo",
      qualifications: "Demo profile only; credentials are not verified.",
      location: "Kolkata, India",
      about: "Demonstration record only. This is not a real or verified clinician. Replace with verified provider information before public use.",
      fee: 350,
      schedule: {},
    });
    insertedDoctors += 1;
  }

  console.log(JSON.stringify({
    database: mongoose.connection.name,
    services: { inserted: insertedServices, alreadyPresent: existingServices },
    doctors: { inserted: insertedDoctors, alreadyPresent: existingDoctors },
    priceBasis: "CGHS 2025 Tier-I NABH reference rates",
    demoDoctorsUnavailableForBooking: true,
  }, null, 2));
} finally {
  await mongoose.disconnect();
}
