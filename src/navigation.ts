export function setupNavigation(header: HTMLElement) {
  const button = header.querySelector("button")!;
  const menu = header.querySelector("nav")!;
  const [icon, label] = button.querySelectorAll("span");
  let previousY = window.scrollY;
  let jumping = Boolean(location.hash);
  let timer = 0;

  function setOpen(open: boolean) {
    button.setAttribute("aria-expanded", String(open));
    icon.textContent = open ? "×" : "☰";
    label.textContent = open ? "Close" : "Menu";
    menu.classList.toggle("hidden", !open);
    menu.classList.toggle("flex", open);
  }

  function showHeader() {
    header.classList.remove("-translate-y-full");
  }

  function onJump() {
    jumping = true;
    showHeader();
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { jumping = false; }, 120);
  }

  function onScroll() {
    const y = Math.max(0, window.scrollY);
    if (jumping) {
      onJump();
    } else {
      if (Math.abs(y - previousY) < 6 && y > 80) return;
      header.classList.toggle("-translate-y-full", y > previousY && y > 80 && menu.classList.contains("hidden"));
    }
    previousY = y;
  }

  function toggleMenu() {
    setOpen(menu.classList.contains("hidden"));
  }

  function closeMenu() {
    setOpen(false);
  }

  if (jumping) onJump();
  button.addEventListener("click", toggleMenu);
  menu.addEventListener("click", closeMenu);
  header.addEventListener("focusin", showHeader);
  window.addEventListener("hashchange", onJump);
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.clearTimeout(timer);
    button.removeEventListener("click", toggleMenu);
    menu.removeEventListener("click", closeMenu);
    header.removeEventListener("focusin", showHeader);
    window.removeEventListener("hashchange", onJump);
    window.removeEventListener("scroll", onScroll);
  };
}
