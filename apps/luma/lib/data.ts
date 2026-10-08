/** Unsplash photo ids (hotlinked; Photo component falls back to a rose gradient if offline). */
export const P = {
  olivia: "1494790108377-be9c29b29330",
  sophia: "1438761681033-6461ffad8d80",
  mia: "1525134479668-1bee5c7c6845",
  emma: "1499952127939-9bbf5af6c51c",
  ava: "1544005313-94ddf0286df2",
  chloe: "1517365830460-955ce3ccd263",
  isabella: "1509967419530-da38b4704bc6",
  lily: "1500917293891-ef795e70e1f6",
  grace: "1515886657613-9f3515b0c78f",
  zoe: "1485893086445-ed75865251e0",
  hannah: "1508214751196-bcfd4ca60f91",
  nora: "1529626455594-4ff0802cfb7e",
  me: "1507003211169-0a1dd7228f2d",
  couple: "1501901609772-df0848060b33",
  sunsetCouple: "1494774157365-9e04c6720e47",
  hearts: "1518199266791-5375a83190b7",
  coffee: "1495474472287-4d71bcdd2085",
  hike: "1551632811-561732d1e306",
  books: "1512820790803-83ca734da794",
  dog: "1543466835-00a7907e9de1",
  friends: "1529156069898-49953e39b3ac",
  beach: "1507525428034-b723cf961d3e",
  paris: "1502602898657-3e91760cbb34",
  dinner: "1414235077428-338989a2e8c0",
  me2: "1492562080023-ab3db95bfbce",
} as const;

export const photo = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export type Goal = "Serious" | "Casual" | "Friendship" | "Unsure";

export type Person = {
  id: string;
  name: string;
  age: number;
  city: string;
  km: number;
  match: number;
  verified: boolean;
  active: boolean;
  job: string;
  bio: string;
  goal: Goal;
  photos: string[];
  interests: string[];
  lifestyle: string[];
  prompts: { q: string; a: string }[];
  likesYou: boolean;
};

export const people: Person[] = [
  {
    id: "olivia",
    name: "Olivia",
    age: 26,
    city: "San Francisco",
    km: 2,
    match: 92,
    verified: true,
    active: true,
    job: "Product designer",
    bio: "Sunrise hikes, slow coffee and good conversations. Looking for someone who laughs at their own jokes.",
    goal: "Serious",
    photos: [P.olivia, P.coffee, P.hike, P.books],
    interests: ["Travel", "Coffee", "Hiking", "Books", "Photography"],
    lifestyle: ["Never smokes", "Drinks socially", "Has a dog"],
    prompts: [
      { q: "My perfect Sunday", a: "Farmers market, a long brunch, then getting lost in a bookshop." },
      { q: "I'm looking for", a: "Someone kind, curious and up for spontaneous road trips." },
    ],
    likesYou: true,
  },
  {
    id: "sophia",
    name: "Sophia",
    age: 24,
    city: "Oakland",
    km: 5,
    match: 88,
    verified: true,
    active: false,
    job: "Architect",
    bio: "Sketchbook always in my bag. Will judge your bookshelf (lovingly).",
    goal: "Serious",
    photos: [P.sophia, P.books, P.paris],
    interests: ["Art", "Books", "Travel", "Design"],
    lifestyle: ["Never smokes", "Rarely drinks", "Cat person"],
    prompts: [{ q: "A green flag I look for", a: "You ask follow-up questions." }],
    likesYou: false,
  },
  {
    id: "mia",
    name: "Mia",
    age: 27,
    city: "Berkeley",
    km: 8,
    match: 85,
    verified: false,
    active: true,
    job: "Chef",
    bio: "I'll cook, you pick the wine. Weekend markets and late-night ramen.",
    goal: "Unsure",
    photos: [P.mia, P.dinner, P.friends],
    interests: ["Food", "Music", "Wine", "Travel"],
    lifestyle: ["Drinks socially", "Wants kids someday"],
    prompts: [{ q: "Best travel story", a: "Missed a train in Lisbon and found the best pastel de nata of my life." }],
    likesYou: true,
  },
  {
    id: "emma",
    name: "Emma",
    age: 25,
    city: "San Francisco",
    km: 3,
    match: 90,
    verified: true,
    active: true,
    job: "Marketing lead",
    bio: "Golden retriever energy, actual golden retriever owner.",
    goal: "Serious",
    photos: [P.emma, P.dog, P.beach],
    interests: ["Fitness", "Dogs", "Beach", "Coffee"],
    lifestyle: ["Never smokes", "Works out daily", "Has a dog"],
    prompts: [{ q: "Two truths and a lie", a: "I've surfed in Bali, I hate coffee, I ran a marathon." }],
    likesYou: false,
  },
  {
    id: "ava",
    name: "Ava",
    age: 28,
    city: "Palo Alto",
    km: 12,
    match: 81,
    verified: true,
    active: false,
    job: "Doctor",
    bio: "Night shifts, day hikes. Let's trade playlists.",
    goal: "Serious",
    photos: [P.ava, P.hike],
    interests: ["Music", "Hiking", "Science"],
    lifestyle: ["Never smokes", "Rarely drinks"],
    prompts: [{ q: "I geek out on", a: "Space documentaries and perfect sourdough." }],
    likesYou: true,
  },
  {
    id: "chloe",
    name: "Chloe",
    age: 26,
    city: "San Francisco",
    km: 4,
    match: 87,
    verified: true,
    active: true,
    job: "Photographer",
    bio: "Always chasing golden hour. Ask me about my film camera.",
    goal: "Casual",
    photos: [P.chloe, P.beach, P.paris],
    interests: ["Photography", "Travel", "Art", "Coffee"],
    lifestyle: ["Drinks socially", "Night owl"],
    prompts: [{ q: "Perfect first date", a: "Polaroid walk around the city, then tacos." }],
    likesYou: true,
  },
];

