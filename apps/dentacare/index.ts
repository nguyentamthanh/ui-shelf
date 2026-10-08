import type { AppUI } from "../types";
import meta from "./app.json";
import "./theme.css";
import Frame from "./components/PhoneFrame";
import Splash from "./screens/Splash";
import Welcome from "./screens/Welcome";
import SignIn from "./screens/SignIn";
import SignUp from "./screens/SignUp";
import Onboarding from "./screens/Onboarding";
import Home from "./screens/Home";
import Dentists from "./screens/Dentists";
import DentistProfile from "./screens/DentistProfile";
import Treatments from "./screens/Treatments";
import TreatmentDetail from "./screens/TreatmentDetail";
import Book from "./screens/Book";
import Payment from "./screens/Payment";
import Confirmed from "./screens/Confirmed";
import Appointments from "./screens/Appointments";
import Video from "./screens/Video";
import Messages from "./screens/Messages";
import Records from "./screens/Records";
import Tracker from "./screens/Tracker";
import Emergency from "./screens/Emergency";
import Clinic from "./screens/Clinic";
import Notifications from "./screens/Notifications";
import Saved from "./screens/Saved";
import Profile from "./screens/Profile";
import Design from "./screens/Design";

const app: AppUI = {
  meta,
  Frame,
  screens: {
    "": Splash,
    welcome: Welcome,
    signin: SignIn,
    signup: SignUp,
    onboarding: Onboarding,
    home: Home,
    dentists: Dentists,
    dentist: DentistProfile,
    treatments: Treatments,
    treatment: TreatmentDetail,
    book: Book,
    payment: Payment,
    confirmed: Confirmed,
    appointments: Appointments,
    video: Video,
    messages: Messages,
    records: Records,
    tracker: Tracker,
    emergency: Emergency,
    clinic: Clinic,
    notifications: Notifications,
    saved: Saved,
    profile: Profile,
    design: Design,
  },
};

export default app;
