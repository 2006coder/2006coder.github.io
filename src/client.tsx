import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const root = document.getElementById("root")!;
const page = window.location.pathname.split("/").pop()?.replace(/\.html$/, "") || "index";
const app = <StrictMode><App page={page} /></StrictMode>;

createRoot(root).render(app);
