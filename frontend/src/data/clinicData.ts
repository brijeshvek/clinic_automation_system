export interface ClinicService {
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  availability: string;
  appointmentNote: string;
  image: string;
  bullets: string[];
  subItems: { title: string; desc: string }[];
}

export interface DoctorProfile {
  slug: string;
  name: string;
  credentials: string;
  specialty: string;
  department: string;
  experience: string;
  rating: string;
  reviewsCount: number;
  languages: string;
  license: string;
  location: string;
  hours: string;
  availableStatus: "Available" | "By Appointment";
  image: string;
  bio: string;
  quote: string;
  education: { period: string; degree: string; institution: string; note: string }[];
  experienceHistory: { period: string; role: string; org: string; note: string }[];
  clinicalInterests: { title: string; desc: string; tag: string }[];
}

export interface ClinicBranch {
  id: string;
  cityTag: string;
  district: string;
  badge: string;
  type: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  weekendHours: string;
  image: string;
  services: string[];
}

export const CLINIC_IMAGES = {
  heroConsultation:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
  clinicInterior:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
  doctorPatient:
    "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1000&q=80",
  labDiagnostics:
    "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
  pharmacyCare:
    "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80",
  checkupCare:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
  clinicBuilding:
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=80",
  waitingLounge:
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1000&q=80",
};

