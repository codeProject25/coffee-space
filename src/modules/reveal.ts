const MEDIA = "(min-width: 64em) and (prefers-reduced-motion: no-preference)";

/** How each kind of content enters the screen (the movement itself is in reveal.css). */
const REVEALS = {
  // hairline draws from left to right, the label fades in
  line: [".section-label--bar"],
  // headings rise from behind an invisible edge
  mask: ["h2:not(.visually-hidden)"],
  // photos open from the bottom up
  photo: [".pastry-card__img", ".space__photo"],
  // everything else: a short rise with a fade
  rise: [
    "[class$='__intro']",
    ".text-cta",
    ".story__number",
    ".menu__title",
    ".menu__item",
    ".pastry__fact",
    ".pastry-card__head",
    ".pastry-card__note",
    ".review",
    ".visit__fact",
    ".visit__map",
    ".offer__fact",
    ".offer-form",
    ".status",
    ".footer__col",
    ".footer__legal",
    ".footer__word",
    ".footer__cup",
    ".footer__notes",
  ],
};

const MAX_ORDER = 7; // items that enter together wait for each other, but not too long

export function initReveal(): void {
  if (!window.matchMedia(MEDIA).matches) return;
  if (!("IntersectionObserver" in window)) return;

  const sections = document.querySelectorAll<HTMLElement>(
    "main > section:not(.hero), .site-footer",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, order) => {
          const element = entry.target as HTMLElement;
          element.style.setProperty("--reveal-order", String(Math.min(order, MAX_ORDER)));
          element.classList.add("is-revealed");
          observer.unobserve(element);
        });
    },
    // the huge top margin: content above the screen (after a jump to #visit) counts as seen
    { rootMargin: "100000px 0px -8% 0px" },
  );

  // the form contains its own intro: it moves as one block, not twice
  const isInsideRevealed = (element: HTMLElement): boolean =>
    Boolean(element.parentElement?.closest("[data-reveal]"));

  sections.forEach((section) => {
    Object.entries(REVEALS).forEach(([kind, selectors]) => {
      section.querySelectorAll<HTMLElement>(selectors.join(", ")).forEach((element) => {
        if (isInsideRevealed(element)) return;
        element.dataset.reveal = kind;
        observer.observe(element);
      });
    });
  });

  // finished: give the element its normal styles (and hover transitions) back
  document.addEventListener("transitionend", ({ target, propertyName }) => {
    if (propertyName !== "translate" || !(target instanceof HTMLElement)) return;
    if (target.classList.contains("is-revealed")) delete target.dataset.reveal;
  });

  document.documentElement.classList.add("has-reveal");
}
