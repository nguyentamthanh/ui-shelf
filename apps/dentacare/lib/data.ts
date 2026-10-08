/** Unsplash photo ids (hotlinked; Photo falls back to an icy gradient if offline). */
export const P = {
  michael: "1612349317150-e413f6a5b16d",
  sarah: "1559839734-2b71ea197ec2",
  amara: "1651008376811-b90baee60c1f",
  james: "1666214280557-f1b5022eb634",
  elena: "1594824476967-48c8b964273f",
  tom: "1537368910025-700350fe46c7",
  clinicA: "1629909613654-28e377c37b09",
  clinicB: "1598256989800-fe5f95da9787",
  clinicC: "1609840114035-3c981b782dfe",
  reception: "1586773860418-d37222d8fce3",
  checkup: "1606811971618-4486d14f3f99",
  aligner: "1588776814546-1ffcf47267a5",
  xray: "1582750433449-648ed127bb54",
  patient: "1500648767791-00dcc994a43e",
  patientWoman: "1494790108377-be9c29b29330",
} as const;

export const photo = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export type Dentist = {
  id: string;
  name: string;
  specialty: string;
  photo: string;
  rating: number;
  reviews: number;
  years: number;
  km: number;
  price: number;
  next: string;
  verified: boolean;
  clinic: string;
  about: string;
  certs: string[];
  treatments: string[];
};

export const dentists: Dentist[] = [
  { id: "michael", name: "Dr. Michael Lee", specialty: "General Dentistry", photo: P.michael, rating: 4.9, reviews: 312, years: 12, km: 1.2, price: 80, next: "Today, 2:30 PM", verified: true, clinic: "Bright Smile Clinic", about: "Dr. Lee focuses on gentle, preventive care and has helped over 5,000 patients keep a confident smile.", certs: ["DDS — Columbia University", "Invisalign Certified Provider", "BLS & Sedation Certified"], treatments: ["checkup", "cleaning", "whitening"] },
  { id: "sarah", name: "Dr. Sarah Kim", specialty: "Orthodontist", photo: P.sarah, rating: 4.8, reviews: 248, years: 9, km: 2.4, price: 120, next: "Tomorrow, 10:00 AM", verified: true, clinic: "Bright Smile Clinic", about: "Specialist in braces and clear aligners for teens and adults, with a calm, friendly chairside manner.", certs: ["DMD — Harvard", "Board Certified Orthodontist"], treatments: ["braces", "checkup"] },
  { id: "amara", name: "Dr. Amara Okafor", specialty: "Cosmetic Dentist", photo: P.amara, rating: 4.9, reviews: 190, years: 8, km: 3.1, price: 150, next: "Wed, 9:30 AM", verified: true, clinic: "Pearl Dental Studio", about: "Smile makeovers, veneers and whitening designed around your natural features.", certs: ["DDS — NYU", "Cosmetic Dentistry Fellow"], treatments: ["cosmetic", "whitening"] },
  { id: "james", name: "Dr. James Carter", specialty: "Implant Specialist", photo: P.james, rating: 4.7, reviews: 156, years: 15, km: 4.0, price: 220, next: "Thu, 1:00 PM", verified: true, clinic: "Pearl Dental Studio", about: "Over 15 years placing dental implants with 3D-guided planning for faster recovery.", certs: ["DDS — UCLA", "Implantology Diplomate"], treatments: ["implants", "checkup"] },
  { id: "elena", name: "Dr. Elena Rossi", specialty: "Pediatric Dentist", photo: P.elena, rating: 4.9, reviews: 274, years: 10, km: 1.8, price: 95, next: "Today, 4:15 PM", verified: true, clinic: "Bright Smile Clinic", about: "Making dental visits fun and fear-free for kids and anxious patients alike.", certs: ["DDS — Stanford", "Pediatric Dentistry Board"], treatments: ["checkup", "cleaning"] },
];

export const dentistById = (id: string) => dentists.find((d) => d.id === id) ?? dentists[0];

export type TreatmentKind = "checkup" | "whitening" | "braces" | "implants" | "cleaning" | "cosmetic" | "pain" | "emergency";

export type Treatment = { id: TreatmentKind; name: string; desc: string; price: number; duration: string; recovery: string; benefits: string[] };

