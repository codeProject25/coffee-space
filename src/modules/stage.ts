import { onceWhen } from "./when-media";

const STAGE_NAMES = ["Bean", "Ground", "Espresso", "Milk", "Cappuccino"];
const PLACEHOLDERS = [
  ".hero__object",
  ".story__object",
  ".menu__object",
  ".pastry__object",
  ".visit__object",
];
const FOLDER = `${import.meta.env.BASE_URL}images/stage/`;
const SMOOTHING = 0.1; // 0..1, lower = softer follow

/** The pastry cards push the cup up and away, so it never hides behind them. */
const PUSHER = ".pastry-card";
const PUSH_GAP = 40; // px between the bottom of the cup and the cards
const CUP_BOTTOM = 0.82; // where the cup ends inside its square frame (0 = top, 1 = bottom)

/** The last cup goes down one straight vertical line and parks between the offer title and the form. */
const CUP_WIDTH = 0.75; // the cappuccino takes 75% of its square frame…
const CUP_CENTER_X = 0.5635; // …and sits a little right of the middle (because of the handle)
const PARK_GAP = 32; // px of air on each side of the parked cup
const MIN_SCALE = 0.45; // if the cup would be smaller than this, it leaves before the offer

/** Frame sequences between two stages, in order: bean → ground → espresso → milk → cappuccino. */
const CLIPS = ["c1", "c2", "c3", "c4"];
const FRAMES_PER_CLIP = 61;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

// slow at the start and end of a transition, so each stage "holds" for a moment
const smoothstep = (t: number): number => t * t * (3 - 2 * t);

/** Frame URLs of one clip, e.g. "c1-001.webp" … "c1-061.webp". */
function clipFrames(prefix: string): string[] {
  return Array.from(
    { length: FRAMES_PER_CLIP },
    (_, i) => `${FOLDER}${prefix}-${String(i + 1).padStart(3, "0")}.webp`,
  );
}

function loadImage(src: string): HTMLImageElement {
  const image = new Image();
  image.decoding = "async";
  image.src = src;
  return image;
}

const MEDIA = "(min-width: 64em) and (prefers-reduced-motion: no-preference)";

export function initStage(): void {
  onceWhen(MEDIA, startStage);
}

