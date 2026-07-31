export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "women-care" | "orthopedic" | "diagnostics" | "dental" | "emergency";
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  role?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface AppointmentFormValues {
  fullName: string;
  phone: string;
  email: string;
  department: string;
  preferredDate: string;
  message?: string;
}
