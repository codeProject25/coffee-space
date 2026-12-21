const STAGE_NAMES = ["Bean", "Ground", "Espresso", "Milk", "Cappuccino"];
const PLACEHOLDERS = [
  ".hero__object",
  ".story__object",
  ".menu__object",
  ".pastry__object",
  ".visit__object",
];
const FOLDER = `${import.meta.env.BASE_URL}images/stage/`;
const STILLS = ["01-bean", "02-ground", "03-espresso", "04-milk", "05-cappuccino"].map(
  (name) => `${FOLDER}stage-${name}.webp`,
);
const SMOOTHING = 0.1; // 0..1, lower = softer follow

/** Video clips between two stages: file prefix + number of frames. */
const CLIPS: Record<number, { prefix: string; count: number }> = {
  0: { prefix: "c1", count: 61 },
  1: { prefix: "c2", count: 61 },
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

// slow at the start and end of a transition, so each stage "holds" for a moment
const smoothstep = (t: number): number => t * t * (3 - 2 * t);

/** Frame URLs for the transition from stage `index` to `index + 1`. */
function segmentFrames(index: number): string[] {
  const clip = CLIPS[index];
  if (!clip) return [STILLS[index] ?? "", STILLS[index + 1] ?? ""];
  return Array.from(
    { length: clip.count },
    (_, i) => `${FOLDER}${clip.prefix}-${String(i + 1).padStart(3, "0")}.webp`,
  );
}

function loadImage(src: string): HTMLImageElement {
  const image = new Image();
  image.decoding = "async";
  image.src = src;
  return image;
}

export function initStage(): void {
  const stage = document.querySelector<HTMLElement>(".stage");
  const canvas = stage?.querySelector<HTMLCanvasElement>(".stage__canvas");
  const context = canvas?.getContext("2d");
  if (!stage || !canvas || !context) return;
  if (getComputedStyle(stage).display === "none") return;

  const count = stage.querySelector<HTMLElement>(".stage__count");
  const name = stage.querySelector<HTMLElement>(".stage__name");
  const anchors = PLACEHOLDERS.map((selector) => document.querySelector<HTMLElement>(selector));
  const segments = STILLS.slice(0, -1).map((_, index) => segmentFrames(index).map(loadImage));

  let smoothY = window.scrollY;
  let currentStage = 0;
  let lastKey = "";

  // centre of each placeholder, measured from the top of the page
  const anchorY = (): number[] =>
    anchors.map((anchor) => {
      if (!anchor) return 0;
      const box = anchor.getBoundingClientRect();
      return box.top + window.scrollY + box.height / 2;
    });

  const isReady = (image: HTMLImageElement | undefined): image is HTMLImageElement =>
    Boolean(image?.complete && image.naturalWidth > 0);

  const draw = (image: HTMLImageElement | undefined, alpha: number): void => {
    if (!isReady(image) || alpha <= 0) return;
    context.globalAlpha = alpha;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  };

  const render = (): void => {
    smoothY += (window.scrollY - smoothY) * SMOOTHING;
    const centre = smoothY + window.innerHeight / 2;
    const points = anchorY();
    const first = points[0] ?? 0;
    const last = points[points.length - 1] ?? 0;

    // which transition are we in, and how far (0..1)?
    let segment = 0;
    let progress = 0;
    if (centre >= last) {
      segment = points.length - 2;
      progress = 1;
    } else if (centre > first) {
      segment = points.findIndex((y, i) => centre >= y && centre < (points[i + 1] ?? Infinity));
      const start = points[segment] ?? 0;
      const end = points[segment + 1] ?? start + 1;
      progress = smoothstep(clamp((centre - start) / (end - start), 0, 1));
    }

    const frames = segments[segment] ?? [];
    const position = progress * (frames.length - 1);
    const index = Math.floor(position);
    const blend = position - index;

    // redraw only when the frame really changed, and never wipe the canvas
    // before the next image is ready (that wipe was the flicker)
    const key = `${segment}:${position.toFixed(2)}`;
    const base = frames[index];
    if (key !== lastKey && isReady(base)) {
      lastKey = key;
      context.clearRect(0, 0, canvas.width, canvas.height);
      draw(base, 1); // full opacity first, so the canvas never turns see-through
      draw(frames[index + 1], blend); // then the next frame on top
      context.globalAlpha = 1;
    }

    // fade the cup out after the last stage (Offer, footer)
    const after = (centre - last) / window.innerHeight;
    canvas.style.opacity = String(clamp(1 - after * 1.5, 0, 1));
    stage.classList.toggle("is-hidden", after > 0.6);

    // the indicator shows the nearest stage
    const nearest = progress < 0.5 ? segment + 1 : segment + 2;
    if (nearest !== currentStage) {
      currentStage = nearest;
      stage.dataset.stage = String(nearest);
      if (count) count.textContent = String(nearest).padStart(2, "0");
      if (name) name.textContent = STAGE_NAMES[nearest - 1] ?? "";
    }

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}