function startStage(): void {
  const media = window.matchMedia(MEDIA);
  const stage = document.querySelector<HTMLElement>(".stage");
  const canvas = stage?.querySelector<HTMLCanvasElement>(".stage__canvas");
  const context = canvas?.getContext("2d");
  if (!stage || !canvas || !context) return;
  // only now CSS may hide the static images: without JS they stay visible
  document.documentElement.classList.add("has-stage");

  const count = stage.querySelector<HTMLElement>(".stage__count");
  const name = stage.querySelector<HTMLElement>(".stage__name");
  const anchors = PLACEHOLDERS.map((selector) => document.querySelector<HTMLElement>(selector));
  const segments: HTMLImageElement[][] = CLIPS.map(() => []);

  const pusher = document.querySelector<HTMLElement>(PUSHER);
  const space = document.querySelector<HTMLElement>(".space"); // first section after the cards
  const visitCup = document.querySelector<HTMLElement>(".visit__object");
  const offer = document.querySelector<HTMLElement>(".offer");
  const offerTitle = document.querySelector<HTMLElement>(".offer__title");
  const offerText = document.querySelector<HTMLElement>(".offer__text");

  // load a clip only when it is needed: 244 frames at once would slow the first visit
  const ensureLoaded = (index: number): void => {
    const prefix = CLIPS[index];
    if (!prefix || segments[index]?.length) return;
    segments[index] = clipFrames(prefix).map(loadImage);
  };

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

  // Where the cup is, relative to the centre of the screen. It always moves WITH the page
  // (real scroll position, no fading), so it never looks like it slips under something.
  const cupPlace = (): { x: number; y: number; scale: number } => {
    const middle = window.innerHeight / 2;
    const size = canvas.offsetHeight;
    const place = { x: 0, y: 0, scale: 1 };
    if (!pusher || !space || !visitCup || !offer || !offerTitle || !offerText) return place;

    // 1. the pastry cards push the cup up and out of the screen
    if (space.getBoundingClientRect().top > middle) {
      const cupBottom = middle + (CUP_BOTTOM - 0.5) * size;
      place.y = -Math.max(0, cupBottom + PUSH_GAP - pusher.getBoundingClientRect().top);
      return place;
    }

    // 2. it comes back from below together with the Visit section
    const visitBox = visitCup.getBoundingClientRect();
    place.y = Math.max(0, visitBox.top + visitBox.height / 2 - middle);

    // 3. it shrinks to fit between the offer title and the form, then parks there.
    // Its centre stays on one vertical line (axis) the whole way, only the size changes.
    const offerBox = offer.getBoundingClientRect();
    const form = offer.querySelector<HTMLElement>(
      ".offer-form:not([hidden]), .voucher:not([hidden])",
    );
    const left = offerTitle.getBoundingClientRect().right;
    const right = form?.getBoundingClientRect().left ?? left;
    const axisShift = (CUP_CENTER_X - 0.5) * size;
    const axis = document.documentElement.clientWidth / 2 + axisShift;
    const halfRoom = Math.min(axis - left, right - axis) - PARK_GAP;
    const fit = Math.min(1, (2 * halfRoom) / (CUP_WIDTH * size));

    if (fit < MIN_SCALE) {
      // no room (small desktop): the offer pushes the cup up, like the cards do
      const cupBottom = middle + (CUP_BOTTOM - 0.5) * size;
      place.y -= Math.max(0, cupBottom + PUSH_GAP - offerBox.top);
      return place;
    }

    const t = smoothstep(clamp((window.innerHeight - offerBox.top) / middle, 0, 1));
    const parkY = (offerText.getBoundingClientRect().top + offerBox.bottom) / 2;
    place.scale = 1 + (fit - 1) * t;
    place.x = axisShift * (1 - place.scale); // scaling moves the off-centre cup: put it back on the axis
    place.y += Math.min(0, parkY - middle); // parked: from here it scrolls with the offer
    return place;
  };

  const isReady = (image: HTMLImageElement | undefined): image is HTMLImageElement =>
    Boolean(image?.complete && image.naturalWidth > 0);

  const draw = (image: HTMLImageElement | undefined, alpha: number): void => {
    if (!isReady(image) || alpha <= 0) return;
    context.globalAlpha = alpha;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  };

  const render = (): void => {
    // the window got narrow again: the stage is hidden, nothing to draw
    if (!media.matches) {
      requestAnimationFrame(render);
      return;
    }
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

    ensureLoaded(segment);
    ensureLoaded(segment + 1); // the next one, ahead of time

    const frames = segments[segment] ?? [];
    const position = progress * (frames.length - 1);
    const index = Math.floor(position);
    const blend = position - index;

    // redraw only when the frame really changed, and never wipe the canvas
    // before the image is ready (that wipe was the flicker)
    const base = frames[index];
    const next = frames[index + 1];
    const mixNext = blend > 0 && isReady(next);
    const key = `${segment}:${position.toFixed(2)}:${String(mixNext)}`;
    if (key !== lastKey && isReady(base)) {
      lastKey = key;
      context.clearRect(0, 0, canvas.width, canvas.height);
      // frames have transparent backgrounds: "lighter" adds the two frames,
      // so (1 - blend) + blend always gives a fully solid cup, never see-through
      draw(base, mixNext ? 1 - blend : 1);
      if (mixNext) {
        context.globalCompositeOperation = "lighter";
        draw(next, blend);
        context.globalCompositeOperation = "source-over";
      }
      context.globalAlpha = 1;
    }

    const { x, y, scale } = cupPlace();
    canvas.style.translate = `${x}px ${y}px`;
    canvas.style.scale = String(scale);
    // no cup on the screen: hide the indicator too
    stage.classList.toggle("is-hidden", Math.abs(y) > window.innerHeight * 0.45);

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
