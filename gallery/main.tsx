import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { watchTheme } from "../src/theme";
import "../src/luic.css";
import "./index.css";
import { Gallery } from "./Gallery";

watchTheme();
createRoot(document.getElementById("root")!).render(<StrictMode><Gallery /></StrictMode>);
