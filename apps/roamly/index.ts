import type { AppUI } from "../types";
import meta from "./app.json";
import "./theme.css";
import Frame from "./components/PhoneFrame";
import Splash from "./screens/Splash";
import Welcome from "./screens/Welcome";
import SignIn from "./screens/SignIn";
import SignUp from "./screens/SignUp";
import Preferences from "./screens/Preferences";
import Home from "./screens/Home";
import Planner from "./screens/Planner";
import TripDetails from "./screens/TripDetails";
import Itinerary from "./screens/Itinerary";
import Places from "./screens/Places";
import Budget from "./screens/Budget";
import Memories from "./screens/Memories";
import Trips from "./screens/Trips";
import Profile from "./screens/Profile";

const app: AppUI = {
  meta,
  Frame,
  screens: {
    "": Splash,
    welcome: Welcome,
    signin: SignIn,
    signup: SignUp,
    preferences: Preferences,
    home: Home,
    planner: Planner,
    trip: TripDetails,
    itinerary: Itinerary,
    places: Places,
    budget: Budget,
    memories: Memories,
    trips: Trips,
    profile: Profile,
  },
};

export default app;
