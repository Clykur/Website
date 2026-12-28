"use client";

import { useEffect, useRef } from "react";
import {
  MARKET_SCRIBBLE_IN_MS,
  MARKET_SCRIBBLE_OUT_MS,
  MARKET_INTRO_OUT_MS,
  type TransitionOrigin,
  easeInOutSine,
  sampleOvalSweep,
} from "@/lib/market-transition";

export type BrushCanvasPhase = "in" | "covered" | "out";
export type BrushCanvasMode = "switch" | "intro";

type BrushCanvasOverlayProps = {
  phase: BrushCanvasPhase;
  mode: BrushCanvasMode;
  origin: TransitionOrigin;
  label: string;
  showLabel: boolean;
};

/**
 * Reads CLYKUR's exact --brand HSL token from CSS variables so zero color hexes
 * are hardcoded inside JavaScript.
 */
function readBrandColor(): string {
  if (typeof window === "undefined") return "hsl(7.2 100% 56.3%)";
  const raw = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue("--brand")
    .trim();
  return raw ? `hsl(${raw})` : "hsl(7.2 100% 56.3%)";
}

/**
 * Draws slender tapered paintbrush bristle tufts strictly at the leading/moving
 * tip of the smooth stroke — keeping the entire body pure, silky, and solid.
 */
function drawBristleTip(
  ctx: CanvasRenderingContext2D,
  samples: ReturnType<typeof sampleOvalSweep>,
  headIdx: number,
  color: string,
  composite: GlobalCompositeOperation,
) {
  const tip = samples[headIdx];
  if (!tip) return;

  const bristleOffsets = [-0.42, -0.26, -0.1, 0.08, 0.25, 0.42];
  const bristleLengths = [0.46, 0.72, 0.92, 0.85, 0.66, 0.42];
  const bristleWidths = [0.09, 0.11, 0.13, 0.12, 0.1, 0.085];

  const tailSteps = 8;
  const startIdx = Math.max(0, headIdx - tailSteps);
  const baseReach = Math.max(46, tip.width * 0.42);

  ctx.save();
  ctx.globalCompositeOperation = composite;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let b = 0; b < bristleOffsets.length; b++) {
    const off = bristleOffsets[b] * tip.width;
    const reach = baseReach * bristleLengths[b];
    const width = Math.max(6, tip.width * bristleWidths[b]);
    const dirX = Math.cos(tip.angle);
    const dirY = Math.sin(tip.angle);

    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(
      samples[startIdx].x + samples[startIdx].nx * off,
      samples[startIdx].y + samples[startIdx].ny * off,
    );
    for (let i = startIdx + 1; i <= headIdx; i++) {
      const s = samples[i];
      ctx.lineTo(s.x + s.nx * off, s.y + s.ny * off);
    }
    ctx.lineTo(tip.x + tip.nx * off + dirX * reach, tip.y + tip.ny * off + dirY * reach);
    ctx.stroke();
  }

  ctx.restore();
}

/** Draws a pure, silky-smooth tapered stroke body from index 0 up to exact progress. */
function drawSmoothBody(
  ctx: CanvasRenderingContext2D,
  samples: ReturnType<typeof sampleOvalSweep>,
  progress: number,
  color: string,
  composite: GlobalCompositeOperation,
) {
  const count = samples.length;
  if (count < 2) return;
  const exact = Math.max(0, Math.min(count - 1, progress * (count - 1)));
  const endIdx = Math.floor(exact);

  ctx.save();
  ctx.globalCompositeOperation = composite;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = 0; i < endIdx; i++) {
    const a = samples[i];
    const b = samples[i + 1];
    ctx.lineWidth = (a.width + b.width) * 0.5;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  const frac = exact - endIdx;
  if (frac > 0.001 && endIdx < count - 1) {
    const a = samples[endIdx];
    const b = samples[endIdx + 1];
    ctx.lineWidth = a.width + (b.width - a.width) * frac;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(a.x + (b.x - a.x) * frac, a.y + (b.y - a.y) * frac);
    ctx.stroke();
  }

  ctx.restore();
  return endIdx;
}

export function BrushCanvasOverlay({
  phase,
  mode,
  origin,
  label,
  showLabel,
}: BrushCanvasOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const brand = readBrandColor();
    const sweepOrigin: TransitionOrigin = {
      ...origin,
      vw,
      vh,
    };
    const samples = sampleOvalSweep(sweepOrigin, 180);

    if (phase === "covered") {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = brand;
      ctx.fillRect(0, 0, vw, vh);
      return;
    }

    const duration =
      phase === "in"
        ? MARKET_SCRIBBLE_IN_MS
        : mode === "intro"
          ? MARKET_INTRO_OUT_MS
          : MARKET_SCRIBBLE_OUT_MS;

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const t = easeInOutSine(rawT);

      ctx.clearRect(0, 0, vw, vh);

      if (phase === "in") {
        // Free-flowing smooth oval stroke paints solid brand orange from button outward.
        const headIdx = drawSmoothBody(ctx, samples, t, brand, "source-over");
        if (typeof headIdx === "number" && rawT < 0.96) {
          drawBristleTip(ctx, samples, headIdx, brand, "source-over");
        }
        // Soft seamless fill-in at the very tail of "in" so corners finish cleanly.
        if (rawT > 0.72) {
          const fillAlpha = easeInOutSine((rawT - 0.72) / 0.28);
          ctx.save();
          ctx.globalAlpha = fillAlpha;
          ctx.fillStyle = brand;
          ctx.fillRect(0, 0, vw, vh);
          ctx.restore();
        }
      } else {
        // "out" (both switch reveal & website open):
        // Fill cleanly in brand orange, then gracefully carve it open using
        // a smooth sweeping oval destination-out brush with bristle tips ONLY at the edge.
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = brand;
        ctx.fillRect(0, 0, vw, vh);

        const headIdx = drawSmoothBody(
          ctx,
          samples,
          t,
          "#000000",
          "destination-out",
        );
        if (typeof headIdx === "number" && rawT < 0.96) {
          drawBristleTip(ctx, samples, headIdx, "#000000", "destination-out");
        }

        // Smooth feather-clear over the final 22% so zero stray orange corners linger.
        if (rawT > 0.78) {
          const fadeOut = easeInOutSine((rawT - 0.78) / 0.22);
          ctx.save();
          ctx.globalCompositeOperation = "destination-out";
          ctx.globalAlpha = fadeOut;
          ctx.fillStyle = "#000000";
          ctx.fillRect(0, 0, vw, vh);
          ctx.restore();
        }
      }

      if (rawT < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [phase, mode, origin]);

  return (
    <div
      aria-hidden="true"
      data-market-scribble={phase}
      data-brush-mode={mode}
      className="clykur-scribble-overlay"
    >
      <canvas ref={canvasRef} className="clykur-scribble-canvas" />
      <div
        className="clykur-scribble-label"
        data-visible={showLabel ? "true" : "false"}
      >
        {label}
      </div>
    </div>
  );
}