export const SERVICES: ClinicService[] = [
  {
    slug: "general-consultation",
    title: "General Consultation",
    category: "Primary Care & Family Medicine",
    shortDesc:
      "Consultation services for individuals seeking medical guidance, evaluation of health concerns, and appropriate care recommendations.",
    fullDesc:
      "Comprehensive outpatient evaluations, acute symptom diagnosis, and continuous personalized clinical guidance for you and your family in a comfortable, modern setting.",
    availability: "Monday – Saturday (08:30 AM – 20:00 PM)",
    appointmentNote: "Contact clinic for availability",
    image: CLINIC_IMAGES.doctorPatient,
    bullets: [
      "General health consultation",
      "Discussion of health concerns",
      "Medical guidance",
      "Follow-up recommendations",
    ],
    subItems: [
      { title: "Patient Discussion", desc: "Comprehensive dialogue on personal health history." },
      { title: "Medical Evaluation", desc: "Standardized examination and vitals triage." },
      { title: "Healthcare Guidance", desc: "Actionable steps for recovery and symptom control." },
      { title: "Follow-Up Plans", desc: "Scheduled check-ins where clinically appropriate." },
    ],
  },
  {
    slug: "health-checkups",
    title: "Health Checkups",
    category: "Preventive Health",
    shortDesc:
      "Routine health checkup services to help individuals understand and monitor their general health.",
    fullDesc:
      "Routine health checkups help individuals review their general health and discuss relevant health concerns with a healthcare professional.",
    availability: "Monday – Saturday (07:30 AM – 19:00 PM)",
    appointmentNote: "Fasting morning slots recommended",
    image: CLINIC_IMAGES.checkupCare,
    bullets: [
      "General health assessments",
      "Routine health monitoring",
      "Preventive health guidance",
      "Health-related consultation",
    ],
    subItems: [
      { title: "Health Assessment", desc: "Multi-point vitals baseline and risk review." },
      { title: "Routine Monitoring", desc: "Continuous tracking of wellness parameters." },
      { title: "Health Awareness", desc: "Lifestyle education for long-term health balance." },
      { title: "Professional Support", desc: "Clinician advice tailored to everyday requirements." },
    ],
  },
  {
    slug: "laboratory",
    title: "Laboratory Services",
    category: "Diagnostics & Pathology",
    shortDesc:
      "Laboratory services to support healthcare evaluation through relevant diagnostic testing.",
    fullDesc:
      "Laboratory services support healthcare evaluation through relevant diagnostic testing as advised by an appropriate healthcare professional.",
    availability: "Monday – Sunday (07:00 AM – 20:00 PM)",
    appointmentNote: "Walk-in & scheduled sample collection",
    image: CLINIC_IMAGES.labDiagnostics,
    bullets: [
      "Available laboratory tests",
      "Sample collection information",
      "Test-related guidance",
      "Report availability information",
    ],
    subItems: [
      { title: "Available Test Information", desc: "Clear listings for CBC, lipid profiles, glucose tests, and routine panels." },
      { title: "Sample Collection Guidance", desc: "Gentle, hygienic on-site phlebotomy and biological sample handling protocols." },
      { title: "Test Preparation Instructions", desc: "Straightforward guidelines regarding fasting or time-sensitive protocols." },
      { title: "Report Collection & Delivery", desc: "Estimated turnaround times with secure digital or in-person delivery." },
    ],
  },
  {
    slug: "pharmacy",
    title: "Pharmacy Services",
    category: "Dispensary & Pharmaceuticals",
    shortDesc:
      "Pharmacy-related support to help patients understand prescribed medicines and medication availability.",
    fullDesc:
      "Our pharmacy-related services aim to support patients with prescribed medicine requirements and medication-related assistance.",
    availability: "Monday – Sunday (08:00 AM – 21:00 PM)",
    appointmentNote: "Direct e-prescription sync",
    image: CLINIC_IMAGES.pharmacyCare,
    bullets: [
      "Prescribed medicine support",
      "Medicine availability information",
      "Prescription-related assistance",
      "Medication guidance",
    ],
    subItems: [
      { title: "Prescription Support", desc: "Accurate verification and fulfillment of clinician orders." },
      { title: "Stock & Availability", desc: "Real-time tracking of essential therapeutic medicines." },
      { title: "Prescription Guidance", desc: "Assistance with dosage schedules and administration." },
      { title: "Professional Advisory", desc: "Counseling regarding interactions and storage." },
    ],
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    slug: "dr-marcus-vance",
    name: "Dr. Marcus Vance, MD",
    credentials: "MBBS, MD (General Medicine), FACP",
    specialty: "Senior Consultant Physician & Lead Diagnostic Clinician",
    department: "Primary Care & Internal Medicine",
    experience: "16+ Years",
    rating: "4.9",
    reviewsCount: 340,
    languages: "English (Fluent), Spanish (Clinical Professional)",
    license: "NEX-MD-88421",
    location: "Suite 402, NEXVORA Main Pavilion",
    hours: "Mon – Fri: 08:30 AM – 02:00 PM | Sat: 09:00 AM – 12:30 PM",
    availableStatus: "Available",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    bio: "Dr. Marcus Vance brings over 16 years of comprehensive internal medicine, diagnostic triage, and preventive family healthcare to NEXVORA. Recognized for his meticulous diagnostic accuracy and collaborative care model, he specializes in holistic disease prevention and multi-system clinical assessment.",
    quote:
      "True medical excellence is listening with unhurried clinical rigor. Patients don't merely present conditions; they present individual lives that require precise, coordinated answers.",
    education: [
      { period: "2005 – 2009", degree: "Doctor of Medicine (MD)", institution: "Johns Hopkins University School of Medicine", note: "Graduated Magna Cum Laude, Clinical Distinction" },
      { period: "2001 – 2005", degree: "Bachelor of Science in Biology", institution: "Georgetown University, Washington D.C.", note: "Pre-Medical Honors Society" },
    ],
    experienceHistory: [
      { period: "2018 – Present", role: "Senior Attending Physician", org: "NEXVORA General Medical Clinic", note: "Director of Outpatient Diagnostics & Triage Protocol" },
      { period: "2012 – 2018", role: "Clinical Associate, Internal Medicine", org: "St. Jude Metropolitan Health Center", note: "Inpatient Attending & Resident Clinical Preceptor" },
    ],
    clinicalInterests: [
      { title: "Cardiovascular & Metabolic Risk", desc: "Comprehensive blood pressure optimization, lipid panel stratification, and early coronary disease prevention.", tag: "Specialized Pathway" },
      { title: "Hypertension & Type 2 Diabetes", desc: "Long-term chronic disease stabilization leveraging continuous glucose monitoring and medication reconciliation.", tag: "Chronic Care Model" },
      { title: "Preventive Health Screenings", desc: "Structured age-appropriate diagnostic evaluations, routine immunizations, and executive annual physicals.", tag: "Annual Surveillance" },
      { title: "Adult Geriatric Wellness", desc: "Management of complex multi-morbidity in older adults, polypharmacy simplification, and mobility support.", tag: "Holistic Coordination" },
    ],
  },
  {
    slug: "dr-arjun-mehta",
    name: "Dr. Arjun Mehta",
    credentials: "MD, DM (Cardiology)",
    specialty: "Senior Consultant",
    department: "Cardiology",
    experience: "14+ Yrs Exp",
    rating: "4.9",
    reviewsCount: 280,
    languages: "English, Hindi, Gujarati",
    license: "NEX-MD-74102",
    location: "Suite 305, NEXVORA Main Pavilion",
    hours: "Mon – Sat: 09:00 AM – 03:00 PM",
    availableStatus: "Available",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    bio: "Dedicated to preventive cardiology, lipid management, and lifestyle cardiovascular care with over 14 years of diagnostic experience.",
    quote:
      "Early cardiovascular screening empowers patients to protect their heart health decades before symptoms appear.",
    education: [
      { period: "2008 – 2011", degree: "DM (Cardiology)", institution: "Metropolitan Heart Institute", note: "Gold Medalist in Non-Invasive Cardiology" },
    ],
    experienceHistory: [
      { period: "2016 – Present", role: "Senior Consultant Cardiologist", org: "NEXVORA General Clinic", note: "Preventive Cardiac & ECG Lead" },
    ],
    clinicalInterests: [
      { title: "Preventive Cardiology", desc: "Lipid management and personalized heart risk profiling.", tag: "Heart Health" },
      { title: "Hypertension Control", desc: "24-hour blood pressure stabilization protocols.", tag: "Chronic Care" },
    ],
  },
  {
    slug: "dr-neha-patel",
    name: "Dr. Neha Patel",
    credentials: "MBBS, DNB (Internal Medicine)",
    specialty: "Family Physician",
    department: "Family Medicine",
    experience: "10+ Yrs Exp",
    rating: "4.9",
    reviewsCount: 245,
    languages: "English, Gujarati, Hindi",
    license: "NEX-MD-63218",
    location: "Suite 204, NEXVORA Main Pavilion",
    hours: "Mon – Sat: 09:30 AM – 05:00 PM",
    availableStatus: "Available",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    bio: "Specializing in comprehensive family health, chronic illness, metabolic conditions, and preventive care for individuals and families.",
    quote:
      "Building long-term trust with families allows us to catch subtle health shifts early and guide recovery smoothly.",
    education: [
      { period: "2011 – 2014", degree: "DNB (Internal Medicine)", institution: "National Board of Examinations", note: "Distinction in Primary Care" },
    ],
    experienceHistory: [
      { period: "2017 – Present", role: "Family Medicine Specialist", org: "NEXVORA General Clinic", note: "Preventive & Adolescent Health" },
    ],
    clinicalInterests: [
      { title: "Family Primary Care", desc: "Comprehensive adult & adolescent outpatient consultations.", tag: "Primary Care" },
      { title: "Metabolic Wellness", desc: "Thyroid, anemia, and lifestyle management.", tag: "Preventive" },
    ],
  },
  {
    slug: "dr-rahul-sen",
    name: "Dr. Rahul Sen",
    credentials: "MBBS, MD (Pediatrics)",
    specialty: "Consultant Pediatrician",
    department: "Pediatrics",
    experience: "8+ Yrs Exp",
    rating: "4.8",
    reviewsCount: 198,
    languages: "English, Hindi, Bengali",
    license: "NEX-MD-55901",
    location: "Suite 108, Northside Outpatient Center",
    hours: "Mon – Sat: 10:00 AM – 06:00 PM",
    availableStatus: "By Appointment",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
    bio: "Focused on child wellness, developmental milestones, vaccination scheduling, and childhood nutrition in a gentle, reassuring clinic environment.",
    quote:
      "Every child deserves calm, unhurried care where both parents and little ones feel completely heard.",
    education: [
      { period: "2013 – 2016", degree: "MD (Pediatrics)", institution: "Institute of Child Health", note: "Neonatology & Immunization" },
    ],
    experienceHistory: [
      { period: "2018 – Present", role: "Consultant Pediatrician", org: "NEXVORA General Clinic", note: "Child Wellness & Immunization" },
    ],
    clinicalInterests: [
      { title: "Childhood Immunization", desc: "Scheduled vaccinations with automated parent reminders.", tag: "Pediatrics" },
      { title: "Growth & Nutrition", desc: "Developmental milestone reviews & dietary guidance.", tag: "Wellness" },
    ],
  },
  {
    slug: "dr-elena-rostova",
    name: "Dr. Elena Rostova",
    credentials: "MD, FAAP – Harvard Medical School",
    specialty: "Chief of Pediatric Care & Triage",
    department: "Pediatrics",
    experience: "13+ Yrs Exp",
    rating: "4.9",
    reviewsCount: 312,
    languages: "English, Russian",
    license: "NEX-MD-41209",
    location: "Suite 210, NEXVORA Main Pavilion",
    hours: "Mon – Fri: 09:00 AM – 04:00 PM",
    availableStatus: "Available",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
    bio: "Chief of Pediatric Care & Triage specializing in acute pediatric evaluations, respiratory wellness, and family-centered clinical guidance.",
    quote:
      "Prompt, empathetic pediatric triage gives families peace of mind when it matters most.",
    education: [
      { period: "2009 – 2013", degree: "MD, FAAP", institution: "Harvard Medical School", note: "Pediatric Residency Honors" },
    ],
    experienceHistory: [
      { period: "2019 – Present", role: "Chief of Pediatric Care", org: "NEXVORA General Clinic", note: "Pediatric Triage Lead" },
    ],
    clinicalInterests: [
      { title: "Pediatric Acute Triage", desc: "Same-day evaluation for childhood fevers & infections.", tag: "Urgent Care" },
      { title: "Adolescent Wellness", desc: "School health & preventive screenings.", tag: "Family Care" },
    ],
  },
  {
    slug: "dr-sarah-al-mansoor",
    name: "Dr. Sarah Al-Mansoor",
    credentials: "MD, AAFP – Johns Hopkins Medicine",
    specialty: "Family Medicine & Wellness",
    department: "Family Medicine",
    experience: "11+ Yrs Exp",
    rating: "4.9",
    reviewsCount: 264,
    languages: "English, Arabic",
    license: "NEX-MD-90314",
    location: "Suite 301, Eastside Family Care Clinic",
    hours: "Mon – Sat: 08:30 AM – 04:30 PM",
    availableStatus: "By Appointment",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80",
    bio: "Family Medicine & Wellness specialist focused on women's preventive screenings, chronic lifestyle care, and holistic patient education.",
    quote:
      "Clear communication transforms medical advice into lasting everyday health habits.",
    education: [
      { period: "2010 – 2014", degree: "MD, AAFP", institution: "Johns Hopkins Medicine", note: "Family Medicine Fellowship" },
    ],
    experienceHistory: [
      { period: "2018 – Present", role: "Family Medicine Consultant", org: "NEXVORA Eastside Clinic", note: "Preventive OPD" },
    ],
    clinicalInterests: [
      { title: "Preventive Wellness", desc: "Annual physicals and women's health checkups.", tag: "Wellness" },
      { title: "Chronic Care", desc: "Diabetes, thyroid, and nutrition counseling.", tag: "Primary Care" },
    ],
  },
];

