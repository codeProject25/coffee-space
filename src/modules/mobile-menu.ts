export function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>(".site-header__toggle");
  const nav = document.querySelector<HTMLElement>("#main-nav");
  const header = document.querySelector<HTMLElement>(".site-header");
  if (!toggle || !nav || !header) return;

  const setOpen = (open: boolean): void => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
    header.classList.toggle("is-menu-open", open);
    document.documentElement.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}
