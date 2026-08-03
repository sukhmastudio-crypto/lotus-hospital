import type {
  Service,
  StatItem,
  Testimonial,
  FaqItem,
  FacilityItem,
  GalleryImage
} from "@/types";

export const siteConfig = {
  name: "Lotus Hospital",
  tagline: "Compassionate Healthcare With Modern Excellence",
  subtagline:
    "Providing trusted, advanced and patient-focused healthcare in Panipat since 2017.",
  established: 2017,
award: "Trusted Healthcare Since 2017",
experience: "50 Bed Multi-Speciality Hospital",
cityline: "Panipat, Haryana",

rating: 4.7,
reviewCount: 248,
beds: 50,
  
  address: {
    line1: "Plot No. 43P, Near Babail Naka",
    line2: "Sector 24 Bypass",
    city: "Panipat",
    state: "Haryana",
    pincode: "132103"
  },
  phone: "+91-XXXXXXXXXX",
  emergencyPhone: "+91-XXXXXXXXXX",
  email: "care@lotushospital.in",
  hours: {
    opd: "Mon – Sat, 9:00 AM – 8:00 PM",
    emergency: "Open 24 × 7"
  }
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctor", href: "#doctor" },
  { label: "Facilities", href: "#facilities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const heroStats = [
  {
    id: "rating",
    label: "Google Rating",
    value: "4.7★"
  },
  {
    id: "beds",
    label: "Hospital Beds",
    value: "50+"
  },
  {
    id: "experience",
    label: "Since",
    value: "2017"
  },
  {
    id: "emergency",
    label: "Emergency",
    value: "24×7"
  }
];

export const statistics: StatItem[] = [
  { id: "beds", value: 50, suffix: "+", label: "Beds" },
  { id: "established", value: 2017, suffix: "", label: "Established" },
  { id: "reviews", value: 248, suffix: "+", label: "Happy Patient Reviews" },
  { id: "rating", value: 4.7, suffix: "★", label: "Average Rating" }
];

export const whyChooseUs = [
  {
    id: "patient-first",
    title: "Patient First",
    description:
      "Every decision, from scheduling to treatment, is built around the comfort and dignity of the patient."
  },
  {
    id: "specialists",
    title: "Experienced Specialists",
    description:
      "A senior-led clinical team with deep expertise across orthopedics, women's care and diagnostics."
  },
  {
    id: "equipment",
    title: "Modern Equipment",
    description:
      "Diagnostic and treatment technology maintained to current clinical standards, calibrated regularly."
  },
  {
    id: "emergency",
    title: "24×7 Emergency",
    description:
      "Round-the-clock emergency response with an in-house consultant always on call."
  },
  {
    id: "diagnostics",
    title: "Advanced Diagnostics",
    description:
      "On-site lab, ECG and sample collection so results reach your doctor without delay."
  },
  {
    id: "affordable",
    title: "Affordable Treatment",
    description:
      "Transparent, itemised costs with no hidden charges, discussed before treatment begins."
  }
];

export const services: Service[] = [
  {
    id: "women-care",
    title: "Women Care",
    description: "Comprehensive gynaecological care across every life stage.",
    icon: "Flower2",
    category: "women-care"
  },
  {
    id: "pregnancy-care",
    title: "Pregnancy Care",
    description: "Guided support through every trimester, with a dedicated care team.",
    icon: "Heart",
    category: "women-care"
  },
  {
    id: "fertility",
    title: "Fertility Consultation",
    description: "Personalised evaluation and counselling for family planning.",
    icon: "Sparkles",
    category: "women-care"
  },
  {
    id: "anc",
    title: "Antenatal Check-ups",
    description: "Scheduled ANC visits to monitor maternal and foetal health.",
    icon: "Stethoscope",
    category: "women-care"
  },
  {
    id: "postnatal",
    title: "Postnatal Care",
    description: "Recovery-focused care for mother and newborn after delivery.",
    icon: "Baby",
    category: "women-care"
  },
  {
    id: "painless-labour",
    title: "Painless Labour Counselling",
    description: "Guidance on modern pain-management options during labour.",
    icon: "HeartHandshake",
    category: "women-care"
  },
  {
    id: "neonatology",
    title: "Neonatology Care",
    description: "Specialised newborn care in the earliest, most critical days.",
    icon: "Baby",
    category: "women-care"
  },
  {
    id: "vaccination",
    title: "Vaccination",
    description: "Scheduled immunisation for infants, children and adults.",
    icon: "Syringe",
    category: "women-care"
  },
  {
    id: "thyroid",
    title: "Thyroid Care",
    description: "Diagnosis and long-term management of thyroid conditions.",
    icon: "Activity",
    category: "diagnostics"
  },
  {
    id: "orthopedic",
    title: "Orthopedic Care",
    description: "Joint, bone and mobility treatment led by Dr. Depender Ghalayan.",
    icon: "Bone",
    category: "orthopedic"
  },
  {
    id: "spine",
    title: "Spine Care",
    description: "Assessment and treatment for chronic and acute spine conditions.",
    icon: "Bone",
    category: "orthopedic"
  },
  {
    id: "cyst-removal",
    title: "Cyst Removal",
    description: "Minor surgical procedures performed with precision and care.",
    icon: "Scissors",
    category: "orthopedic"
  },
  {
    id: "diagnostics",
    title: "Diagnostic Services",
    description: "In-house lab testing with fast, reliable turnaround.",
    icon: "Microscope",
    category: "diagnostics"
  },
  {
    id: "counselling",
    title: "Patient Counselling",
    description: "Clear, unhurried conversations about diagnosis and treatment paths.",
    icon: "MessagesSquare",
    category: "diagnostics"
  },
  {
    id: "emergency",
    title: "Emergency Services",
    description: "Immediate response care available every hour of every day.",
    icon: "Siren",
    category: "emergency"
  },
  {
    id: "laser-dentistry",
    title: "Laser Dentistry",
    description: "Precise, minimally invasive dental treatment.",
    icon: "Sparkle",
    category: "dental"
  },
  {
    id: "dental-xray",
    title: "Dental X-Ray",
    description: "On-site imaging for accurate dental diagnosis.",
    icon: "ScanLine",
    category: "dental"
  },
  {
    id: "sugar-checkup",
    title: "Sugar Check-up",
    description: "Routine and diagnostic blood glucose testing.",
    icon: "Droplet",
    category: "diagnostics"
  },
  {
    id: "ecg",
    title: "ECG Services",
    description: "On-demand cardiac screening with same-day reporting.",
    icon: "HeartPulse",
    category: "diagnostics"
  },
  {
    id: "tattoo-removal",
    title: "Laser Tattoo Removal",
    description: "Safe, dermatologist-guided laser removal treatment.",
    icon: "Zap",
    category: "dental"
  },
  {
    id: "sample-collection",
    title: "24-Hour Sample Collection",
    description: "Round-the-clock lab sample collection for urgent needs.",
    icon: "TestTube",
    category: "diagnostics"
  },
  {
    id: "oxygen",
    title: "24-Hour Centralised Oxygen",
    description: "Continuous, monitored oxygen supply across all wards.",
    icon: "Wind",
    category: "emergency"
  },
  {
    id: "in-house-consultant",
    title: "24-Hour In-house Consultant",
    description: "A consulting physician on-site at every hour, every day.",
    icon: "UserCheck",
    category: "emergency"
  }
];

export const facilities: FacilityItem[] = [
  { id: "beds", title: "50 Beds", description: "Comfortable, well-monitored inpatient capacity." },
  { id: "emergency", title: "24 Hour Emergency", description: "Always-open emergency care unit." },
  { id: "oxygen", title: "Central Oxygen", description: "Hospital-wide centralised oxygen supply." },
  { id: "ecg", title: "ECG", description: "On-site cardiac screening equipment." },
  { id: "lab", title: "Laboratory", description: "In-house diagnostic testing facility." },
  { id: "sample", title: "Sample Collection", description: "24-hour sample collection service." },
  { id: "anc", title: "ANC", description: "Dedicated antenatal check-up facility." },
  { id: "counselling", title: "Patient Counselling", description: "Private rooms for patient consultations." },
  { id: "infrastructure", title: "Modern Infrastructure", description: "Purpose-built, maintained clinical spaces." }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rina Sharma",
    quote:
      "The care my mother received during her orthopedic treatment was thorough and unhurried. Every question was answered before we asked twice.",
    rating: 5,
    role: "Patient family"
  },
  {
    id: "t2",
    name: "Amit Kaushik",
    quote:
      "From admission to discharge, the process felt organised and calm. The staff explained every step of the ANC visits clearly.",
    rating: 5,
    role: "Patient"
  },
  {
    id: "t3",
    name: "Priya Malhotra",
    quote:
      "Dr. Ghalayan took the time to explain the spine treatment options in detail. It made a difficult decision much easier.",
    rating: 5,
    role: "Patient"
  },
  {
    id: "t4",
    name: "Sunil Verma",
    quote:
      "The emergency team responded quickly at 2 AM and had a consultant available immediately. Grateful for the round-the-clock care.",
    rating: 4,
    role: "Patient family"
  }
];

