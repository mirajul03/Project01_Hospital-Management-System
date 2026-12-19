
import dotenv from "dotenv";
import mongoose from "mongoose";
import Service from "../models/Service.js";

dotenv.config();

const MONGO_URI =
  process.env.MONGODB_URI || process.env.MONGO_URI;

const services = [
  {
    name: "General Physician Consultation",
    about: "Consultation with an experienced general physician.",
    shortDescription: "General health check and consultation.",
    price: 400,
    imageUrl: "/images/services/general-consultation.jpg",
    instructions: ["Bring previous medical reports.", "Carry your existing prescriptions."]
  },
  {
    name: "Cardiology Consultation",
    about: "Specialist consultation for heart-related conditions.",
    shortDescription: "Heart health specialist consultation.",
    price: 800,
    imageUrl: "/images/services/cardiology.jpg",
    instructions: ["Bring previous ECG or heart reports."]
  },
  {
    name: "Neurology Consultation",
    about: "Consultation for brain, spine and nervous system conditions.",
    shortDescription: "Brain and nerve specialist consultation.",
    price: 800,
    imageUrl: "/images/services/neurology.jpg",
    instructions: ["Bring previous neurological reports."]
  },
  {
    name: "Orthopaedics Consultation",
    about: "Treatment consultation for bone and joint conditions.",
    shortDescription: "Bone and joint specialist consultation.",
    price: 700,
    imageUrl: "/images/services/orthopaedics.jpg",
    instructions: ["Bring previous X-ray reports if available."]
  },
  {
    name: "Paediatric Consultation",
    about: "Healthcare consultation for infants and children.",
    shortDescription: "Child healthcare consultation.",
    price: 600,
    imageUrl: "/images/services/paediatrics.jpg",
    instructions: ["Bring the child's vaccination record."]
  },
  {
    name: "Gynaecology Consultation",
    about: "Women's healthcare and reproductive health consultation.",
    shortDescription: "Women's health specialist consultation.",
    price: 700,
    imageUrl: "/images/services/maternity-care.jpg",
    instructions: ["Bring previous medical reports."]
  },
  {
    name: "Dermatology Consultation",
    about: "Consultation for skin, hair and nail conditions.",
    shortDescription: "Skin specialist consultation.",
    price: 700,
    imageUrl: "/images/services/dermatology.jpg",
    instructions: ["Bring details of current medications."]
  },
  {
    name: "Dental Consultation",
    about: "Dental examination and oral healthcare consultation.",
    shortDescription: "Dental health examination.",
    price: 400,
    imageUrl: "/images/services/dental-care.jpg",
    instructions: ["Maintain normal oral hygiene before visiting."]
  },
  {
    name: "Complete Blood Count (CBC)",
    about: "Laboratory examination of blood cells.",
    shortDescription: "Complete blood count test.",
    price: 300,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Follow fasting instructions if advised by your doctor."]
  },
  {
    name: "Blood Glucose Test",
    about: "Blood sugar measurement.",
    shortDescription: "Blood glucose test.",
    price: 100,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Fasting may be required for certain glucose tests."]
  },
  {
    name: "Lipid Profile",
    about: "Test measuring cholesterol and triglyceride levels.",
    shortDescription: "Cholesterol and lipid testing.",
    price: 600,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Follow the laboratory's fasting instructions."]
  },
  {
    name: "Liver Function Test",
    about: "Laboratory assessment of liver function.",
    shortDescription: "Liver health blood test.",
    price: 600,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Bring previous reports if available."]
  },
  {
    name: "Kidney Function Test",
    about: "Laboratory assessment of kidney function.",
    shortDescription: "Kidney health blood test.",
    price: 500,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Bring previous reports if available."]
  },
  {
    name: "Thyroid Profile",
    about: "Blood test measuring thyroid hormone levels.",
    shortDescription: "Thyroid function testing.",
    price: 500,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Inform the laboratory about thyroid medication."]
  },
  {
    name: "Urine Routine Examination",
    about: "Routine laboratory examination of a urine sample.",
    shortDescription: "Urine analysis.",
    price: 150,
    imageUrl: "/images/services/blood-tests.jpg",
    instructions: ["Provide a clean urine sample as instructed."]
  },
  {
    name: "Digital X-Ray",
    about: "Digital radiographic imaging for diagnostic purposes.",
    shortDescription: "Digital X-ray examination.",
    price: 500,
    imageUrl: "/images/services/x-ray.jpg",
    instructions: ["Inform staff if pregnancy is possible."]
  },
  {
    name: "Ultrasound Scan",
    about: "Diagnostic ultrasound imaging.",
    shortDescription: "Ultrasonography examination.",
    price: 1200,
    imageUrl: "/images/services/ultrasound.jpg",
    instructions: ["Follow the preparation instructions for your scan."]
  },
  {
    name: "CT Scan",
    about: "Computed tomography diagnostic imaging.",
    shortDescription: "CT scan examination.",
    price: 3500,
    imageUrl: "/images/services/ct-scan.jpg",
    instructions: ["Inform staff about allergies and existing conditions."]
  },
  {
    name: "MRI Scan",
    about: "Magnetic resonance imaging examination.",
    shortDescription: "MRI diagnostic scan.",
    price: 6000,
    imageUrl: "/images/services/mri.jpg",
    instructions: ["Inform staff about implants or metal devices."]
  },
  {
    name: "ECG",
    about: "Electrocardiogram examination of heart electrical activity.",
    shortDescription: "Heart electrical activity test.",
    price: 300,
    imageUrl: "/images/services/ecg.jpg",
    instructions: ["Wear comfortable clothing."]
  },
  {
    name: "2D Echocardiography",
    about: "Ultrasound examination of the heart.",
    shortDescription: "Heart ultrasound examination.",
    price: 1500,
    imageUrl: "/images/services/ultrasound.jpg",
    instructions: ["Bring previous heart reports if available."]
  },
  {
    name: "Wound Dressing",
    about: "Cleaning and dressing of wounds.",
    shortDescription: "Wound care procedure.",
    price: 300,
    imageUrl: "/images/services/surgery.jpg",
    instructions: ["Follow the clinician's wound-care advice."]
  },
  {
    name: "Nebulisation",
    about: "Nebulisation with medication prescribed by a clinician.",
    shortDescription: "Respiratory nebulisation treatment.",
    price: 200,
    imageUrl: "/images/services/icu-care.jpg",
    instructions: ["Use only medication prescribed by a clinician."]
  },
  {
    name: "Dialysis Session",
    about: "Haemodialysis treatment session.",
    shortDescription: "Dialysis treatment.",
    price: 2500,
    imageUrl: "/images/services/icu-care.jpg",
    instructions: ["Follow your nephrologist's instructions."]
  },
  {
    name: "Normal Delivery Package",
    about: "Indicative maternity package for normal delivery.",
    shortDescription: "Normal delivery service.",
    price: 25000,
    imageUrl: "/images/services/maternity-care.jpg",
    instructions: ["Final charges depend on clinical requirements."]
  },
  {
    name: "Caesarean Delivery Package",
    about: "Indicative maternity package for caesarean delivery.",
    shortDescription: "C-section delivery service.",
    price: 45000,
    imageUrl: "/images/services/maternity-care.jpg",
    instructions: ["Final charges depend on clinical requirements."]
  },
  {
    name: "Emergency Consultation",
    about: "Initial medical assessment in the emergency department.",
    shortDescription: "Emergency medical consultation.",
    price: 800,
    imageUrl: "/images/services/emergency-care.jpg",
    instructions: ["For a medical emergency, visit emergency immediately."]
  },
  {
    name: "Ambulance Service",
    about: "Patient transportation by ambulance.",
    shortDescription: "Emergency ambulance service.",
    price: 1500,
    imageUrl: "/images/services/emergency-care.jpg",
    instructions: ["Actual charges may depend on distance and equipment."]
  },
  {
    name: "ICU Bed Charge (Per Day)",
    about: "Indicative daily intensive care bed charge.",
    shortDescription: "Intensive care accommodation.",
    price: 8000,
    imageUrl: "/images/services/icu-care.jpg",
    instructions: ["Medicines and procedures may be billed separately."]
  },
  {
    name: "General Ward (Per Day)",
    about: "Daily accommodation charge for a general ward bed.",
    shortDescription: "General ward admission.",
    price: 1500,
    imageUrl: "/images/services/room-charges.jpg",
    instructions: ["Availability is subject to bed allocation."]
  },
  {
    name: "Semi-Private Room (Per Day)",
    about: "Daily accommodation charge for a semi-private room.",
    shortDescription: "Semi-private hospital room.",
    price: 2500,
    imageUrl: "/images/services/room-charges.jpg",
    instructions: ["Availability is subject to room allocation."]
  },
  {
    name: "Private Room (Per Day)",
    about: "Daily accommodation charge for a private room.",
    shortDescription: "Private hospital room.",
    price: 4000,
    imageUrl: "/images/services/room-charges.jpg",
    instructions: ["Availability is subject to room allocation."]
  },
  {
    name: "Physiotherapy Session",
    about: "Physiotherapy and rehabilitation session.",
    shortDescription: "Physical rehabilitation treatment.",
    price: 500,
    imageUrl: "/images/services/physiotherapy.jpg",
    instructions: ["Wear comfortable clothing."]
  },
  {
    name: "Dental Scaling",
    about: "Professional dental cleaning and scaling.",
    shortDescription: "Dental cleaning procedure.",
    price: 1200,
    imageUrl: "/images/services/dental-care.jpg",
    instructions: ["Follow the dentist's aftercare instructions."]
  },
  {
    name: "Eye Examination",
    about: "Basic ophthalmology examination.",
    shortDescription: "Eye health examination.",
    price: 600,
    imageUrl: "/images/services/eye-care.jpg",
    instructions: ["Bring existing glasses or prescriptions."]
  },
  {
    name: "Vaccination Administration",
    about: "Administration of a prescribed vaccine.",
    shortDescription: "Vaccination service.",
    price: 200,
    imageUrl: "/images/services/vaccination.jpg",
    instructions: ["Bring your vaccination record."]
  }
];

if (!MONGO_URI) {
  console.error("MongoDB URI is missing. Check BACKEND/.env");
  process.exit(1);
}

try {
  await mongoose.connect(MONGO_URI);

  console.log("Connected to database:", mongoose.connection.name);

  // Remove only the previous demo records from this seed list.
  // Existing unrelated services are preserved.
  const names = services.map(service => service.name);

  await Service.deleteMany({ name: { $in: names } });

  await Service.insertMany(services);

  console.log(`Successfully inserted ${services.length} services.`);
} catch (error) {
  console.error("Seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
