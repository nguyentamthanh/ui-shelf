import type { AppUI } from "../types";
import meta from "./app.json";
import "./theme.css";
import Frame from "./components/PhoneFrame";
import Splash from "./screens/Splash";
import Welcome from "./screens/Welcome";
import SignIn from "./screens/SignIn";
import SignUp from "./screens/SignUp";
import Setup from "./screens/Setup";
import Preferences from "./screens/Preferences";
import Discover from "./screens/Discover";
import PersonDetail from "./screens/PersonDetail";
import Matches from "./screens/Matches";
import Chat from "./screens/Chat";
import Prompts from "./screens/Prompts";
import Likes from "./screens/Likes";
import Safety from "./screens/Safety";
import Notifications from "./screens/Notifications";
import EditProfile from "./screens/EditProfile";
import Account from "./screens/Account";
import Premium from "./screens/Premium";

const app: AppUI = {
  meta,
  Frame,
  screens: {
    "": Splash,
    welcome: Welcome,
    signin: SignIn,
    signup: SignUp,
    setup: Setup,
    preferences: Preferences,
    discover: Discover,
    person: PersonDetail,
    matches: Matches,
    chat: Chat,
    prompts: Prompts,
    likes: Likes,
    safety: Safety,
    notifications: Notifications,
    edit: EditProfile,
    account: Account,
    premium: Premium,
  },
};

export default app;