export const treatments: Treatment[] = [
  { id: "checkup", name: "Dental Checkup", desc: "Exam, X-rays and a personalised care plan", price: 60, duration: "30 min", recovery: "None", benefits: ["Early detection", "Gum health review", "Personalised plan"] },
  { id: "whitening", name: "Teeth Whitening", desc: "Up to 8 shades brighter in one visit", price: 180, duration: "60 min", recovery: "Same day", benefits: ["Brighter smile", "Enamel-safe gel", "Lasts 12+ months"] },
  { id: "braces", name: "Braces & Aligners", desc: "Straighter teeth with clear or ceramic options", price: 2400, duration: "12–18 months", recovery: "None", benefits: ["Invisible options", "Digital 3D planning", "Monthly check-ins"] },
  { id: "implants", name: "Dental Implants", desc: "Natural-looking ceramic crowns that last", price: 1800, duration: "90 min / stage", recovery: "1–2 weeks", benefits: ["Permanent solution", "Preserves jawbone", "Natural look & feel"] },
  { id: "cleaning", name: "Professional Cleaning", desc: "Deep scale and polish for fresher breath", price: 90, duration: "45 min", recovery: "None", benefits: ["Removes plaque", "Fresher breath", "Healthier gums"] },
  { id: "cosmetic", name: "Cosmetic Smile", desc: "Veneers and bonding for a perfect finish", price: 950, duration: "2 visits", recovery: "Same day", benefits: ["Custom design", "Stain-resistant", "Natural finish"] },
  { id: "pain", name: "Tooth Pain Relief", desc: "Fast diagnosis and gentle comfort care", price: 110, duration: "40 min", recovery: "Same day", benefits: ["Same-day visit", "Pain-free options", "Clear next steps"] },
  { id: "emergency", name: "Emergency Care", desc: "Urgent help 24/7 for pain, chips and injuries", price: 140, duration: "45 min", recovery: "Varies", benefits: ["24/7 availability", "No waiting list", "Calm, expert team"] },
];

export const treatmentById = (id: string) => treatments.find((t) => t.id === id) ?? treatments[0];

export const clinics = [
  { id: "bright", name: "Bright Smile Clinic", photo: P.clinicA, rating: 4.9, reviews: 612, km: 1.2, address: "245 Madison Ave, New York", hours: "Mon–Sat · 8:00 AM – 8:00 PM", open24: false, facilities: ["Digital X-ray", "Sedation", "Parking", "Wi-Fi", "Kids area"], gallery: [P.clinicA, P.clinicB, P.clinicC, P.reception] },
  { id: "pearl", name: "Pearl Dental Studio", photo: P.clinicB, rating: 4.8, reviews: 401, km: 3.1, address: "88 5th Ave, New York", hours: "Mon–Fri · 9:00 AM – 6:00 PM", open24: false, facilities: ["3D Scanner", "Implant lab", "Parking"], gallery: [P.clinicB, P.clinicC, P.reception] },
  { id: "night", name: "CityCare 24h Dental", photo: P.clinicC, rating: 4.7, reviews: 288, km: 2.2, address: "12 W 34th St, New York", hours: "Open 24 hours", open24: true, facilities: ["Emergency chairs", "Digital X-ray", "Pharmacy"], gallery: [P.clinicC, P.clinicA] },
];

export const slots = ["9:00 AM", "9:30 AM", "10:30 AM", "11:00 AM", "1:00 PM", "2:30 PM", "3:30 PM", "4:15 PM"];

export type Appointment = { id: number; dentistId: string; treatment: TreatmentKind; date: string; time: string; mode: "In-Clinic" | "Video"; status: "Upcoming" | "Completed" | "Cancelled"; price: number };

export const initialAppointments: Appointment[] = [
  { id: 1, dentistId: "michael", treatment: "checkup", date: "Mon, Oct 12", time: "10:30 AM", mode: "In-Clinic", status: "Upcoming", price: 60 },
  { id: 2, dentistId: "sarah", treatment: "braces", date: "Fri, Oct 16", time: "2:30 PM", mode: "Video", status: "Upcoming", price: 120 },
  { id: 3, dentistId: "amara", treatment: "whitening", date: "Sep 28", time: "9:30 AM", mode: "In-Clinic", status: "Completed", price: 180 },
  { id: 4, dentistId: "james", treatment: "implants", date: "Sep 10", time: "1:00 PM", mode: "In-Clinic", status: "Completed", price: 220 },
  { id: 5, dentistId: "elena", treatment: "cleaning", date: "Aug 22", time: "4:15 PM", mode: "In-Clinic", status: "Cancelled", price: 90 },
];

