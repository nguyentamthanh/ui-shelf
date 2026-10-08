/** Unsplash photo ids (hotlinked; Photo falls back to a dark gradient if offline). */
export const P = {
  pasta: "1551183053-bf91a1d81141",
  shrimpPasta: "1563379926898-05f4575a45d8",
  steak: "1504674900247-0877df9cc836",
  pancakes: "1567620905732-2d1ec7ab7445",
  blueberryPancakes: "1528207776546-365bb710ee93",
  avocadoToast: "1482049016688-2d3e1b311543",
  eggToast: "1525351484163-7529414344d8",
  avocadoEgg: "1482049016688-2d3e1b311543",
  pizza: "1574071318508-1cdbab80d002",
  burger: "1568901346375-23c9450c58cd",
  burger2: "1586190848861-99aa4a171e90",
  bowl: "1512621776951-a57141f2eefd",
  salmonBowl: "1546069901-ba9599a7e63c",
  parfait: "1488477181946-6428a0291777",
  cake: "1578985545062-69928b1d9587",
  frenchToast: "1484723091739-30a097e8f929",
  ribs: "1544025162-d76694265947",
  salmon: "1467003909585-2f8a72700288",
  chicken: "1598515214211-89d3c73ae83b",
  friedChicken: "1626082927389-6cd097cdc6ec",
  porkChop: "1432139555190-58524dae6a55",
  noodles: "1612929633738-8fe44f7ec841",
  bibimbap: "1590301157890-4810ed352733",
  berryShake: "1553530666-ba11a7da3888",
  smoothies: "1622597467836-f3285f2131b8",
  mangoShakes: "1505252585461-04db1eb84625",
  oreoShake: "1572490122747-3968b75cc699",
  chocoShake: "1563805042-7684c019e1cb",
  donuts: "1551024601-bec78aea704b",
  fruitBowl: "1490474418585-ba9bad8fd0ea",
  tofuStirfry: "1565299507177-b0ac66763828",
  crepes: "1587314168485-3236d6710814",
  /** progress photos (portraits) */
  before: "1507003211169-0a1dd7228f2d",
  after: "1492562080023-ab3db95bfbce",
} as const;

export const photo = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export type Category = "Breakfast" | "Lunch" | "Dinner" | "Snacks" | "Shakes";
export const categories: Category[] = ["Breakfast", "Lunch", "Dinner", "Snacks", "Shakes"];

export type Food = { id: string; name: string; category: Category; kcal: number; protein: number; carbs: number; fat: number; photo: string; dense?: boolean; note: string };

