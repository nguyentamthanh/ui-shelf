/** Unsplash photo ids (hotlinked; Photo component falls back to a warm gradient if offline). */
export const P = {
  creamyPasta: "1551183053-bf91a1d81141",
  shrimpPasta: "1563379926898-05f4575a45d8",
  penne: "1621996346565-e3dbc646d9a9",
  fusilli: "1608897013039-887f21d8c804",
  pastaSalad: "1473093295043-cdd812d0e601",
  salmon: "1467003909585-2f8a72700288",
  salmonFillet: "1519708227418-c8fd9a32b7a2",
  chocoCake: "1578985545062-69928b1d9587",
  berryCake: "1565958011703-44f9829ba187",
  cupcakes: "1563729784474-d77dbb933a9e",
  avocadoToast: "1482049016688-2d3e1b311543",
  pizza: "1574071318508-1cdbab80d002",
  pizzaBoard: "1565299624946-b28f40a0ae38",
  buddhaBowl: "1512621776951-a57141f2eefd",
  saladBowl: "1546069901-ba9599a7e63c",
  healthyBowl: "1490645935967-10de6ba17061",
  grainBowl: "1547592180-85f173990554",
  salad: "1505253716362-afaea1d3d1af",
  darkSalad: "1540189549336-e6e99c3679fe",
  pancakes: "1567620905732-2d1ec7ab7445",
  blueberryPancakes: "1528207776546-365bb710ee93",
  frenchToast: "1484723091739-30a097e8f929",
  steak: "1504674900247-0877df9cc836",
  ribs: "1544025162-d76694265947",
  grill: "1555939594-58d7cb561ad1",
  burger: "1586190848861-99aa4a171e90",
  parfait: "1488477181946-6428a0291777",
  fineDining: "1414235077428-338989a2e8c0",
  eggsPasta: "1515003197210-e0cd71810b5f",
  ingredients: "1606787366850-de6330128bfc",
  cookingCouple: "1556909114-f6e7ad7d3136",
  cookbook: "1542010589005-d1eacc3918f2",
  kitchenTablet: "1495521821757-a1efb6729352",
  emma: "1494790108377-be9c29b29330",
  man: "1500648767791-00dcc994a43e",
  woman: "1438761681033-6461ffad8d80",
} as const;

export const photo = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export type Creator = { id: string; name: string; avatar: string; handle: string };

export const creators: Creator[] = [
  { id: "sarah", name: "Sarah Kim", avatar: P.woman, handle: "@sarahcooks" },
  { id: "alex", name: "Alex Chen", avatar: P.man, handle: "@alexchen" },
  { id: "emma", name: "Emma Johnson", avatar: P.emma, handle: "@emmaeats" },
];

export const creatorById = (id: string) => creators.find((c) => c.id === id) ?? creators[0];

export type Category = "Breakfast" | "Lunch" | "Dinner" | "Snacks" | "Desserts" | "Drinks";

export const categories: { name: Category; emoji: string }[] = [
  { name: "Breakfast", emoji: "🥞" },
  { name: "Lunch", emoji: "🥗" },
  { name: "Dinner", emoji: "🍝" },
  { name: "Snacks", emoji: "🥑" },
  { name: "Desserts", emoji: "🍰" },
  { name: "Drinks", emoji: "🍹" },
];

export type Ingredient = { amount: number; unit: string; item: string; group: "Produce" | "Dairy" | "Pantry" | "Protein" };
export type Step = { text: string; image?: string; timerMin?: number };

export type Recipe = {
  id: string;
  title: string;
  creator: string;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  time: number;
  servings: number;
  kcal: number;
  difficulty: "Easy" | "Medium" | "Hard";
  category: Category;
  cuisine: string;
  diet: string[];
  ingredients: Ingredient[];
  steps: Step[];
};

