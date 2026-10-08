/** Unsplash photo ids (hotlinked; Photo component falls back to a gradient if offline). */
export const P = {
  lakeBraies: "1501785888041-af3ef285b470",
  sunsetBeach: "1507525428034-b723cf961d3e",
  baliTemple: "1537996194471-e657df975ab4",
  baliUlunDanu: "1544644181-1484b3fdfc62",
  uluwatu: "1518548419970-58e3b4079ab2",
  riceTerrace: "1555400038-63f5ba517a47",
  nusaPenida: "1539367628448-4bc5c9d171c8",
  baliGate: "1537953773345-d172ccf13cf1",
  baliRiver: "1552733407-5d5c46c3bb3b",
  baliAerial: "1559628233-100c798642d4",
  santorini: "1613395877344-13d4a8e0d49e",
  santoriniTown: "1570077188670-e3a8d69ac5ff",
  santoriniStairs: "1533105079780-92b9be482077",
  swissAlps: "1491555103944-7c647fd857e6",
  alpsValley: "1464822759023-fed622ff2c3b",
  kyoto: "1493976040374-85c8e12f0c0e",
  tokyoNight: "1528360983277-13d401cdc186",
  tokyoCity: "1513407030348-c983a97b98d8",
  tokyoStreet: "1540959733332-eab4deabeeaf",
  paris: "1502602898657-3e91760cbb34",
  parisBridge: "1499856871958-5b9627545d1a",
  icelandCanyon: "1504893524553-b855bce32c67",
  aurora: "1531366936337-7c912a4589a7",
  boatLake: "1476514525535-07fb3b4ae5f1",
  fjordDock: "1508672019048-805c876b67e2",
  lofoten: "1527004013197-933c4bb611b3",
  roadTrip: "1500530855697-b586d89ba3ee",
  cappadocia: "1530789253388-582c481c54b0",
  palmBeach: "1519046904884-53103b34b206",
  tropicalCove: "1509233725247-49e657c54213",
  maldives: "1512100356356-de1b84283e18",
  turquoise: "1506929562872-bb421503ef21",
  waves: "1505228395891-9a51e7e86bf6",
  cinqueTerre: "1516483638261-f4dbaf036963",
  italyStreet: "1515859005217-8a1f08870f59",
  venice: "1523906834658-6e24ef2386f9",
  rome: "1552832230-c0197dd311b5",
  amsterdam: "1534351590666-13e3e96b5017",
  savanna: "1547471080-7cc2caa01a7e",
  restaurant: "1517248135467-4c7edcad34c4",
  fineDining: "1414235077428-338989a2e8c0",
  food: "1504674900247-0877df9cc836",
  seaCafe: "1559339352-11d035aa65de",
  resortPool: "1520250497591-112f2f40a3f4",
  villa: "1566073771259-6a8506099945",
  hotel: "1542314831-068cd1dbfeeb",
  hotelNight: "1571896349842-33c89424de2d",
  palmHotel: "1551882547-ff40c63fe5fa",
  backpacker: "1503220317375-aaad61436b1b",
  alleyWalker: "1527631746610-bca00a040d60",
  planning: "1488646953014-85cb44e25828",
  flight: "1530521954074-e64f6810b32d",
  emma: "1494790108377-be9c29b29330",
} as const;

export const photo = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export type Destination = {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  reviews: string;
  budget: string;
  days: number;
  tag: string;
};

export const destinations: Destination[] = [
  { id: "santorini", name: "Santorini", country: "Greece", image: P.santorini, rating: 4.9, reviews: "3.1k", budget: "$2,400", days: 5, tag: "Luxury" },
  { id: "bali", name: "Bali", country: "Indonesia", image: P.baliTemple, rating: 4.8, reviews: "2.3k", budget: "$1,800", days: 7, tag: "Nature" },
  { id: "swiss", name: "Swiss Alps", country: "Switzerland", image: P.swissAlps, rating: 4.9, reviews: "1.8k", budget: "$3,200", days: 6, tag: "Adventure" },
  { id: "kyoto", name: "Kyoto", country: "Japan", image: P.kyoto, rating: 4.8, reviews: "2.7k", budget: "$2,100", days: 5, tag: "Culture" },
  { id: "iceland", name: "Iceland", country: "Nordics", image: P.icelandCanyon, rating: 4.7, reviews: "1.2k", budget: "$2,900", days: 8, tag: "Road trip" },
  { id: "amalfi", name: "Cinque Terre", country: "Italy", image: P.cinqueTerre, rating: 4.8, reviews: "1.9k", budget: "$2,200", days: 4, tag: "Food" },
  { id: "maldives", name: "Maldives", country: "Indian Ocean", image: P.maldives, rating: 4.9, reviews: "2.0k", budget: "$4,500", days: 6, tag: "Beach" },
  { id: "paris", name: "Paris", country: "France", image: P.paris, rating: 4.7, reviews: "5.4k", budget: "$2,600", days: 4, tag: "City" },
];