export const foods: Food[] = [
  { id: "pancakes", name: "Blueberry pancakes", category: "Breakfast", kcal: 640, protein: 18, carbs: 92, fat: 22, photo: P.blueberryPancakes, dense: true, note: "Stack of 4 with maple syrup" },
  { id: "egg-toast", name: "Egg & avocado toast", category: "Breakfast", kcal: 520, protein: 24, carbs: 38, fat: 30, photo: P.avocadoEgg, note: "2 slices sourdough, 2 eggs" },
  { id: "fried-egg-toast", name: "Fried egg on toast", category: "Breakfast", kcal: 410, protein: 20, carbs: 34, fat: 21, photo: P.eggToast, note: "Butter toast, 2 fried eggs" },
  { id: "french-toast", name: "Banana french toast", category: "Breakfast", kcal: 710, protein: 22, carbs: 96, fat: 26, photo: P.frenchToast, dense: true, note: "With peanut butter drizzle" },
  { id: "parfait", name: "Greek yogurt parfait", category: "Breakfast", kcal: 380, protein: 28, carbs: 44, fat: 10, photo: P.parfait, note: "Granola, berries, honey" },
  { id: "chicken-rice", name: "Grilled chicken & veg", category: "Lunch", kcal: 620, protein: 52, carbs: 48, fat: 22, photo: P.chicken, note: "Large breast, rice, peas" },
  { id: "salmon-bowl", name: "Salmon power bowl", category: "Lunch", kcal: 740, protein: 44, carbs: 68, fat: 32, photo: P.salmonBowl, dense: true, note: "Rice, avocado, edamame" },
  { id: "bibimbap", name: "Beef bibimbap", category: "Lunch", kcal: 810, protein: 38, carbs: 102, fat: 28, photo: P.bibimbap, dense: true, note: "Egg, rice, sesame oil" },
  { id: "noodles", name: "Peanut noodles", category: "Lunch", kcal: 690, protein: 22, carbs: 94, fat: 26, photo: P.noodles, note: "Wok noodles, peanut sauce" },
  { id: "burger", name: "Double cheeseburger", category: "Dinner", kcal: 980, protein: 56, carbs: 58, fat: 54, photo: P.burger, dense: true, note: "2 patties, cheese, brioche" },
  { id: "steak", name: "Garlic butter steak", category: "Dinner", kcal: 860, protein: 62, carbs: 12, fat: 62, photo: P.steak, dense: true, note: "250 g ribeye with butter" },
  { id: "pasta", name: "Creamy garlic pasta", category: "Dinner", kcal: 840, protein: 28, carbs: 104, fat: 34, photo: P.pasta, dense: true, note: "Big plate with parmesan" },
  { id: "pork-chop", name: "Herb pork chop", category: "Dinner", kcal: 720, protein: 54, carbs: 24, fat: 44, photo: P.porkChop, note: "With roasted potatoes" },
  { id: "pizza", name: "Margherita pizza", category: "Dinner", kcal: 900, protein: 36, carbs: 110, fat: 34, photo: P.pizza, dense: true, note: "Half a 12-inch pie" },
  { id: "donuts", name: "Glazed donuts (2)", category: "Snacks", kcal: 520, protein: 6, carbs: 68, fat: 26, photo: P.donuts, dense: true, note: "Quick calorie boost" },
  { id: "fruit-bowl", name: "Fruit & granola bowl", category: "Snacks", kcal: 340, protein: 9, carbs: 62, fat: 8, photo: P.fruitBowl, note: "Banana, berries, granola" },
  { id: "crepes", name: "Strawberry crepes", category: "Snacks", kcal: 430, protein: 12, carbs: 58, fat: 16, photo: P.crepes, note: "Whipped cream, berries" },
  { id: "fried-chicken", name: "Crispy chicken pieces", category: "Snacks", kcal: 560, protein: 38, carbs: 28, fat: 32, photo: P.friedChicken, note: "3 pieces" },
  { id: "pb-shake", name: "Peanut butter mass shake", category: "Shakes", kcal: 820, protein: 48, carbs: 78, fat: 36, photo: P.chocoShake, dense: true, note: "Oats, banana, whole milk" },
  { id: "oreo-shake", name: "Cookies & cream shake", category: "Shakes", kcal: 760, protein: 34, carbs: 90, fat: 28, photo: P.oreoShake, dense: true, note: "Whey, ice cream, cookies" },
  { id: "berry-shake", name: "Berry protein smoothie", category: "Shakes", kcal: 480, protein: 32, carbs: 62, fat: 11, photo: P.berryShake, note: "Whey, berries, yogurt" },
  { id: "mango-shake", name: "Mango mass gainer", category: "Shakes", kcal: 620, protein: 30, carbs: 88, fat: 14, photo: P.mangoShakes, note: "Mango, oats, milk" },
];

export const foodById = (id: string) => foods.find((f) => f.id === id) ?? foods[0];

export type Meal = { id: number; name: string; kcal: number; protein: number; carbs: number; fat: number; photo: string; time: string };

export const initialMeals: Meal[] = [
  { id: 1, name: "Blueberry pancakes", kcal: 640, protein: 18, carbs: 92, fat: 22, photo: P.blueberryPancakes, time: "8:15 AM" },
  { id: 2, name: "Grilled chicken & veg", kcal: 620, protein: 52, carbs: 48, fat: 22, photo: P.chicken, time: "12:40 PM" },
];