export const recipes: Recipe[] = [
  {
    id: "garlic-pasta",
    title: "Creamy Garlic Pasta",
    creator: "sarah",
    image: P.creamyPasta,
    images: [P.creamyPasta, P.eggsPasta, P.ingredients],
    rating: 4.8,
    reviews: 128,
    time: 25,
    servings: 4,
    kcal: 520,
    difficulty: "Easy",
    category: "Dinner",
    cuisine: "Italian",
    diet: ["Vegetarian"],
    ingredients: [
      { amount: 12, unit: "oz", item: "Tagliatelle", group: "Pantry" },
      { amount: 2, unit: "tbsp", item: "Olive oil", group: "Pantry" },
      { amount: 4, unit: "cloves", item: "Garlic, minced", group: "Produce" },
      { amount: 1, unit: "cup", item: "Heavy cream", group: "Dairy" },
      { amount: 0.5, unit: "cup", item: "Parmesan, grated", group: "Dairy" },
      { amount: 1, unit: "handful", item: "Fresh parsley", group: "Produce" },
    ],
    steps: [
      { text: "Bring a large pot of salted water to a boil and cook the pasta until al dente.", timerMin: 10, image: P.eggsPasta },
      { text: "Heat olive oil in a large pan over medium heat. Add garlic and sauté until fragrant.", timerMin: 1, image: P.ingredients },
      { text: "Pour in the cream, bring to a gentle simmer and stir in the parmesan until silky.", timerMin: 3 },
      { text: "Toss the drained pasta in the sauce with a splash of pasta water.", image: P.creamyPasta },
      { text: "Finish with parsley, black pepper and extra parmesan. Serve immediately." },
    ],
  },
  {
    id: "lemon-salmon",
    title: "Lemon Herb Salmon",
    creator: "alex",
    image: P.salmon,
    images: [P.salmon, P.salmonFillet],
    rating: 4.9,
    reviews: 214,
    time: 25,
    servings: 2,
    kcal: 410,
    difficulty: "Easy",
    category: "Dinner",
    cuisine: "Mediterranean",
    diet: ["Gluten-free", "Keto"],
    ingredients: [
      { amount: 2, unit: "", item: "Salmon fillets", group: "Protein" },
      { amount: 1, unit: "", item: "Lemon", group: "Produce" },
      { amount: 2, unit: "tbsp", item: "Butter", group: "Dairy" },
      { amount: 2, unit: "cloves", item: "Garlic", group: "Produce" },
      { amount: 1, unit: "tbsp", item: "Dill & thyme", group: "Produce" },
    ],
    steps: [
      { text: "Pat the salmon dry and season generously with salt and pepper.", image: P.salmonFillet },
      { text: "Sear skin-side down in a hot pan until crisp.", timerMin: 5 },
      { text: "Flip, add butter, garlic and herbs; baste for a few minutes.", timerMin: 3 },
      { text: "Squeeze over lemon and rest for a minute before serving.", timerMin: 1, image: P.salmon },
    ],
  },
  {
    id: "lava-cake",
    title: "Chocolate Lava Cake",
    creator: "sarah",
    image: P.chocoCake,
    images: [P.chocoCake, P.cupcakes],
    rating: 4.9,
    reviews: 342,
    time: 30,
    servings: 6,
    kcal: 460,
    difficulty: "Medium",
    category: "Desserts",
    cuisine: "French",
    diet: ["Vegetarian"],
    ingredients: [
      { amount: 6, unit: "oz", item: "Dark chocolate", group: "Pantry" },
      { amount: 0.5, unit: "cup", item: "Butter", group: "Dairy" },
      { amount: 3, unit: "", item: "Eggs", group: "Dairy" },
      { amount: 0.25, unit: "cup", item: "Sugar", group: "Pantry" },
      { amount: 2, unit: "tbsp", item: "Flour", group: "Pantry" },
    ],
    steps: [
      { text: "Melt chocolate and butter together until smooth.", timerMin: 2 },
      { text: "Whisk eggs and sugar until pale, then fold in the chocolate and flour." },
      { text: "Divide into buttered ramekins and bake at 220°C.", timerMin: 12, image: P.chocoCake },
      { text: "Rest 1 minute, invert onto plates and serve warm.", timerMin: 1 },
    ],
  },
  {
    id: "avocado-toast",
    title: "Avocado Egg Toast",
    creator: "emma",
    image: P.avocadoToast,
    images: [P.avocadoToast],
    rating: 4.7,
    reviews: 96,
    time: 10,
    servings: 1,
    kcal: 340,
    difficulty: "Easy",
    category: "Breakfast",
    cuisine: "American",
    diet: ["Vegetarian"],
    ingredients: [
      { amount: 2, unit: "slices", item: "Sourdough", group: "Pantry" },
      { amount: 1, unit: "", item: "Ripe avocado", group: "Produce" },
      { amount: 2, unit: "", item: "Eggs", group: "Dairy" },
      { amount: 1, unit: "pinch", item: "Chili flakes", group: "Pantry" },
    ],
    steps: [
      { text: "Toast the sourdough until golden." , timerMin: 2},
      { text: "Soft-boil the eggs.", timerMin: 6 },
      { text: "Mash avocado with salt and lemon, spread on toast, top with halved eggs and chili.", image: P.avocadoToast },
    ],
  },
  {
    id: "margherita",
    title: "Margherita Pizza",
    creator: "alex",
    image: P.pizza,
    images: [P.pizza, P.pizzaBoard],
    rating: 4.8,
    reviews: 187,
    time: 45,
    servings: 2,
    kcal: 680,
    difficulty: "Medium",
    category: "Dinner",
    cuisine: "Italian",
    diet: ["Vegetarian"],
    ingredients: [
      { amount: 1, unit: "ball", item: "Pizza dough", group: "Pantry" },
      { amount: 0.5, unit: "cup", item: "Tomato sauce", group: "Pantry" },
      { amount: 4, unit: "oz", item: "Fresh mozzarella", group: "Dairy" },
      { amount: 1, unit: "handful", item: "Basil", group: "Produce" },
    ],
    steps: [
      { text: "Preheat the oven with a pizza stone as hot as it goes.", timerMin: 30 },
      { text: "Stretch the dough, spread sauce and tear over the mozzarella.", image: P.pizzaBoard },
      { text: "Bake until blistered and bubbling.", timerMin: 8 },
      { text: "Top with fresh basil and a drizzle of olive oil.", image: P.pizza },
    ],
  },
  {
    id: "buddha-bowl",
    title: "Rainbow Buddha Bowl",
    creator: "emma",
    image: P.buddhaBowl,
    images: [P.buddhaBowl, P.grainBowl, P.healthyBowl],
    rating: 4.6,
    reviews: 74,
    time: 20,
    servings: 2,
    kcal: 320,
    difficulty: "Easy",
    category: "Lunch",
    cuisine: "Asian",
    diet: ["Vegan", "Gluten-free"],
    ingredients: [
      { amount: 1, unit: "cup", item: "Quinoa", group: "Pantry" },
      { amount: 1, unit: "can", item: "Chickpeas", group: "Pantry" },
      { amount: 1, unit: "", item: "Avocado", group: "Produce" },
      { amount: 2, unit: "cups", item: "Mixed greens", group: "Produce" },
      { amount: 2, unit: "tbsp", item: "Tahini", group: "Pantry" },
    ],
    steps: [
      { text: "Rinse and cook the quinoa.", timerMin: 15 },
      { text: "Roast the chickpeas with paprika until crunchy.", timerMin: 15 },
      { text: "Arrange everything in bowls and drizzle with lemon-tahini.", image: P.buddhaBowl },
    ],
  },
  {
    id: "pancakes",
    title: "Fluffy Blueberry Pancakes",
    creator: "sarah",
    image: P.blueberryPancakes,
    images: [P.blueberryPancakes, P.pancakes],
    rating: 4.7,
    reviews: 158,
    time: 20,
    servings: 4,
    kcal: 390,
    difficulty: "Easy",
    category: "Breakfast",
    cuisine: "American",
    diet: ["Vegetarian"],
    ingredients: [
      { amount: 1.5, unit: "cups", item: "Flour", group: "Pantry" },
      { amount: 1.25, unit: "cups", item: "Milk", group: "Dairy" },
      { amount: 1, unit: "", item: "Egg", group: "Dairy" },
      { amount: 1, unit: "cup", item: "Blueberries", group: "Produce" },
      { amount: 2, unit: "tbsp", item: "Maple syrup", group: "Pantry" },
    ],
    steps: [
      { text: "Whisk dry ingredients, then stir in milk and egg until just combined." },
      { text: "Rest the batter.", timerMin: 5 },
      { text: "Cook ladlefuls on a buttered pan, dotting with blueberries; flip when bubbles form.", timerMin: 3, image: P.pancakes },
      { text: "Stack, drizzle with maple syrup and serve.", image: P.blueberryPancakes },
    ],
  },
  {
    id: "steak",
    title: "Garlic Butter Steak",
    creator: "alex",
    image: P.steak,
    images: [P.steak, P.grill],
    rating: 4.8,
    reviews: 132,
    time: 35,
    servings: 2,
    kcal: 610,
    difficulty: "Hard",
    category: "Dinner",
    cuisine: "American",
    diet: ["Keto", "Gluten-free"],
    ingredients: [
      { amount: 2, unit: "", item: "Ribeye steaks", group: "Protein" },
      { amount: 3, unit: "tbsp", item: "Butter", group: "Dairy" },
      { amount: 4, unit: "cloves", item: "Garlic", group: "Produce" },
      { amount: 2, unit: "sprigs", item: "Rosemary", group: "Produce" },
    ],
    steps: [
      { text: "Bring steaks to room temperature and season well.", timerMin: 20 },
      { text: "Sear in a smoking-hot cast iron pan.", timerMin: 3, image: P.grill },
      { text: "Flip, add butter, garlic and rosemary and baste.", timerMin: 3 },
      { text: "Rest before slicing against the grain.", timerMin: 5, image: P.steak },
    ],
  },
  {
    id: "berry-parfait",
    title: "Berry Yogurt Parfait",
    creator: "emma",
    image: P.parfait,
    images: [P.parfait],
    rating: 4.5,
    reviews: 51,
    time: 5,
    servings: 2,
    kcal: 220,
    difficulty: "Easy",
    category: "Snacks",
    cuisine: "American",
    diet: ["Vegetarian", "Gluten-free"],
    ingredients: [
      { amount: 1, unit: "cup", item: "Greek yogurt", group: "Dairy" },
      { amount: 1, unit: "cup", item: "Strawberries", group: "Produce" },
      { amount: 0.5, unit: "cup", item: "Granola", group: "Pantry" },
    ],
    steps: [{ text: "Layer yogurt, berries and granola in glasses. Serve chilled.", image: P.parfait }],
  },
];