export const personById = (id: string) => people.find((p) => p.id === id) ?? people[0];

export const likers = [P.olivia, P.mia, P.ava, P.chloe, P.lily, P.grace, P.zoe, P.hannah, P.nora];

export type Message = { id: number; from: "me" | "them"; text?: string; voice?: number; photo?: string; reaction?: string; time: string };

export type MatchThread = { personId: string; unread: number; last: string; time: string; messages: Message[] };

export const initialMatches: MatchThread[] = [
  {
    personId: "olivia",
    unread: 2,
    last: "Haha that sounds perfect! 😄",
    time: "9:41",
    messages: [
      { id: 1, from: "them", text: "Hey! I love that you're into hiking too 🏔️", time: "9:30" },
      { id: 2, from: "me", text: "Yes! Have you done the Dipsea trail?", time: "9:32" },
      { id: 3, from: "them", photo: P.hike, time: "9:34" },
      { id: 4, from: "them", text: "Last weekend! The view at the end 😍", time: "9:34", reaction: "❤️" },
      { id: 5, from: "me", voice: 12, time: "9:38" },
      { id: 6, from: "them", text: "Haha that sounds perfect! 😄", time: "9:41" },
    ],
  },
  {
    personId: "mia",
    unread: 1,
    last: "Would love to try that ramen spot!",
    time: "Yesterday",
    messages: [
      { id: 1, from: "me", text: "Okay, best ramen in the city — go.", time: "20:10" },
      { id: 2, from: "them", text: "Would love to try that ramen spot!", time: "20:15" },
    ],
  },
  {
    personId: "chloe",
    unread: 0,
    last: "You: That photo is stunning 📸",
    time: "Mon",
    messages: [{ id: 1, from: "me", text: "That photo is stunning 📸", time: "18:02" }],
  },
];

export const promptCategories = ["Playful", "Deep", "Travel", "Food", "Values"] as const;
export type PromptCategory = (typeof promptCategories)[number];

export const datePrompts: Record<PromptCategory, string[]> = {
  Playful: ["What's your go-to karaoke song?", "Pineapple on pizza: yes or absolutely yes?", "What's the most spontaneous thing you've done?"],
  Deep: ["What's something you're proud of but rarely talk about?", "What does a meaningful relationship look like to you?", "What are you learning about yourself lately?"],
  Travel: ["What's your perfect Sunday in a new city?", "Window or aisle, and why?", "Where would you go tomorrow if money didn't matter?"],
  Food: ["What dish would you cook to impress me?", "Best meal you've ever had?", "Breakfast for dinner — overrated or genius?"],
  Values: ["What's one thing you'd never compromise on?", "How do you recharge after a long week?", "What does kindness look like to you?"],
};

export const notifications = [
  { group: "Today", items: [
    { id: 1, photo: P.olivia, text: "Olivia liked your profile", time: "2m", unread: true, kind: "like" },
    { id: 2, photo: P.mia, text: "You matched with Mia! Say hi 👋", time: "1h", unread: true, kind: "match" },
    { id: 3, photo: P.chloe, text: "Chloe sent you a message", time: "3h", unread: false, kind: "message" },
  ]},
  { group: "This week", items: [
    { id: 4, photo: P.ava, text: "Ava viewed your profile", time: "Tue", unread: false, kind: "view" },
    { id: 5, photo: P.grace, text: "Grace super-liked you ⭐", time: "Mon", unread: false, kind: "like" },
  ]},
  { group: "Earlier", items: [
    { id: 6, photo: "", text: "Tip: profiles with 3+ prompts get 2× more matches", time: "Sep 28", unread: false, kind: "tip" },
    { id: 7, photo: "", text: "Your photo verification was approved ✓", time: "Sep 25", unread: false, kind: "safety" },
  ]},
];

export const me = {
  name: "Daniel",
  age: 28,
  city: "San Francisco",
  avatar: P.me,
  photos: [P.me, P.me2, P.hike, P.coffee, P.friends],
  bio: "Engineer by day, amateur chef by night. Looking for someone to explore the city's best food spots with.",
  goal: "Serious" as Goal,
  interests: ["Travel", "Coffee", "Hiking", "Food", "Music"],
  prompts: [{ q: "My perfect Sunday", a: "Long run, big brunch, and a new recipe in the evening." }],
  completion: 85,
  verified: true,
};

export const allInterests = ["Travel", "Coffee", "Fitness", "Books", "Music", "Food", "Art", "Hiking", "Photography", "Wine", "Dogs", "Gaming", "Yoga", "Movies"];
export const goals: Goal[] = ["Serious", "Casual", "Friendship", "Unsure"];
export const personalityPrompts = ["My perfect Sunday", "I'm looking for", "A green flag I look for", "Two truths and a lie", "Perfect first date", "I geek out on"];