export type Msg = { id: number; from: "me" | "them"; text?: string; appt?: boolean; time: string };
export type Thread = { dentistId: string; unread: number; last: string; time: string; messages: Msg[] };

export const initialThreads: Thread[] = [
  { dentistId: "michael", unread: 1, last: "See you on Monday, remember to floss 😊", time: "9:41", messages: [
    { id: 1, from: "them", text: "Hi John! Your checkup is confirmed for Monday.", time: "9:30" },
    { id: 2, from: "me", text: "Thank you Doctor. Should I avoid eating before?", time: "9:34" },
    { id: 3, from: "them", appt: true, time: "9:36" },
    { id: 4, from: "them", text: "See you on Monday, remember to floss 😊", time: "9:41" },
  ] },
  { dentistId: "sarah", unread: 0, last: "Your aligner tray is ready for pickup.", time: "Tue", messages: [{ id: 1, from: "them", text: "Your aligner tray is ready for pickup.", time: "Tue" }] },
  { dentistId: "amara", unread: 0, last: "How are you enjoying the new shade?", time: "Sun", messages: [{ id: 1, from: "them", text: "How are you enjoying the new shade?", time: "Sun" }] },
];

export const records = [
  { id: 1, kind: "X-Ray", title: "Panoramic X-ray", date: "Sep 28, 2026", by: "Dr. Amara Okafor" },
  { id: 2, kind: "Prescription", title: "Amoxicillin 500 mg", date: "Sep 10, 2026", by: "Dr. James Carter" },
  { id: 3, kind: "Treatment plan", title: "Implant — Stage 2", date: "Sep 10, 2026", by: "Dr. James Carter" },
  { id: 4, kind: "Invoice", title: "Whitening session", date: "Sep 28, 2026", by: "$180.00 · Paid" },
  { id: 5, kind: "X-Ray", title: "Bitewing X-ray", date: "Jun 14, 2026", by: "Dr. Michael Lee" },
];

export const notifications = [
  { group: "Today", items: [
    { id: 1, kind: "appt", title: "Appointment Reminder", text: "Checkup with Dr. Lee on Monday, 10:30 AM", time: "2h" },
    { id: 2, kind: "msg", title: "New message", text: "Dr. Michael Lee: See you on Monday!", time: "3h" },
  ] },
  { group: "This Week", items: [
    { id: 3, kind: "promo", title: "Whitening — 20% off", text: "Book this week and save on your next visit.", time: "Tue" },
    { id: 4, kind: "track", title: "Great brushing streak!", text: "You've brushed twice a day for 7 days 🎉", time: "Mon" },
  ] },
  { group: "Earlier", items: [
    { id: 5, kind: "pay", title: "Payment received", text: "$180.00 for Teeth Whitening", time: "Sep 28" },
    { id: 6, kind: "appt", title: "Appointment completed", text: "How was your visit with Dr. Okafor?", time: "Sep 28" },
  ] },
];

export const reviews = [
  { id: 1, name: "Emma W.", rating: 5, text: "So gentle and professional. Best dental experience I've had!", date: "2 weeks ago" },
  { id: 2, name: "Noah T.", rating: 5, text: "Explained every step clearly. The clinic is spotless.", date: "1 month ago" },
  { id: 3, name: "Olivia P.", rating: 4, text: "Quick booking and no waiting. Highly recommend.", date: "2 months ago" },
];

export const onboardingGoals = [
  { id: "checkup", label: "Checkup" },
  { id: "whitening", label: "Whitening" },
  { id: "braces", label: "Braces" },
  { id: "implants", label: "Implants" },
  { id: "pain", label: "Tooth pain" },
  { id: "cleaning", label: "Cleaning" },
  { id: "cosmetic", label: "Cosmetic" },
  { id: "emergency", label: "Emergency" },
] as const;

export const user = { name: "John Doe", email: "john.doe@email.com", member: "Gold Member", photo: P.patient };
