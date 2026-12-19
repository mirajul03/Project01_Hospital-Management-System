import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import Doctor from "./models/Doctor.js"; // Adjust path/capitalization if your file differs.

const profiles = [
  ["Dr. Arjun Sharma","Cardiologist","Cardiology","Salt Lake, Kolkata",16,"MBBS, MD, DM (Cardiology)","AIIMS, New Delhi",1200,4820,"94%","Preventive cardiology, hypertension assessment and cardiac follow-up.","men",32],
  ["Dr. Priya Mukherjee","Neurologist","Neurology","Park Street, Kolkata",13,"MBBS, MD, DM (Neurology)","Christian Medical College, Vellore",1100,3650,"92%","Headache evaluation, epilepsy care and common neurological disorders.","women",44],
  ["Dr. Rohan Das","Dermatologist","Dermatology","Ballygunge, Kolkata",11,"MBBS, MD (Dermatology)","Kasturba Medical College, Manipal",800,2980,"91%","Acne, eczema, hair and scalp concerns and routine skin health.","men",45],
  ["Dr. Sneha Banerjee","Orthopedic Surgeon","Orthopedics","New Town, Kolkata",17,"MBBS, MS (Orthopedics)","King George's Medical University, Lucknow",1000,4210,"93%","Joint pain, sports injuries, fracture assessment and musculoskeletal rehabilitation.","women",68],
  ["Dr. Aditya Roy","Pediatrician","Pediatrics","Jadavpur, Kolkata",12,"MBBS, MD (Pediatrics)","IPGMER and SSKM Hospital, Kolkata",700,5100,"95%","Child wellness, growth monitoring, vaccination counselling and common childhood illnesses.","men",52],
  ["Dr. Ananya Sen","Gynecologist","Obstetrics and Gynecology","Alipore, Kolkata",15,"MBBS, MS (Obstetrics and Gynecology)","Maulana Azad Medical College, New Delhi",1000,3890,"93%","Women's health, menstrual concerns, antenatal care and routine gynecological consultation.","women",49],
  ["Dr. Vikram Chatterjee","Medical Oncologist","Oncology","Mukundapur, Kolkata",19,"MBBS, MD, DM (Medical Oncology)","Tata Memorial Centre, Mumbai",1500,2760,"89%","Oncology consultation, treatment coordination and supportive cancer care.","men",60],
  ["Dr. Ishita Ghosh","Ophthalmologist","Ophthalmology","Gariahat, Kolkata",10,"MBBS, MS (Ophthalmology)","Sankara Nethralaya, Chennai",700,3320,"92%","Vision assessment, cataract evaluation and common eye conditions.","women",56],
  ["Dr. Saurav Mitra","ENT Specialist","ENT","Dum Dum, Kolkata",14,"MBBS, MS (ENT)","AIIMS, Rishikesh",800,3100,"91%","Ear, nose and throat conditions, sinus concerns and hearing assessment.","men",71],
  ["Dr. Meera Nair","Psychiatrist","Psychiatry","Bhowanipore, Kolkata",12,"MBBS, MD (Psychiatry)","NIMHANS, Bengaluru",1200,2140,"90%","Mental-health assessment, stress-related concerns and psychiatric care.","women",65],
  ["Dr. Kunal Gupta","Dentist","Dentistry","Behala, Kolkata",9,"BDS, MDS","Manipal College of Dental Sciences, Manipal",500,2480,"90%","Preventive dentistry, oral hygiene, fillings and routine dental assessment.","men",76],
  ["Dr. Pooja Agarwal","Urologist","Urology","Rajarhat, Kolkata",14,"MBBS, MS, MCh (Urology)","Seth GS Medical College, Mumbai",1100,2870,"92%","Urinary-tract concerns, kidney-stone assessment and general urological care.","women",72],
  ["Dr. Abhishek Bose","Gastroenterologist","Gastroenterology","Lake Town, Kolkata",16,"MBBS, MD, DM (Gastroenterology)","IPGMER, Kolkata",1000,3560,"93%","Digestive health, acidity, liver-related evaluation and gastrointestinal disorders.","men",78],
  ["Dr. Rituparna Dey","Nephrologist","Nephrology","Tollygunge, Kolkata",13,"MBBS, MD, DM (Nephrology)","Christian Medical College, Ludhiana",1100,2310,"91%","Kidney health, blood-pressure-related kidney risks and kidney disease follow-up.","women",79],
  ["Dr. Manish Verma","Pulmonologist","Pulmonology","Howrah, Kolkata",12,"MBBS, MD (Pulmonary Medicine)","JIPMER, Puducherry",900,2940,"92%","Asthma, respiratory infections, COPD assessment and breathing-related concerns.","men",80],
  ["Dr. Kavita Iyer","Endocrinologist","Endocrinology","Bidhannagar, Kolkata",15,"MBBS, MD, DM (Endocrinology)","Madras Medical College, Chennai",1000,3190,"93%","Diabetes, thyroid disorders and other hormonal and metabolic conditions.","women",81],
  ["Dr. Rahul Saha","General Physician","General Medicine","Esplanade, Kolkata",10,"MBBS, MD (General Medicine)","R G Kar Medical College and Hospital, Kolkata",500,5600,"94%","Primary care, common infections, preventive screening and chronic-condition follow-up.","men",83],
  ["Dr. Nandita Kapoor","General Surgeon","General Surgery","EM Bypass, Kolkata",18,"MBBS, MS (General Surgery)","Grant Government Medical College, Mumbai",1000,4020,"94%","General surgical assessment, pre-operative consultation and post-operative follow-up.","women",84],
  ["Dr. Sameer Khan","Radiologist","Radiology","Sealdah, Kolkata",11,"MBBS, MD (Radiodiagnosis)","SMS Medical College, Jaipur",800,1900,"90%","Diagnostic imaging review and coordination of radiology investigations.","men",85],
  ["Dr. Tanushree Paul","Ophthalmic Surgeon","Ophthalmology","Shyambazar, Kolkata",14,"MBBS, MS (Ophthalmology)","Regional Institute of Ophthalmology, Kolkata",1200,2630,"93%","Surgical eye-care consultation and cataract and other eye-procedure assessment.","women",86],
  ["Dr. Deepak Malhotra","Rheumatologist","Rheumatology","Kasba, Kolkata",13,"MBBS, MD, DM (Rheumatology)","AIIMS, Jodhpur",1100,1780,"89%","Arthritis, joint inflammation and autoimmune rheumatic conditions.","men",87],
  ["Dr. Shreya Dutta","Hematologist","Hematology","Kankurgachi, Kolkata",12,"MBBS, MD, DM (Clinical Hematology)","PGIMER, Chandigarh",1200,1650,"90%","Anemia assessment, blood disorders and hematology follow-up.","women",88],
  ["Dr. Pranav Joshi","Anesthesiologist","Anesthesiology","Barasat, Kolkata",16,"MBBS, MD (Anesthesiology)","B J Medical College, Ahmedabad",900,3420,"95%","Pre-anesthesia assessment, perioperative planning and pain-management consultation.","men",89],
  ["Dr. Ayesha Rahman","Pathologist","Pathology","New Alipore, Kolkata",10,"MBBS, MD (Pathology)","Aligarh Muslim University, Aligarh",600,0,"","Laboratory medicine, diagnostic test interpretation and pathology services.","women",90],
  ["Dr. Siddharth Roy","Emergency Medicine Specialist","Emergency Medicine","Taratala, Kolkata",9,"MBBS, MD (Emergency Medicine)","Kasturba Medical College, Mangaluru",700,2150,"91%","Urgent assessment, initial stabilization and coordination of emergency care.","men",91]
];

