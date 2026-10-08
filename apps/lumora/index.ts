import type { AppUI } from "../types";
import meta from "./app.json";
import "./theme.css";
import Frame from "./components/WebFrame";
import Landing from "./screens/Landing";

const app: AppUI = {
  meta,
  Frame,
  screens: {
    "": Landing,
  },
};

export default app;
