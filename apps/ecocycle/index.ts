import type { AppUI } from "../types";
import meta from "./app.json";
import "./theme.css";
import Frame from "./components/PhoneFrame";
import Welcome from "./screens/Welcome";
import Home from "./screens/Home";
import Schedule from "./screens/Schedule";
import Categories from "./screens/Categories";
import Track from "./screens/Track";
import History from "./screens/History";
import MapScreen from "./screens/Map";
import Profile from "./screens/Profile";

const app: AppUI = {
  meta,
  Frame,
  screens: {
    "": Welcome,
    home: Home,
    schedule: Schedule,
    categories: Categories,
    track: Track,
    history: History,
    map: MapScreen,
    profile: Profile,
  },
};

export default app;