export const BRANCHES: ClinicBranch[] = [
  {
    id: "main-pavilion",
    cityTag: "West District",
    district: "WEST MEDICAL DISTRICT",
    badge: "Flagship Campus • Metro West",
    type: "Comprehensive OPD & Labs",
    name: "NEXVORA Main Medical Pavilion",
    address: "742 Healthcare Blvd, Suite 100, West District Medical Center",
    phone: "+1 (800) 456-NEXV",
    email: "west.pavilion@nexvora.clinic",
    hours: "Mon - Sat: 07:30 AM - 08:30 PM",
    weekendHours: "Sun: 08:00 AM - 04:00 PM",
    image: CLINIC_IMAGES.clinicBuilding,
    services: ["General Consultation", "Health Checkups", "Comprehensive Laboratory", "In-House Pharmacy"],
  },
  {
    id: "northside",
    cityTag: "North Medical Parkway",
    district: "NORTH SECTOR",
    badge: "Pediatric & General • Metro North",
    type: "General & Family Care",
    name: "NEXVORA Northside Outpatient Center",
    address: "420 North Medical Parkway, Floor 2, North District",
    phone: "+1 (800) 456-6398",
    email: "northside@nexvora.clinic",
    hours: "Mon - Fri: 08:00 AM - 07:00 PM",
    weekendHours: "Sat: 08:00 AM - 02:00 PM",
    image: CLINIC_IMAGES.clinicInterior,
    services: ["General Consultation", "Health Checkups", "Pediatric Care"],
  },
  {
    id: "central-hub",
    cityTag: "Central Civic Plaza",
    district: "DOWNTOWN METRO",
    badge: "Pathology & Imaging • Metro Central",
    type: "Pathology & Pharmacy",
    name: "NEXVORA Central Diagnostic Hub",
    address: "88 Civic Plaza Drive, Suite 300, Downtown Medical Hub",
    phone: "+1 (800) 456-6397",
    email: "central.diagnostic@nexvora.clinic",
    hours: "Mon - Sat: 07:00 AM - 09:00 PM",
    weekendHours: "Sun: 08:00 AM - 01:00 PM",
    image: CLINIC_IMAGES.labDiagnostics,
    services: ["General Consultation", "Comprehensive Laboratory", "In-House Pharmacy"],
  },
  {
    id: "eastside",
    cityTag: "East Sector",
    district: "EAST CORRIDOR",
    badge: "Preventive Health • Metro East",
    type: "Preventive OPD",
    name: "NEXVORA Eastside Family Care Clinic",
    address: "154 Sunrise Avenue, Building B, East Sector Medical Hub",
    phone: "+1 (800) 456-6396",
    email: "eastside@nexvora.clinic",
    hours: "Mon - Fri: 08:30 AM - 06:30 PM",
    weekendHours: "Sat: 09:00 AM - 01:00 PM",
    image: CLINIC_IMAGES.waitingLounge,
    services: ["General Consultation", "Health Checkups"],
  },
];

