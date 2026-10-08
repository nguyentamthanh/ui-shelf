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
import Search from "./screens/Search";
import RecipeDetail from "./screens/RecipeDetail";
import CookingMode from "./screens/CookingMode";
import ShoppingList from "./screens/ShoppingList";
import CreateRecipe from "./screens/CreateRecipe";
import Saved from "./screens/Saved";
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
    search: Search,
    recipe: RecipeDetail,
    cook: CookingMode,
    shopping: ShoppingList,
    create: CreateRecipe,
    saved: Saved,
    profile: Profile,
  },
};

export default app;
