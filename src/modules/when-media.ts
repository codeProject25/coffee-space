/** Runs setup once: now, or the first time the screen starts to match (rotation, window resize). */
export function onceWhen(query: string, setup: () => void): void {
  const media = window.matchMedia(query);
  if (media.matches) {
    setup();
    return;
  }
  const onChange = (): void => {
    if (!media.matches) return;
    media.removeEventListener("change", onChange);
    setup();
  };
  media.addEventListener("change", onChange);
}
