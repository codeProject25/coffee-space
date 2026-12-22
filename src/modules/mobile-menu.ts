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

  // Tab walks only through what is visible over the open menu, in the order you see it
  const keepFocusInMenu = (event: KeyboardEvent): void => {
    const items = Array.from(header.querySelectorAll<HTMLElement>("a, button")).filter(
      (item) => item.offsetParent !== null || nav.contains(item),
    );
    const order = [...items.filter((item) => !nav.contains(item)), ...nav.querySelectorAll("a")];
    const current = order.indexOf(document.activeElement as HTMLElement);
    const step = event.shiftKey ? -1 : 1;
    event.preventDefault();
    order[(current + step + order.length) % order.length]?.focus();
  };

  document.addEventListener("keydown", (event) => {
    if (toggle.getAttribute("aria-expanded") !== "true") return;
    if (event.key === "Tab") keepFocusInMenu(event);
    if (event.key === "Escape") {
      setOpen(false);
      toggle.focus();
    }
  });

  // on desktop the menu has no toggle, so it must not stay "open"
  window.matchMedia("(min-width: 64em)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
}
