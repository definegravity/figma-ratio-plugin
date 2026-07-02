// Ratio — shows the aspect ratio of the selected layer.
//
// This file runs inside Figma's sandbox. It reads the current selection,
// works out the ratio, and sends ready-to-display strings to ui.html.
// All the maths lives here (typed) — the panel only renders what it receives.

figma.showUI(__html__, { width: 260, height: 340, themeColors: true });

// --- Ratio maths (pure functions) -----------------------------------------

/** Greatest common divisor — used to reduce a ratio to its lowest terms. */
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

interface CommonRatio {
  label: string;
  value: number; // width / height as a decimal
  a?: number; // integer ratio terms — present when the ratio can snap to
  b?: number; // whole pixels (everything except the golden ratio)
}

/** Build a snappable common ratio from its integer terms. */
function r(label: string, a: number, b: number): CommonRatio {
  return { label, a, b, value: a / b };
}

// The aspect ratios we recognise, ordered widest (landscape) to tallest
// (portrait).
const COMMON_RATIOS: CommonRatio[] = [
  r("3:1", 3, 1),
  r("21:9", 21, 9),
  r("2:1", 2, 1),
  r("16:9", 16, 9),
  r("3:2", 3, 2),
  r("4:3", 4, 3),
  r("5:4", 5, 4),
  r("1:1", 1, 1),
  r("4:5", 4, 5),
  r("3:4", 3, 4),
  r("2:3", 2, 3),
  r("9:16", 9, 16),
  r("1:2", 1, 2),
  r("1:3", 1, 3),
];

interface SnapTarget {
  label: string;
  w: number;
  h: number;
}

/**
 * Nearest whole-pixel size that lands exactly on a common ratio. Picks the
 * integer multiple k closest to the current size, so the layer barely moves
 * (e.g. 1437×811 against 16:9 -> 1440×810). Returns null if the ratio can't
 * snap (golden) or the layer is already pixel-perfect.
 */
function snapTarget(
  width: number,
  height: number,
  ratio: CommonRatio
): SnapTarget | null {
  if (ratio.a === undefined || ratio.b === undefined) return null;
  const k = Math.max(1, Math.round((width / ratio.a + height / ratio.b) / 2));
  const w = ratio.a * k;
  const h = ratio.b * k;
  if (w === Math.round(width) && h === Math.round(height)) return null;
  return { label: ratio.label, w, h };
}

/** Tidy a number for display: round to 2dp and drop trailing zeros. */
function formatNum(n: number): string {
  return parseFloat(n.toFixed(2)).toString();
}

interface FillInfo {
  mode: string; // friendly scale-mode label: Fill / Fit / Crop / Tile
  warn: boolean; // true when resizing will distort the image (Crop)
}

interface RatioOption {
  label: string;
  a: number;
  b: number;
}

// The dropdown's menu: every snappable common ratio, in list order. Derived
// from COMMON_RATIOS so the two can never drift apart.
const RATIO_OPTIONS: RatioOption[] = COMMON_RATIOS.filter(
  (ratio): ratio is CommonRatio & { a: number; b: number } =>
    ratio.a !== undefined && ratio.b !== undefined
).map((ratio) => ({ label: ratio.label, a: ratio.a, b: ratio.b }));

interface RatioPayload {
  kind: "ratio";
  ratio: string;
  exact: boolean;
  dimensions: string;
  w: number; // actual layer size, so the panel can draw a box of the right shape
  h: number;
  snap: SnapTarget | null;
  locked?: boolean | null; // constrain-proportions state; null if unsupported
  fill?: FillInfo | null; // top-most image fill, if any; null when there's none
  resizable?: boolean; // can the layer be resized (drives the ratio controls)
  ratios?: RatioOption[]; // options for the "change ratio" dropdown
}

type EmptyPayload = { kind: "empty" | "multi" | "zero"; message: string };
type Payload = RatioPayload | EmptyPayload;

function describeRatio(width: number, height: number): Payload {
  if (width <= 0 || height <= 0) {
    return { kind: "zero", message: "Layer has no size to measure" };
  }

  const decimal = width / height;

  // Reduce the (rounded) pixel dimensions to lowest integer terms.
  const rw = Math.round(width);
  const rh = Math.round(height);
  const divisor = gcd(rw, rh) || 1;
  const a = rw / divisor;
  const b = rh / divisor;

  // Find the nearest common ratio and how far off we are.
  let closest = COMMON_RATIOS[0];
  for (const r of COMMON_RATIOS) {
    if (Math.abs(decimal - r.value) < Math.abs(decimal - closest.value)) {
      closest = r;
    }
  }
  const percentOff = (Math.abs(decimal - closest.value) / closest.value) * 100;

  const dimensions = `${formatNum(width)} × ${formatNum(height)}`;

  // Prefer the recognisable named ratio. If the layer matches a common ratio
  // (allowing for sub-pixel rounding), show that name as the headline. Already
  // on the ratio, so nothing to snap.
  if (percentOff < 0.2) {
    return {
      kind: "ratio",
      ratio: closest.label,
      exact: true,
      dimensions,
      w: width,
      h: height,
      snap: null,
    };
  }

  // Not a common ratio, but the reduced terms are small: it's still an exact,
  // tidy ratio (e.g. 7:4). Show it, and when it's close to a common ratio,
  // offer to snap to it.
  if (a <= 40 && b <= 40) {
    return {
      kind: "ratio",
      ratio: `${a}:${b}`,
      exact: true,
      dimensions,
      w: width,
      h: height,
      snap: percentOff < 2 ? snapTarget(width, height, closest) : null,
    };
  }

  // Otherwise it's a messy ratio: show the decimal form and offer to snap to
  // the closest common ratio.
  return {
    kind: "ratio",
    ratio: `${formatNum(decimal)}:1`,
    exact: false,
    dimensions,
    w: width,
    h: height,
    snap: snapTarget(width, height, closest),
  };
}