export const recipeById = (id: string) => recipes.find((r) => r.id === id) ?? recipes[0];

export const cuisines = [
  { name: "Italian", image: P.penne },
  { name: "Asian", image: P.buddhaBowl },
  { name: "Mexican", image: P.grainBowl },
  { name: "Mediterranean", image: P.salmon },
  { name: "Indian", image: P.healthyBowl },
  { name: "French", image: P.chocoCake },
];

export type ShoppingItem = { id: number; item: string; qty: string; group: "Produce" | "Dairy" | "Pantry"; checked: boolean };

export const shoppingList: ShoppingItem[] = [
  { id: 1, item: "Garlic", qty: "1 bulb", group: "Produce", checked: true },
  { id: 2, item: "Spinach", qty: "1 bunch", group: "Produce", checked: false },
  { id: 3, item: "Lemons", qty: "3", group: "Produce", checked: false },
  { id: 4, item: "Fresh basil", qty: "1 pack", group: "Produce", checked: false },
  { id: 5, item: "Parmesan cheese", qty: "1 cup", group: "Dairy", checked: false },
  { id: 6, item: "Heavy cream", qty: "1 cup", group: "Dairy", checked: false },
  { id: 7, item: "Greek yogurt", qty: "500 g", group: "Dairy", checked: false },
  { id: 8, item: "Pasta", qty: "12 oz", group: "Pantry", checked: false },
  { id: 9, item: "Olive oil", qty: "1 bottle", group: "Pantry", checked: false },
  { id: 10, item: "Salt", qty: "1 box", group: "Pantry", checked: true },
  { id: 11, item: "Dark chocolate", qty: "6 oz", group: "Pantry", checked: false },
  { id: 12, item: "Quinoa", qty: "1 cup", group: "Pantry", checked: false },
];

