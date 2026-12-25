export function setupAnimation(figure: HTMLElement) {
  const button = figure.querySelector("button")!;
  let paused = false;
  let visible = false;

  function update() {
    figure.style.setProperty("--play", visible && !paused && !document.hidden ? "running" : "paused");
  }

  function toggle() {
    paused = !paused;
    button.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    update();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(figure);
  document.addEventListener("visibilitychange", update);
  button.addEventListener("click", toggle);
  button.hidden = false;

  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    button.removeEventListener("click", toggle);
  };
}
