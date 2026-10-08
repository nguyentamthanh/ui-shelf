import type { AppUI } from "../types";
import meta from "./app.json";
import "./theme.css";
import Frame from "./components/PhoneFrame";
import Splash from "./screens/Splash";
import Welcome from "./screens/Welcome";
import SignIn from "./screens/SignIn";
import SignUp from "./screens/SignUp";
import Onboarding from "./screens/Onboarding";
import Paywall from "./screens/Paywall";
import Home from "./screens/Home";
import Camera from "./screens/Camera";
import Foods from "./screens/Foods";
import Progress from "./screens/Progress";
import Profile from "./screens/Profile";
import Notifications from "./screens/Notifications";

const app: AppUI = {
  meta,
  Frame,
  screens: {
    "": Splash,
    welcome: Welcome,
    signin: SignIn,
    signup: SignUp,
    onboarding: Onboarding,
    paywall: Paywall,
    home: Home,
    camera: Camera,
    foods: Foods,
    progress: Progress,
    profile: Profile,
    notifications: Notifications,
  },
};

export default app;
