import "@fontsource-variable/figtree";
import "@fontsource/shrikhand";
import { createRoot } from "react-dom/client";
import App from "./App";
import Intro from "./Intro";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Intro />
  </>,
);
