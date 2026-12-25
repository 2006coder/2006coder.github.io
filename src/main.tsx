import "./index.css";
import { setupNavigation } from "./navigation";

const header = document.querySelector("header");
if (header) setupNavigation(header);
else import("./client");
