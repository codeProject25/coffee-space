import { onceWhen } from "./when-media";

const MEDIA = "(min-width: 64em) and (prefers-reduced-motion: no-preference)";

/** A new section takes over when its top reaches this share of the viewport height. */
const SWITCH_LINE = 0.55;

type Rgb = [number, number, number];

function parseRgb(value: string): Rgb {
  const parts = value.match(/\d+(\.\d+)?/g)?.map(Number) ?? [];
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

function isTransparent(value: string): boolean {
  return value === "transparent" || value === "rgba(0, 0, 0, 0)";
}

/** Dark background → light text, and the other way round. */
function toneOf([red, green, blue]: Rgb): "dark" | "light" {
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000; // 0..255, as the eye sees it
  return brightness < 128 ? "dark" : "light";
}

export function initSectionBg(): void {
  // the colours are read from CSS, so wait for "load": Safari can run scripts before the styles
  const start = (): void => onceWhen(MEDIA, startSectionBg);
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}

function startSectionBg(): void {
  const root = document.documentElement;
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main > section, .site-footer"),
  );
  if (sections.length < 2) return;

  const pageColor = getComputedStyle(document.body).backgroundColor;
  const colors = sections.map((section) => {
    const value = getComputedStyle(section).backgroundColor;
    return parseRgb(isTransparent(value) ? pageColor : value);
  });

  root.classList.add("has-bg-morph");

  let ticking = false;
  let currentIndex = -1;

  // The section that crosses the switch line owns the background AND the text colours.
  // CSS animates the change, so the page never stops halfway in a muddy in-between colour.
  const update = (): void => {
    ticking = false;
    const line = window.innerHeight * SWITCH_LINE;
    const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
    const index = Math.max(0, passed.length - 1);
    const color = colors[index];
    if (index === currentIndex || !color) return;
    currentIndex = index;
    root.style.setProperty("--page-bg-live", `rgb(${color.join(", ")})`);
    root.dataset.tone = toneOf(color);
  };

  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}