// --- Fill inspection --------------------------------------------------------

const SCALE_MODE_LABELS: { [key: string]: string } = {
  FILL: "Fill",
  FIT: "Fit",
  CROP: "Crop",
  TILE: "Tile",
};

/**
 * Describe the top-most visible image fill on a node, so the panel can remind
 * the user what they're dealing with. Only "Crop" warns: it uses a fixed crop
 * transform, so a non-proportional resize stretches the image. Fill and Fit
 * preserve the image's own aspect ratio, so they're informational only.
 */
function describeFill(node: SceneNode): FillInfo | null {
  if (!("fills" in node)) return null;
  const fills = node.fills;
  if (fills === figma.mixed || !Array.isArray(fills)) return null;

  // Later entries paint on top, so the last visible image fill is the one the
  // user actually sees.
  let image: ImagePaint | null = null;
  for (const paint of fills) {
    if (paint.type === "IMAGE" && paint.visible !== false) {
      image = paint;
    }
  }
  if (!image) return null;

  return {
    mode: SCALE_MODE_LABELS[image.scaleMode] || image.scaleMode,
    warn: image.scaleMode === "CROP",
  };
}

// --- Selection handling -----------------------------------------------------

function buildPayload(): Payload {
  const selection = figma.currentPage.selection;

  if (selection.length === 0) {
    return { kind: "empty", message: "Select a layer" };
  }
  if (selection.length > 1) {
    return { kind: "multi", message: "Select a single layer" };
  }

  const node = selection[0];
  const payload = describeRatio(node.width, node.height);
  if (payload.kind === "ratio") {
    payload.locked =
      "constrainProportions" in node ? node.constrainProportions : null;
    payload.fill = describeFill(node);
    payload.resizable = "resize" in node;
    payload.ratios = RATIO_OPTIONS;
  }
  return payload;
}

// Last payload we sent, serialised. We post to the panel only when something
// actually changed, so the poll below stays cheap.
let lastSent = "";

function update(): void {
  const payload = buildPayload();
  const serialised = JSON.stringify(payload);
  if (serialised === lastSent) return;
  lastSent = serialised;
  figma.ui.postMessage(payload);
}

update();
figma.on("selectionchange", update);

// Figma doesn't fire selectionchange when you resize the already-selected
// layer, so poll to keep the dimensions live. The dedupe guard in update()
// means an idle selection costs next to nothing.
setInterval(update, 150);

// Handle actions from the panel: snap to a pixel-perfect ratio, or lock/unlock
// the layer's proportions (Figma's "constrain proportions").
figma.ui.onmessage = (msg: {
  type?: string;
  w?: number;
  h?: number;
  a?: number;
  b?: number;
}) => {
  const selection = figma.currentPage.selection;
  if (selection.length !== 1) return;
  const node = selection[0];

  if (msg.type === "snap" && msg.w !== undefined && msg.h !== undefined) {
    if (!("resize" in node)) {
      figma.notify("This layer can't be resized.");
      return;
    }
    try {
      node.resize(msg.w, msg.h);
      figma.notify(`Resized to ${msg.w} × ${msg.h}`);
    } catch (e) {
      figma.notify("Couldn't resize this layer.");
    }
    update();
  } else if (msg.type === "setRatio" && msg.a && msg.b) {
    // Change to a chosen ratio. Anchor on the current width and pick the
    // whole-pixel multiple of the ratio closest to it, so the result lands
    // exactly on the ratio. (Holding the exact width and rounding height
    // would drift: 316 wide at 21:9 gives 316×135 = 2.34:1, not a clean
    // 21:9. Snapping to a multiple gives 315×135.)
    if (!("resize" in node)) {
      figma.notify("This layer can't be resized.");
      return;
    }
    const k = Math.max(1, Math.round(node.width / msg.a));
    const w = msg.a * k;
    const h = msg.b * k;
    try {
      node.resize(w, h);
      figma.notify(`Resized to ${msg.a}:${msg.b} (${w}×${h})`);
    } catch (e) {
      figma.notify("Couldn't resize this layer.");
    }
    update();
  } else if (msg.type === "toggleLock") {
    if (!("constrainProportions" in node)) {
      figma.notify("This layer can't lock its ratio.");
      return;
    }
    node.constrainProportions = !node.constrainProportions;
    figma.notify(node.constrainProportions ? "Ratio locked" : "Ratio unlocked");
    update();
  }
};