export const TESTIMONIALS = [
  {
    initials: "AD",
    name: "Amit D.",
    visitType: "General Health Checkup",
    quote:
      "The doctor took the time to listen carefully without rushing. The digital token system kept waiting times minimal and everything was remarkably orderly.",
  },
  {
    initials: "PS",
    name: "Priya S.",
    visitType: "Diagnostic Follow-up",
    quote:
      "Extremely clean clinic and very professional staff. Getting lab results directly via the portal was seamless and saved an extra trip entirely.",
  },
  {
    initials: "VM",
    name: "Vikram M.",
    visitType: "Cardiology Consultation",
    quote:
      "Booking an evening appointment online was straightforward. Highly recommend NEXVORA for family health needs and regular medical consultations.",
  },
];

export const HOME_FAQS = [
  {
    question: "How can I book an appointment?",
    answer:
      "Click 'Book Appointment' in the top navigation bar, select your preferred service, doctor, date, and time slot. Our clinic reception confirms your slot via SMS and WhatsApp.",
  },
  {
    question: "Can I choose a specific doctor?",
    answer:
      "Yes, you can browse our Doctors directory, review qualifications and schedules, and request a specific physician during booking.",
  },
  {
    question: "What services are available at NEXVORA?",
    answer:
      "NEXVORA provides General Consultation, Preventive Health Checkups, an automated Diagnostic Laboratory, and an In-House Pharmacy under one roof.",
  },
  {
    question: "How can I access my patient account?",
    answer:
      "Click 'Patient Login' in the top header to sign in with your registered mobile OTP or email and view released reports, prescriptions, and appointments.",
  },
  {
    question: "Can I reschedule my appointment?",
    answer:
      "Yes. Please contact our clinic desk at +1 (800) 456-NEXV or use the Patient Portal at least 4 hours prior to your scheduled time.",
  },
  {
    question: "How can I contact the clinic?",
    answer:
      "You can call +1 (800) 456-NEXV, email care@nexvora-clinic.org, or submit an inquiry on our Contact page.",
  },
];

