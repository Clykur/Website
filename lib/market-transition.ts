export type TransitionOrigin = {
  x: number;
  y: number;
  vw: number;
  vh: number;
  maxRadius: number;
};

export type OvalSample = {
  x: number;
  y: number;
  angle: number;
  /** Normal vector perpendicular to stroke motion */
  nx: number;
  ny: number;
  /** Smoothly tapered stroke thickness at normalized progress t */
  width: number;
};

export const MARKET_INDICATOR_DURATION_MS = 220;
/** Smooth, free-flowing lazy pacing using sine easing for zero-jerk motion. */
export const MARKET_SCRIBBLE_IN_MS = 950;
export const MARKET_COVERED_MIN_HOLD_MS = 850;
export const MARKET_SCRIBBLE_OUT_MS = 900;
export const MARKET_INTRO_HOLD_MS = 320;
export const MARKET_INTRO_OUT_MS = 1100;
export const MARKET_HERO_SETTLE_DURATION_MS = 480;
export const MARKET_TRANSITION_EASING = "cubic-bezier(0.37, 0, 0.63, 1)";
/**
 * Safety valve ONLY (never used as primary commit detection):
 * ensures slow networks or aborted navigations cannot leave UI locked.
 */
export const MARKET_COMMIT_SAFETY_TIMEOUT_MS = 4500;

export const MARKET_HERO_ENTERING_ATTR = "data-market-entering";
export const MARKET_INTRO_SESSION_KEY = "clykur_intro_brush_seen";

/** Classic free-flowing sine ease-in-out: zero harsh acceleration or braking. */
export function easeInOutSine(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return -(Math.cos(Math.PI * clamped) - 1) / 2 || 0;
}

/** Computes the exact radius needed to cover every viewport corner from (x, y). */
export function computeRevealRadius(
  x: number,
  y: number,
  viewportWidth: number,
  viewportHeight: number,
): number {
  const dx = Math.max(Math.abs(x), Math.abs(viewportWidth - x));
  const dy = Math.max(Math.abs(y), Math.abs(viewportHeight - y));
  return Math.ceil(Math.hypot(dx, dy));
}

/** Captures viewport-relative center of the clicked market switcher control. */
export function captureTransitionOrigin(
  element: HTMLElement | null | undefined,
): TransitionOrigin {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 720;

  if (!element) {
    const x = vw / 2;
    const y = vh / 2;
    return { x, y, vw, vh, maxRadius: computeRevealRadius(x, y, vw, vh) };
  }

  const rect = element.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  return { x, y, vw, vh, maxRadius: computeRevealRadius(x, y, vw, vh) };
}

/**
 * Generates an evenly spaced, gracefully flowing oval-ribbon path across the
 * viewport. Starting near the clicked button, the ribbon glides in a generous
 * open sweeping oval arc (never a tight coil with sharp crescent holes), then
 * swells smoothly to cover or uncover the entire viewport cleanly.
 */
export function sampleOvalSweep(
  origin: TransitionOrigin,
  sampleCount = 160,
): OvalSample[] {
  const { x, y, vw, vh } = origin;
  const cx = vw * 0.5;
  const cy = vh * 0.5;
  const diag = Math.hypot(vw, vh);

  const direction = x >= cx ? -1 : 1;
  const startAngle = Math.atan2(y - cy, x - cx);
  // 2.15 generous open oval sweeps: graceful, recognizable, and free-flowing.
  const totalAngle = direction * Math.PI * 2 * 2.15;
  const tilt = direction * -0.18;
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);

  const baseWidth = Math.max(150, diag * 0.24);
  const finalWidth = Math.max(baseWidth * 2.1, diag * 0.62);

  const raw: Array<{ x: number; y: number; width: number }> = [];

  for (let i = 0; i <= sampleCount; i++) {
    const t = i / sampleCount;
    // Start smoothly at click button, glide gracefully to centered broad oval.
    const centerPull = easeInOutSine(Math.min(1, t * 1.65));
    const loopCx = x + (cx - x) * centerPull;
    const loopCy = y + (cy - y) * centerPull;

    // Open sweeping oval radii expanding smoothly from exact click origin (0, 0).
    const radiusProgress = Math.pow(t, 0.78);
    const rx = vw * 0.66 * radiusProgress;
    const ry = vh * 0.68 * radiusProgress;

    const theta = startAngle + totalAngle * t;
    const lx = Math.cos(theta) * rx;
    const ly = Math.sin(theta) * ry;

    const px = loopCx + lx * cosTilt - ly * sinTilt;
    const py = loopCy + lx * sinTilt + ly * cosTilt;

    // Gentle fluid swell: starts soft & expressive, opens broad enough to fill cleanly.
    const widthEase = Math.pow(t, 1.35);
    const width = baseWidth * (0.62 + 0.38 * Math.min(1, t * 3)) + (finalWidth - baseWidth) * widthEase;

    raw.push({ x: px, y: py, width });
  }

  return raw.map((pt, i) => {
    const prev = raw[Math.max(0, i - 1)];
    const next = raw[Math.min(raw.length - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const angle = Math.atan2(dy, dx);
    const len = Math.hypot(dx, dy) || 1;
    return {
      x: pt.x,
      y: pt.y,
      angle,
      nx: -dy / len,
      ny: dx / len,
      width: pt.width,
    };
  });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Resolves after two animation frames so the browser has painted committed DOM. */
export function waitForNextPaint(): Promise<void> {
  return new Promise((resolve) => {
    if (
      typeof window === "undefined" ||
      typeof window.requestAnimationFrame !== "function"
    ) {
      resolve();
      return;
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve());
    });
  });
}
