
const services = [
  // GENERAL MEDICINE
  {
    code: "CONS001",
    name: "General Physician Consultation",
    department: "General Medicine",
    category: "Consultation",
    description: "Consultation with a general physician.",
    fee: 400,
    durationMinutes: 20,
    imageUrl: "/images/services/general-consultation.jpg"
  },
  {
    code: "CONS002",
    name: "Follow-up Consultation",
    department: "General Medicine",
    category: "Consultation",
    description: "Follow-up visit for existing patients.",
    fee: 250,
    durationMinutes: 15,
    imageUrl: "/images/services/general-consultation.jpg"
  },
  {
    code: "CONS003",
    name: "Cardiology Consultation",
    department: "Cardiology",
    category: "Consultation",
    description: "Specialist consultation for heart conditions.",
    fee: 800,
    durationMinutes: 20,
    imageUrl: "/images/services/cardiology.jpg"
  },
  {
    code: "CONS004",
    name: "Neurology Consultation",
    department: "Neurology",
    category: "Consultation",
    description: "Brain, spine and nerve specialist consultation.",
    fee: 800,
    durationMinutes: 20,
    imageUrl: "/images/services/neurology.jpg"
  },
  {
    code: "CONS005",
    name: "Orthopaedics Consultation",
    department: "Orthopaedics",
    category: "Consultation",
    description: "Bone and joint specialist consultation.",
    fee: 700,
    durationMinutes: 20,
    imageUrl: "/images/services/orthopaedics.jpg"
  },
  {
    code: "CONS006",
    name: "Paediatric Consultation",
    department: "Paediatrics",
    category: "Consultation",
    description: "Medical consultation for children.",
    fee: 600,
    durationMinutes: 20,
    imageUrl: "/images/services/paediatrics.jpg"
  },
  {
    code: "CONS007",
    name: "Gynaecology Consultation",
    department: "Gynaecology",
    category: "Consultation",
    description: "Women's healthcare consultation.",
    fee: 700,
    durationMinutes: 20,
    imageUrl: "/images/services/maternity-care.jpg"
  },
  {
    code: "CONS008",
    name: "Dermatology Consultation",
    department: "Dermatology",
    category: "Consultation",
    description: "Skin, hair and nail specialist consultation.",
    fee: 700,
    durationMinutes: 20,
    imageUrl: "/images/services/dermatology.jpg"
  },
  {
    code: "CONS009",
    name: "ENT Consultation",
    department: "ENT",
    category: "Consultation",
    description: "Ear, nose and throat specialist consultation.",
    fee: 600,
    durationMinutes: 20,
    imageUrl: "/images/services/ent.jpg"
  },
  {
    code: "CONS010",
    name: "Dental Consultation",
    department: "Dental",
    category: "Consultation",
    description: "Dental examination and consultation.",
    fee: 400,
    durationMinutes: 20,
    imageUrl: "/images/services/dental-care.jpg"
  },

  // PATHOLOGY AND LABORATORY
  {
    code: "LAB001",
    name: "Complete Blood Count (CBC)",
    department: "Pathology",
    category: "Laboratory",
    description: "Complete blood count examination.",
    fee: 300,
    durationMinutes: 15,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB002",
    name: "Blood Glucose Test",
    department: "Pathology",
    category: "Laboratory",
    description: "Blood sugar measurement.",
    fee: 100,
    durationMinutes: 10,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB003",
    name: "HbA1c Test",
    department: "Pathology",
    category: "Laboratory",
    description: "Average blood glucose assessment.",
    fee: 450,
    durationMinutes: 15,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB004",
    name: "Lipid Profile",
    department: "Pathology",
    category: "Laboratory",
    description: "Cholesterol and triglyceride testing.",
    fee: 600,
    durationMinutes: 20,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB005",
    name: "Liver Function Test",
    department: "Pathology",
    category: "Laboratory",
    description: "Blood tests assessing liver function.",
    fee: 600,
    durationMinutes: 20,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB006",
    name: "Kidney Function Test",
    department: "Pathology",
    category: "Laboratory",
    description: "Blood tests assessing kidney function.",
    fee: 500,
    durationMinutes: 20,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB007",
    name: "Thyroid Profile",
    department: "Pathology",
    category: "Laboratory",
    description: "Thyroid hormone testing.",
    fee: 500,
    durationMinutes: 20,
    imageUrl: "/images/services/blood-tests.jpg"
  },
  {
    code: "LAB008",
    name: "Urine Routine Examination",
    department: "Pathology",
    category: "Laboratory",
    description: "Routine urine analysis.",
    fee: 150,
    durationMinutes: 15,
    imageUrl: "/images/services/blood-tests.jpg"
  },

  // RADIOLOGY AND DIAGNOSTICS
  {
    code: "IMG001",
    name: "Digital X-Ray",
    department: "Radiology",
    category: "Imaging",
    description: "Digital X-ray imaging service.",
    fee: 500,
    durationMinutes: 20,
    imageUrl: "/images/services/x-ray.jpg"
  },
  {
    code: "IMG002",
    name: "Ultrasound Scan",
    department: "Radiology",
    category: "Imaging",
    description: "Ultrasonography scan.",
    fee: 1200,
    durationMinutes: 30,
    imageUrl: "/images/services/ultrasound.jpg"
  },
  {
    code: "IMG003",
    name: "CT Scan",
    department: "Radiology",
    category: "Imaging",
    description: "Computed tomography imaging.",
    fee: 3500,
    durationMinutes: 30,
    imageUrl: "/images/services/ct-scan.jpg"
  },
  {
    code: "IMG004",
    name: "MRI Scan",
    department: "Radiology",
    category: "Imaging",
    description: "Magnetic resonance imaging.",
    fee: 6000,
    durationMinutes: 45,
    imageUrl: "/images/services/mri.jpg"
  },
  {
    code: "IMG005",
    name: "Mammography",
    department: "Radiology",
    category: "Imaging",
    description: "Breast imaging examination.",
    fee: 1800,
    durationMinutes: 30,
    imageUrl: "/images/services/mri.jpg"
  },
  {
    code: "DIA001",
    name: "ECG",
    department: "Cardiology",
    category: "Diagnostic",
    description: "Electrocardiogram heart examination.",
    fee: 300,
    durationMinutes: 15,
    imageUrl: "/images/services/ecg.jpg"
  },
  {
    code: "DIA002",
    name: "2D Echocardiography",
    department: "Cardiology",
    category: "Diagnostic",
    description: "Ultrasound examination of the heart.",
    fee: 1500,
    durationMinutes: 30,
    imageUrl: "/images/services/ultrasound.jpg"
  },

  // SURGICAL AND MEDICAL PROCEDURES
  {
    code: "PRO001",
    name: "Wound Dressing",
    department: "General Surgery",
    category: "Procedure",
    description: "Wound cleaning and dressing.",
    fee: 300,
    durationMinutes: 20,
    imageUrl: "/images/services/surgery.jpg"
  },
  {
    code: "PRO002",
    name: "Minor Suturing",
    department: "Emergency",
    category: "Procedure",
    description: "Minor wound closure after clinical assessment.",
    fee: 1000,
    durationMinutes: 30,
    imageUrl: "/images/services/surgery.jpg"
  },
  {
    code: "PRO003",
    name: "Nebulisation",
    department: "Respiratory Care",
    category: "Procedure",
    description: "Nebulisation with prescribed medication.",
    fee: 200,
    durationMinutes: 15,
    imageUrl: "/images/services/icu-care.jpg"
  },
  {
    code: "PRO004",
    name: "Dialysis Session",
    department: "Nephrology",
    category: "Procedure",
    description: "Haemodialysis treatment session.",
    fee: 2500,
    durationMinutes: 240,
    imageUrl: "/images/services/icu-care.jpg"
  },
  {
    code: "SUR001",
    name: "General Surgery Package",
    department: "General Surgery",
    category: "Surgery",
    description: "Indicative starting price; final cost depends on procedure.",
    fee: 15000,
    durationMinutes: 180,
    imageUrl: "/images/services/surgery.jpg"
  },
  {
    code: "SUR002",
    name: "Laparoscopic Surgery Package",
    department: "General Surgery",
    category: "Surgery",
    description: "Indicative starting price for laparoscopic procedures.",
    fee: 35000,
    durationMinutes: 180,
    imageUrl: "/images/services/surgery.jpg"
  },

  // MATERNITY
  {
    code: "MAT001",
    name: "Antenatal Check-up",
    department: "Obstetrics",
    category: "Maternity",
    description: "Routine pregnancy consultation.",
    fee: 700,
    durationMinutes: 20,
    imageUrl: "/images/services/maternity-care.jpg"
  },
  {
    code: "MAT002",
    name: "Normal Delivery Package",
    department: "Obstetrics",
    category: "Maternity",
    description: "Indicative package price; clinical needs may change billing.",
    fee: 25000,
    durationMinutes: 0,
    imageUrl: "/images/services/maternity-care.jpg"
  },
  {
    code: "MAT003",
    name: "Caesarean Delivery Package",
    department: "Obstetrics",
    category: "Maternity",
    description: "Indicative package price for caesarean delivery.",
    fee: 45000,
    durationMinutes: 0,
    imageUrl: "/images/services/maternity-care.jpg"
  },

  // EMERGENCY AND CRITICAL CARE
  {
    code: "EMG001",
    name: "Emergency Consultation",
    department: "Emergency",
    category: "Emergency",
    description: "Emergency department assessment.",
    fee: 800,
    durationMinutes: 20,
    imageUrl: "/images/services/emergency-care.jpg"
  },
  {
    code: "EMG002",
    name: "Ambulance Service",
    department: "Emergency",
    category: "Emergency",
    description: "Ambulance service; charges depend on distance and support.",
    fee: 1500,
    durationMinutes: 0,
    imageUrl: "/images/services/emergency-care.jpg"
  },
  {
    code: "ICU001",
    name: "ICU Bed Charge (Per Day)",
    department: "Critical Care",
    category: "Room & Bed",
    description: "Indicative daily ICU bed charge.",
    fee: 8000,
    durationMinutes: 1440,
    imageUrl: "/images/services/icu-care.jpg"
  },

  // ROOM AND BED CHARGES
  {
    code: "BED001",
    name: "General Ward (Per Day)",
    department: "Inpatient",
    category: "Room & Bed",
    description: "General ward daily bed charge.",
    fee: 1500,
    durationMinutes: 1440,
    imageUrl: "/images/services/room-charges.jpg"
  },
  {
    code: "BED002",
    name: "Semi-Private Room (Per Day)",
    department: "Inpatient",
    category: "Room & Bed",
    description: "Semi-private room daily charge.",
    fee: 2500,
    durationMinutes: 1440,
    imageUrl: "/images/services/room-charges.jpg"
  },
  {
    code: "BED003",
    name: "Private Room (Per Day)",
    department: "Inpatient",
    category: "Room & Bed",
    description: "Private room daily charge.",
    fee: 4000,
    durationMinutes: 1440,
    imageUrl: "/images/services/room-charges.jpg"
  },

  // OTHER SERVICES
  {
    code: "REH001",
    name: "Physiotherapy Session",
    department: "Physiotherapy",
    category: "Rehabilitation",
    description: "Individual physiotherapy session.",
    fee: 500,
    durationMinutes: 30,
    imageUrl: "/images/services/physiotherapy.jpg"
  },
  {
    code: "DEN001",
    name: "Dental Scaling",
    department: "Dental",
    category: "Procedure",
    description: "Professional dental cleaning and scaling.",
    fee: 1200,
    durationMinutes: 30,
    imageUrl: "/images/services/dental-care.jpg"
  },
  {
    code: "EYE001",
    name: "Eye Examination",
    department: "Ophthalmology",
    category: "Diagnostic",
    description: "Basic eye examination.",
    fee: 600,
    durationMinutes: 20,
    imageUrl: "/images/services/eye-care.jpg"
  },
  {
    code: "PHARM001",
    name: "Pharmacy / Medicine Sale",
    department: "Pharmacy",
    category: "Pharmacy",
    description: "Medicine charges depend on prescribed products.",
    fee: 0,
    durationMinutes: 0,
    imageUrl: "/images/services/pharmacy.jpg"
  },
  {
    code: "BLOOD001",
    name: "Blood Component Issue",
    department: "Blood Bank",
    category: "Blood Bank",
    description: "Subject to availability, screening and applicable charges.",
    fee: 0,
    durationMinutes: 0,
    imageUrl: "/images/services/blood-bank.jpg"
  },
  {
    code: "VAC001",
    name: "Vaccination Administration",
    department: "Vaccination",
    category: "Preventive Care",
    description: "Administration fee; vaccine cost is additional.",
    fee: 200,
    durationMinutes: 15,
    imageUrl: "/images/services/vaccination.jpg"
  }
];

export default services;