export const destById = (id: string) => destinations.find((d) => d.id === id) ?? destinations[1];

export const categories = ["Beach", "City", "Mountains", "Road Trips", "Luxury", "Food"];

export const tripStyles = ["Adventure", "Luxury", "Budget", "Nature", "Food", "Culture", "Beach", "Solo", "Family"];

export type PlaceType = "Attractions" | "Restaurants" | "Cafes" | "Hidden gems" | "Shopping" | "Nightlife";

export type Place = {
  id: number;
  name: string;
  area: string;
  type: PlaceType;
  rating: number;
  image: string;
  price: string;
};

export const places: Place[] = [
  { id: 1, name: "Tegallalang Rice Terrace", area: "Ubud, Bali", type: "Attractions", rating: 4.8, image: P.riceTerrace, price: "$" },
  { id: 2, name: "Uluwatu Temple", area: "Uluwatu, Bali", type: "Attractions", rating: 4.9, image: P.uluwatu, price: "$" },
  { id: 3, name: "Nusa Penida Island", area: "Nusa Penida, Bali", type: "Hidden gems", rating: 4.9, image: P.nusaPenida, price: "$$" },
  { id: 4, name: "Seminyak Beach", area: "Seminyak, Bali", type: "Attractions", rating: 4.7, image: P.palmBeach, price: "Free" },
  { id: 5, name: "Locavore NXT", area: "Ubud, Bali", type: "Restaurants", rating: 4.9, image: P.fineDining, price: "$$$" },
  { id: 6, name: "La Plancha Beach Club", area: "Seminyak, Bali", type: "Nightlife", rating: 4.6, image: P.seaCafe, price: "$$" },
  { id: 7, name: "Revolver Espresso", area: "Seminyak, Bali", type: "Cafes", rating: 4.7, image: P.restaurant, price: "$" },
  { id: 8, name: "Tukad Cepung Waterfall", area: "Bangli, Bali", type: "Hidden gems", rating: 4.8, image: P.baliRiver, price: "$" },
  { id: 9, name: "Ubud Art Market", area: "Ubud, Bali", type: "Shopping", rating: 4.5, image: P.baliGate, price: "$" },
  { id: 10, name: "Warung Babi Guling", area: "Ubud, Bali", type: "Restaurants", rating: 4.6, image: P.food, price: "$" },
];

export type Activity = {
  id: number;
  slot: "Morning" | "Afternoon" | "Evening";
  title: string;
  place: string;
  time: string;
  image: string;
  transport?: string;
};

export type Day = { day: number; title: string; date: string; activities: Activity[] };

export const itinerary: Day[] = [
  {
    day: 1,
    title: "Arrival in Bali",
    date: "Tue, May 20",
    activities: [
      { id: 1, slot: "Morning", title: "Arrive at Ngurah Rai Airport", place: "Denpasar", time: "09:30", image: P.flight, transport: "Private transfer · 45 min" },
      { id: 2, slot: "Afternoon", title: "Check in & pool time", place: "Seminyak villa", time: "13:00", image: P.villa },
      { id: 3, slot: "Evening", title: "Welcome dinner", place: "La Plancha Beach Club", time: "18:30", image: P.seaCafe, transport: "Walk · 8 min" },
    ],
  },
  {
    day: 2,
    title: "Ubud Exploration",
    date: "Wed, May 21",
    activities: [
      { id: 4, slot: "Morning", title: "Tegallalang Rice Terrace", place: "Ubud", time: "08:00", image: P.riceTerrace, transport: "Scooter · 1 h 10 min" },
      { id: 5, slot: "Afternoon", title: "Monkey Forest & Art Market", place: "Ubud center", time: "13:30", image: P.baliGate },
      { id: 6, slot: "Evening", title: "Tasting menu", place: "Locavore NXT", time: "19:00", image: P.fineDining },
    ],
  },
  {
    day: 3,
    title: "Island Hopping",
    date: "Thu, May 22",
    activities: [
      { id: 7, slot: "Morning", title: "Fast boat to Nusa Penida", place: "Sanur harbour", time: "07:30", image: P.turquoise, transport: "Fast boat · 40 min" },
      { id: 8, slot: "Afternoon", title: "Kelingking Beach viewpoint", place: "Nusa Penida", time: "11:00", image: P.nusaPenida },
      { id: 9, slot: "Evening", title: "Sunset at Uluwatu Temple", place: "Uluwatu", time: "17:45", image: P.uluwatu, transport: "Car · 1 h" },
    ],
  },
];

