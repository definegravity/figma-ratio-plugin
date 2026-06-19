// Ratio — shows the aspect ratio of the selected layer.
//
// This file runs inside Figma's sandbox. It reads the current selection,
// works out the ratio, and sends ready-to-display strings to ui.html.
// All the maths lives here (typed) — the panel only renders what it receives.

figma.showUI(__html__, { width: 260, height: 240, themeColors: true });

// --- Ratio maths (pure functions) -----------------------------------------

/** Greatest common divisor — used to reduce a ratio to its lowest terms. */
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

interface CommonRatio {
  label: string;
  value: number; // width / height as a decimal
}

// Common aspect ratios we recognise, landscape and portrait.
// Landscape covers the standard screen/video resolutions (480p through 8K,
// the *GA display family, ultrawide); each has a portrait inverse below it.
const COMMON_RATIOS: CommonRatio[] = [
  { label: "21:9", value: 21 / 9 }, // ultrawide
  { label: "16:9", value: 16 / 9 }, // 720p/1080p/4K/8K, WXGA, WQHD
  { label: "17:10", value: 17 / 10 }, // WSVGA (1024×600)
  { label: "5:3", value: 5 / 3 }, // WXGA (1280×768)
  { label: "1.618:1", value: 1.618 }, // golden ratio
  { label: "16:10", value: 16 / 10 }, // WXGA/WUXGA/WSXGA+
  { label: "3:2", value: 3 / 2 }, // 480p
  { label: "4:3", value: 4 / 3 }, // SVGA/XGA/UXGA
  { label: "5:4", value: 5 / 4 }, // 576p, SXGA
  { label: "1:1", value: 1 }, // square
  { label: "4:5", value: 4 / 5 },
  { label: "3:4", value: 3 / 4 },
  { label: "2:3", value: 2 / 3 },
  { label: "3:5", value: 3 / 5 },
  { label: "10:17", value: 10 / 17 },
  { label: "9:16", value: 9 / 16 },
  { label: "9:21", value: 9 / 21 },
];

/** Tidy a number for display: round to 2dp and drop trailing zeros. */
function formatNum(n: number): string {
  return parseFloat(n.toFixed(2)).toString();
}

/** Space out colons so labels read nicely in the big headline: 16:9 -> 16 : 9. */
function spaceColons(label: string): string {
  return label.replace(/:/g, " : ");
}

interface RatioPayload {
  kind: "ratio";
  ratio: string;
  exact: boolean;
  dimensions: string;
  recommendation: string | null;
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
  // (allowing for sub-pixel rounding), show that name as the headline.
  if (percentOff < 0.2) {
    return {
      kind: "ratio",
      ratio: spaceColons(closest.label),
      exact: true,
      dimensions,
      recommendation: null,
    };
  }

  // Not a common ratio, but the reduced terms are small: it's still an exact,
  // tidy ratio (e.g. 7:4). Show it, and hint at the nearest common ratio if
  // it's close enough to be useful context.
  if (a <= 40 && b <= 40) {
    return {
      kind: "ratio",
      ratio: `${a} : ${b}`,
      exact: true,
      dimensions,
      recommendation:
        percentOff < 2
          ? `Closest common: ${spaceColons(closest.label)} · off by ${percentOff.toFixed(1)}%`
          : null,
    };
  }

  // Otherwise it's a messy ratio: show the decimal form and recommend the
  // closest common ratio.
  return {
    kind: "ratio",
    ratio: `${formatNum(decimal)} : 1`,
    exact: false,
    dimensions,
    recommendation: `≈ ${spaceColons(closest.label)} · off by ${percentOff.toFixed(1)}%`,
  };
}

// --- Selection handling -----------------------------------------------------

function update(): void {
  const selection = figma.currentPage.selection;

  let payload: Payload;
  if (selection.length === 0) {
    payload = { kind: "empty", message: "Select a layer" };
  } else if (selection.length > 1) {
    payload = { kind: "multi", message: "Select a single layer" };
  } else {
    const node = selection[0];
    payload = describeRatio(node.width, node.height);
  }

  figma.ui.postMessage(payload);
}

update();
figma.on("selectionchange", update);