export type Collection = { id: string; name: string; cover: string; recipeIds: string[]; count: number };

export const collections: Collection[] = [
  { id: "weeknight", name: "Weeknight dinners", cover: P.shrimpPasta, recipeIds: ["garlic-pasta", "lemon-salmon", "steak", "margherita"], count: 24 },
  { id: "desserts", name: "Desserts", cover: P.berryCake, recipeIds: ["lava-cake", "berry-parfait"], count: 18 },
  { id: "totry", name: "To try", cover: P.frenchToast, recipeIds: ["pancakes", "buddha-bowl", "avocado-toast"], count: 12 },
];

export const user = {
  name: "Emma Johnson",
  handle: "@emmaeats",
  bio: "Home cook & recipe creator · Lover of pasta, coffee & sunny days",
  avatar: P.emma,
  stats: { recipes: 128, followers: "2.4K", following: 320 },
  myRecipes: [P.creamyPasta, P.buddhaBowl, P.avocadoToast, P.fusilli, P.berryCake, P.salad, P.frenchToast, P.burger, P.pastaSalad],
};

/** Format a scaled amount nicely: 0.5 -> ½, 1.25 -> 1¼ */
export function fmtAmount(n: number) {
  if (!n) return "";
  const whole = Math.floor(n);
  const frac = n - whole;
  const f = frac >= 0.7 ? "¾" : frac >= 0.45 ? "½" : frac >= 0.2 ? "¼" : "";
  const w = frac >= 0.88 ? whole + 1 : whole;
  return `${w || (f ? "" : "0")}${frac >= 0.88 ? "" : f}`;
}