export type ExpenseCat = { name: string; spent: number; budget: number; color: string };
export type Expense = { title: string; cat: string; date: string; amount: number; image: string };

export const budget = {
  total: 2500,
  spent: 1800,
  categories: [
    { name: "Accommodation", spent: 720, budget: 1000, color: "#3A86FF" },
    { name: "Food & Drinks", spent: 384, budget: 600, color: "#FF8A3D" },
    { name: "Transportation", spent: 240, budget: 400, color: "#14B8A6" },
    { name: "Activities", spent: 280, budget: 300, color: "#8B5CF6" },
    { name: "Shopping", spent: 176, budget: 200, color: "#F43F5E" },
  ] as ExpenseCat[],
  recent: [
    { title: "Beach Club Dinner", cat: "Food & Drinks", date: "May 20", amount: 45, image: P.seaCafe },
    { title: "Fast boat tickets", cat: "Transportation", date: "May 22", amount: 60, image: P.turquoise },
    { title: "Seminyak Villa (3 nights)", cat: "Accommodation", date: "May 20", amount: 540, image: P.villa },
    { title: "Batik scarf", cat: "Shopping", date: "May 21", amount: 28, image: P.baliGate },
  ] as Expense[],
};

export const memories = [
  { date: "May 24", place: "Bali, Indonesia", note: "Sunrise over the rice fields — worth the 5am alarm.", photos: [P.riceTerrace, P.baliTemple, P.nusaPenida] },
  { date: "May 22", place: "Nusa Penida", note: "The water really is that blue.", photos: [P.turquoise, P.tropicalCove, P.uluwatu] },
  { date: "Mar 30", place: "Santorini, Greece", note: "Blue domes and the slowest sunsets.", photos: [P.santorini, P.santoriniStairs, P.santoriniTown] },
  { date: "Jan 12", place: "Kyoto, Japan", note: "Lantern-lit streets after the rain.", photos: [P.kyoto, P.tokyoNight] },
];

export type TripStatus = "Dream Trips" | "Upcoming" | "Completed" | "Favorites";

export const savedTrips: { id: string; title: string; image: string; dates: string; status: TripStatus; people: number }[] = [
  { id: "bali", title: "Bali Adventure", image: P.baliTemple, dates: "May 20 – 27", status: "Upcoming", people: 2 },
  { id: "swiss", title: "Swiss Alps Escape", image: P.swissAlps, dates: "Dec 12 – 18", status: "Upcoming", people: 4 },
  { id: "maldives", title: "Maldives Honeymoon", image: P.maldives, dates: "Someday", status: "Dream Trips", people: 2 },
  { id: "iceland", title: "Iceland Ring Road", image: P.icelandCanyon, dates: "Someday", status: "Dream Trips", people: 3 },
  { id: "santorini", title: "Santorini Sunsets", image: P.santorini, dates: "Mar 26 – 31", status: "Completed", people: 2 },
  { id: "kyoto", title: "Kyoto in Winter", image: P.kyoto, dates: "Jan 8 – 13", status: "Completed", people: 1 },
];

export const user = {
  name: "Emma Johnson",
  handle: "@emmaexplores",
  bio: "Wanderer · Dreamer · Explorer",
  avatar: P.emma,
  stats: { trips: 24, countries: 18, saved: 56, followers: "1.2k", following: 312 },
};
