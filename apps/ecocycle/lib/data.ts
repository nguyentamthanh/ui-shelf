import {
  Cylinder,
  FileText,
  Leaf,
  Milk,
  Monitor,
  Wine,
  type LucideIcon,
} from "lucide-react";

export type CategoryId =
  | "organic"
  | "plastic"
  | "paper"
  | "glass"
  | "metal"
  | "ewaste";

export type Category = {
  id: CategoryId;
  name: string;
  desc: string;
  icon: LucideIcon;
  /** solid accent color */
  color: string;
  /** pastel background */
  soft: string;
  examples: string[];
  dos: string[];
  donts: string[];
};

export const categories: Category[] = [
  {
    id: "organic",
    name: "Organic",
    desc: "Food waste, garden waste",
    icon: Leaf,
    color: "#43a047",
    soft: "#e8f5e9",
    examples: ["Fruit & vegetable peels", "Leftover food", "Leaves & grass", "Coffee grounds"],
    dos: ["Drain liquids before disposal", "Use compostable bags"],
    donts: ["Plastic bags", "Meat bones in large amounts"],
  },
  {
    id: "plastic",
    name: "Plastic",
    desc: "Bottles, packaging, plastic bags",
    icon: Milk,
    color: "#1e88e5",
    soft: "#e3f2fd",
    examples: ["PET bottles", "Food containers", "Plastic bags", "Shampoo bottles"],
    dos: ["Rinse containers", "Flatten bottles to save space"],
    donts: ["Containers with food residue", "Styrofoam mixed in"],
  },
  {
    id: "paper",
    name: "Paper",
    desc: "Paper, cardboard, cartons",
    icon: FileText,
    color: "#f9a825",
    soft: "#fff8e1",
    examples: ["Newspapers", "Cardboard boxes", "Office paper", "Milk cartons"],
    dos: ["Keep it dry", "Flatten cardboard boxes"],
    donts: ["Greasy pizza boxes", "Tissues & napkins"],
  },
  {
    id: "glass",
    name: "Glass",
    desc: "Glass bottles, jars, broken glass",
    icon: Wine,
    color: "#8e24aa",
    soft: "#f3e5f5",
    examples: ["Beverage bottles", "Jam jars", "Sauce jars"],
    dos: ["Remove lids", "Wrap broken glass safely"],
    donts: ["Mirrors & window glass", "Light bulbs"],
  },
  {
    id: "metal",
    name: "Metal",
    desc: "Cans, metal packaging, foil",
    icon: Cylinder,
    color: "#546e7a",
    soft: "#eceff1",
    examples: ["Soda cans", "Food tins", "Aluminium foil", "Bottle caps"],
    dos: ["Rinse cans", "Crush cans if possible"],
    donts: ["Pressurised gas cans", "Paint cans with residue"],
  },
  {
    id: "ewaste",
    name: "E-Waste",
    desc: "Electronic devices, batteries",
    icon: Monitor,
    color: "#e53935",
    soft: "#ffebee",
    examples: ["Old phones", "Batteries", "Chargers & cables", "Small appliances"],
    dos: ["Tape battery terminals", "Wipe personal data first"],
    donts: ["Throwing in regular bins", "Broken leaking batteries in bags"],
  },
];

export const categoryById = (id: CategoryId) =>
  categories.find((c) => c.id === id)!;

export type HistoryItem = {
  id: number;
  category: CategoryId;
  weight: number;
  date: string;
  time: string;
  type: "pickup" | "dropoff";
};

export const historyItems: HistoryItem[] = [
  { id: 1, category: "plastic", weight: 2.5, date: "24 Sep 2026", time: "08:00 AM", type: "pickup" },
  { id: 2, category: "organic", weight: 1.8, date: "20 Sep 2026", time: "09:15 AM", type: "pickup" },
  { id: 3, category: "paper", weight: 3.2, date: "15 Sep 2026", time: "10:30 AM", type: "dropoff" },
  { id: 4, category: "glass", weight: 1.1, date: "10 Sep 2026", time: "02:45 PM", type: "pickup" },
  { id: 5, category: "metal", weight: 2.0, date: "5 Sep 2026", time: "11:20 AM", type: "dropoff" },
  { id: 6, category: "ewaste", weight: 0.6, date: "1 Sep 2026", time: "04:10 PM", type: "dropoff" },
  { id: 7, category: "plastic", weight: 1.4, date: "27 Aug 2026", time: "08:30 AM", type: "pickup" },
];

export type LocationType = "recycling" | "tps" | "ewaste";

export type DropLocation = {
  id: number;
  name: string;
  type: LocationType;
  distance: string;
  minutes: number;
  address: string;
  hours: string;
  /** position in the 400x400 fake map */
  x: number;
  y: number;
};

export const locationTypeLabel: Record<LocationType, string> = {
  recycling: "Recycling Center",
  tps: "TPS",
  ewaste: "E-Waste",
};

export const locations: DropLocation[] = [
  { id: 1, name: "Recycling Center Melati", type: "recycling", distance: "1.2 km", minutes: 5, address: "Jl. Melati No. 45, Jakarta Selatan", hours: "07:00 - 17:00", x: 250, y: 255 },
  { id: 2, name: "TPS Kebayoran", type: "tps", distance: "0.8 km", minutes: 3, address: "Jl. Kebayoran Lama No. 12", hours: "06:00 - 18:00", x: 120, y: 120 },
  { id: 3, name: "Bank Sampah Hijau", type: "recycling", distance: "2.1 km", minutes: 8, address: "Jl. Kenanga No. 8, Jakarta Selatan", hours: "08:00 - 16:00", x: 300, y: 90 },
  { id: 4, name: "E-Waste Drop Point Blok M", type: "ewaste", distance: "2.6 km", minutes: 10, address: "Blok M Square, Lt. Dasar", hours: "10:00 - 21:00", x: 85, y: 285 },
  { id: 5, name: "TPS Cilandak", type: "tps", distance: "3.0 km", minutes: 12, address: "Jl. Cilandak KKO No. 3", hours: "06:00 - 18:00", x: 350, y: 210 },
];

export const user = {
  name: "Ahmad Fauzi",
  firstName: "Ahmad",
  email: "ahmadfauzi@email.com",
  address: "Jl. Melati No. 12, Jakarta Selatan",
  points: 320,
};

export const timeSlots = ["08:00 - 10:00", "10:00 - 12:00", "13:00 - 15:00", "15:00 - 17:00"];