export const initialTasks = [
  { id: 1, label: "Log breakfast", xp: 20, done: true },
  { id: 2, label: "Log lunch", xp: 20, done: true },
  { id: 3, label: "Drink a protein shake", xp: 30, done: false },
  { id: 4, label: "Drink 3 L of water", xp: 15, done: false },
  { id: 5, label: "Hit your calorie target", xp: 50, done: false },
];

/** Scan results the fake AI can "recognise". */
export const scanResults: Food[] = [foods.find((f) => f.id === "pasta")!, foods.find((f) => f.id === "burger")!, foods.find((f) => f.id === "salmon-bowl")!, foods.find((f) => f.id === "steak")!];

export const weightHistory = {
  "7d": [60.4, 60.6, 60.5, 60.9, 61.1, 61.0, 61.4],
  "30d": [58.9, 59.1, 59.4, 59.3, 59.8, 60.0, 60.1, 60.3, 60.2, 60.6, 60.9, 61.0, 61.4],
  "90d": [56.8, 57.1, 57.5, 57.9, 58.2, 58.4, 58.9, 59.3, 59.8, 60.1, 60.6, 61.0, 61.4],
} as const;

export const weekCalories = [
  { d: "Mon", v: 2780 },
  { d: "Tue", v: 2910 },
  { d: "Wed", v: 2450 },
  { d: "Thu", v: 3020 },
  { d: "Fri", v: 2860 },
  { d: "Sat", v: 2300 },
  { d: "Sun", v: 1260 },
];

export type Plan = { gender: "Male" | "Female"; height: number; weight: number; goal: number; activity: number; experience: string; goalType: string; kcal: number; protein: number };

export const activityLevels = [
  { label: "Light", desc: "Desk job, light movement", mult: 1.375 },
  { label: "Moderate", desc: "On your feet, 3–4 workouts a week", mult: 1.55 },
  { label: "Active", desc: "Physical job, 5+ workouts a week", mult: 1.725 },
  { label: "Sedentary", desc: "Mostly sitting", mult: 1.2 },
];

export const goalTypes = [
  { label: "Lean bulk", desc: "Slow & clean · +300 kcal", surplus: 300 },
  { label: "Fast gain", desc: "Faster scale gain · +500 kcal", surplus: 500 },
  { label: "Recomp", desc: "Build muscle, minimal fat · +150 kcal", surplus: 150 },
];

/** Mifflin-St Jeor (age fixed at 24 for the demo) × activity + goal surplus. */
export function computePlan(p: Omit<Plan, "kcal" | "protein">): Plan {
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * 24 + (p.gender === "Male" ? 5 : -161);
  const surplus = goalTypes.find((g) => g.label === p.goalType)?.surplus ?? 300;
  const kcal = Math.round((bmr * p.activity + surplus) / 10) * 10;
  const protein = Math.round((p.weight * 1.8) / 5) * 5;
  return { ...p, kcal, protein };
}

export const defaultPlan: Plan = { gender: "Male", height: 178, weight: 61, goal: 70, activity: 1.55, experience: "Beginner", goalType: "Lean bulk", kcal: 2800, protein: 140 };

export const notificationsConcepts = [
  { app: "Bulky AI", title: "You still need 700 calories to hit your daily goal!", body: "A peanut-butter shake gets you 40% of the way there.", time: "now", emoji: "🔥" },
  { app: "Bulky AI", title: "Day 14 completed", body: "You're building unstoppable habits. Keep the streak alive.", time: "9m ago", emoji: "🏆" },
  { app: "Bulky AI", title: "Time for your protein shake!", body: "Keep that gain on track — log it in 5 seconds.", time: "1h ago", emoji: "🥤" },
  { app: "Bulky AI", title: "Don't forget to log your dinner!", body: "You're so close to today's target.", time: "3h ago", emoji: "🍽️" },
];