export const faqs: FaqItem[] = [
  {
    id: "f1",
    question: "What are Lotus Hospital's OPD timings?",
    answer:
      "Our OPD is open Monday to Saturday, 9:00 AM to 8:00 PM. Emergency services are available 24 hours a day, every day of the week."
  },
  {
    id: "f2",
    question: "Do I need an appointment for a consultation?",
    answer:
      "Appointments are recommended and can be booked through this website or by phone, though walk-ins are welcome for emergency and urgent care."
  },
  {
    id: "f3",
    question: "Is sample collection available at home?",
    answer:
      "Yes, our 24-hour sample collection service can be arranged either at the hospital or at your home, depending on the test required."
  },
  {
    id: "f4",
    question: "What specialities does Dr. Depender Ghalayan cover?",
    answer:
      "Dr. Ghalayan is an orthopedic specialist (MBBS, MS) treating joint, bone, spine and mobility conditions, from routine consultations to advanced care."
  },
  {
    id: "f5",
    question: "Does the hospital handle high-risk pregnancies?",
    answer:
      "Our women's care team manages antenatal check-ups, postnatal care and neonatology, with referral pathways in place for complex or high-risk cases."
  },
  {
    id: "f6",
    question: "What insurance or payment options are accepted?",
    answer:
      "Please contact our front desk directly to confirm current insurance partnerships and payment options ahead of your visit."
  }
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/gallery-1.jpg", alt: "Lotus Hospital reception area", category: "facility" },
  { id: "g2", src: "/images/gallery-2.jpg", alt: "Patient room at Lotus Hospital", category: "facility" },
  { id: "g3", src: "/images/gallery-3.jpg", alt: "Diagnostic laboratory", category: "diagnostics" },
  { id: "g4", src: "/images/gallery-4.jpg", alt: "Consultation room", category: "facility" },
  { id: "g5", src: "/images/gallery-5.jpg", alt: "Emergency care unit", category: "emergency" },
  { id: "g6", src: "/images/gallery-6.jpg", alt: "Hospital exterior", category: "facility" }
];

export const departments = [
  "Orthopedic Care",
  "Women & Pregnancy Care",
  "Diagnostics",
  "Dental Care",
  "General Consultation",
  "Emergency"
];