const makeTemporaryPassword = () =>
  `Omni@${crypto.randomBytes(12).toString("base64url")}!7`;

async function seedDoctors() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing from BACKEND/.env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to database:", mongoose.connection.name);

  const createdCredentials = [];
  let inserted = 0;
  let skipped = 0;

  for (let i = 0; i < profiles.length; i++) {
    const [
      name, specialization, department, location, experience,
      qualifications, collage, fee, patientCount, success,
      about, gender, photoNumber
    ] = profiles[i];

    const email = `doctor${i + 1}@omnicare${i + 1}.in`;
    const alreadyExists = await Doctor.findOne({ email }).select("_id");

    if (alreadyExists) {
      skipped++;
      continue;
    }

    const temporaryPassword = makeTemporaryPassword();
    const hashedPassword = await bcrypt.hash(temporaryPassword, 12);

    await Doctor.create({
      name,
      email,
      password: hashedPassword,
      specialization,
      imageUrl: `https://randomuser.me/api/portraits/${gender}/${photoNumber}.jpg`,
      imagePublicId: null,
      experience: `${experience} years`,
      qualifications,
      collage, // Matches the exact spelling in your existing schema.
      location,
      about: `${about} This is a fictional demonstration profile, not a real clinician.`,
      fee,
      availability: "Available",
      schedule: {},
      success, // Illustrative demo figure only; not a verified clinical outcome.
      patients: patientCount.toLocaleString("en-IN"),
      rating: 4.5 + ((i % 5) * 0.1)
    });

    createdCredentials.push({ name, email, temporaryPassword });
    inserted++;
  }

  console.log(`\nSeed finished. Inserted: ${inserted}; skipped existing emails: ${skipped}.`);

  if (createdCredentials.length) {
    console.log("\nSAVE THESE TEMPORARY DEMO LOGIN CREDENTIALS NOW:");
    console.table(createdCredentials);
    console.log("Passwords are hashed in MongoDB. They will not be printed again on a rerun.");
  }

  console.log("\nAll profiles, colleges, metrics and credentials are fictional demo data.");
  await mongoose.disconnect();
}

seedDoctors().catch(async (error) => {
  console.error("Seeding failed:", error);
  try { await mongoose.disconnect(); } catch {}
  process.exit(1);
});
