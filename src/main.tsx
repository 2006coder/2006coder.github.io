import "./index.css";
import { setupAnimation } from "./animation";
import { setupNavigation } from "./navigation";

const header = document.querySelector("header");
if (header) {
  setupNavigation(header);
  const animation = document.querySelector<HTMLElement>(".lance-motion");
  if (animation) setupAnimation(animation);
} else {
  import("./client");
}