export const FAQ_CATEGORIES = [
  {
    id: "general",
    title: "General Information",
    subtitle: "Overview and basic clinic contact information",
    items: [
      { question: "What is NEXVORA General Clinic?", answer: "NEXVORA is an automated, patient-centered outpatient clinic offering primary consultations, preventive checkups, diagnostics, and pharmacy care." },
      { question: "Where is NEXVORA General Clinic located?", answer: "Our flagship Main Medical Pavilion is at 742 Healthcare Blvd, Suite 100, West District Medical Center, with 3 additional regional branches." },
      { question: "What services are available at NEXVORA?", answer: "General Consultation, Health Checkups, Laboratory Services, and In-House Pharmacy." },
      { question: "How can I contact NEXVORA?", answer: "Call +1 (800) 456-NEXV or email care@nexvora.clinic." },
      { question: "What are the clinic's opening hours?", answer: "Mon–Fri: 07:00 AM – 09:00 PM; Sat–Sun: 08:00 AM – 06:00 PM (with 24/7 triage hotline)." },
    ],
  },
  {
    id: "appointments",
    title: "Appointment & Booking",
    subtitle: "Scheduling protocols, confirmations, and modifications",
    items: [
      { question: "How can I book an appointment?", answer: "Submit an online request via the Book Appointment page in under two minutes." },
      { question: "Is my appointment confirmed immediately after submitting the form?", answer: "Submitting the form creates a tracked request. Our triage desk confirms your exact slot via SMS or email within 2 hours." },
      { question: "Can I select a preferred doctor?", answer: "Yes, you can choose a specific doctor or select 'Any Available Doctor'." },
      { question: "Can I select my preferred date and time?", answer: "Yes, choose your target date and preferred time window on the booking form." },
      { question: "Can I request a follow-up appointment?", answer: "Yes, select 'Follow-Up' as the Appointment Type when booking." },
      { question: "What should I do if I need to change my appointment?", answer: "Notify our reception desk at least 4 hours before your visit to reschedule without fees." },
    ],
  },
  {
    id: "doctors",
    title: "Doctors & Medical Professionals",
    subtitle: "Physician qualifications, specialties, and selection",
    items: [
      { question: "How can I view doctors at NEXVORA?", answer: "Visit the Doctors page to browse all specialists and filter by department." },
      { question: "Where can I find doctor qualifications?", answer: "Every doctor profile lists their medical degrees, board certifications, license number, and experience history." },
      { question: "How can I book an appointment with a particular doctor?", answer: "Click 'Book Appointment' on any doctor's card or profile page to pre-select them." },
    ],
  },
  {
    id: "services",
    title: "Healthcare Services",
    subtitle: "Clinical provisions, checkup packages, and scopes of care",
    items: [
      { question: "What is included in General Consultation?", answer: "Vitals triage, comprehensive physician evaluation, digital e-prescription, and follow-up guidance." },
      { question: "What are Health Checkups?", answer: "Preventive screenings, metabolic assessments, and annual physicals." },
      { question: "Does NEXVORA provide laboratory and pharmacy services?", answer: "Yes, both an automated diagnostic lab and an in-house dispensary operate on-site." },
    ],
  },
  {
    id: "laboratory",
    title: "Laboratory Services",
    subtitle: "Diagnostics, specimen preparation, and laboratory reports",
    items: [
      { question: "How can I enquire about available laboratory tests?", answer: "Check our Services -> Laboratory page or call our diagnostics desk." },
      { question: "Do I need an appointment for laboratory services?", answer: "Scheduled slots are preferred for fasting panels, though walk-in sample collection is supported." },
      { question: "How can I enquire about laboratory reports?", answer: "Released PDF reports are delivered directly to your Patient Portal." },
    ],
  },
  {
    id: "pharmacy",
    title: "Pharmacy Services",
    subtitle: "Medication availability, prescriptions, and pharmacy guidance",
    items: [
      { question: "How can I enquire about medicine availability?", answer: "Contact our pharmacy desk or submit an inquiry on our Contact page." },
      { question: "Can I get medication guidance?", answer: "Yes, our licensed pharmacists provide clear dosage and storage counseling." },
    ],
  },
  {
    id: "facilities",
    title: "Clinic Facilities",
    subtitle: "Amenities, accessibility, parking, and building services",
    items: [
      { question: "Where can I view clinic facilities?", answer: "Visit the Facilities page in the top navigation bar to explore all 4 clinic branches and amenities." },
      { question: "Is parking available at the clinic?", answer: "Yes, free patient garage parking (Structure B) with reception validation and ADA ramp access is available." },
    ],
  },
  {
    id: "payments",
    title: "Payments & Billing",
    subtitle: "Charges, billing methods, and receipt verification",
    items: [
      { question: "What payment methods are accepted?", answer: "Cards, UPI/digital wallets, and cash are accepted at reception." },
      { question: "Can I receive a payment receipt?", answer: "Yes, itemized digital receipts are available at checkout and in the Patient Portal." },
    ],
  },
  {
    id: "support",
    title: "Patient Support",
    subtitle: "Enquiries, online portal access, and policy guides",
    items: [
      { question: "How can I submit a general enquiry?", answer: "Use the form on our Contact page; our team responds within 2 business hours." },
      { question: "Where can I find the Privacy Policy?", answer: "Links to Privacy Policy and Terms & Conditions are in the website footer." },
    ],
  },
];
