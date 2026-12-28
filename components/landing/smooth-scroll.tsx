"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Smooth wheel/trackpad scrolling via Lenis on desktop/tablet pointer devices.
 * Mobile and touch input keep native compositor momentum scrolling (syncTouch: false)
 * for instant, zero-latency flicks across iOS, Android, iPads, and touch laptops.
 * Respects prefers-reduced-motion. Zero GSAP bundle overhead.
 */
export function SmoothScroll({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const loadTokenRef = useRef(0);

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    const cleanupInstance = () => {
      resizeObserver?.disconnect();
      resizeObserver = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setLenis(null);
    };

    const apply = () => {
      cleanupInstance();
      loadTokenRef.current += 1;
      const loadToken = loadTokenRef.current;

      // Native hardware momentum scrolling on phones and when reduced motion is requested.
      if (mobileMq.matches || reducedMotionMq.matches) {
        return;
      }

      void (async () => {
        await import("lenis/dist/lenis.css");
        const { default: LenisCtor } = await import("lenis");
        if (
          cancelled ||
          mobileMq.matches ||
          reducedMotionMq.matches ||
          loadToken !== loadTokenRef.current
        ) {
          return;
        }

        const instance = new LenisCtor({
          autoRaf: true,
          autoResize: true,
          // Pure lerp (no conflicting duration) gives crisp, responsive wheel & trackpad inertia.
          lerp: 0.125,
          smoothWheel: true,
          wheelMultiplier: 1,
          // Keep native touch scrolling on iPads/tablets/touch laptops (never rubbery or delayed).
          syncTouch: false,
          anchors: true,
          prevent: (node) =>
            Boolean(
              node.closest?.("[data-lenis-prevent]") ||
                node.closest?.("[role='dialog']"),
            ),
        });

        lenisRef.current = instance;
        setLenis(instance);

        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(() => {
            instance.resize();
          });
          resizeObserver.observe(document.documentElement);
        }
      })();
    };

    apply();
    mobileMq.addEventListener("change", apply);
    reducedMotionMq.addEventListener("change", apply);
    return () => {
      cancelled = true;
      mobileMq.removeEventListener("change", apply);
      reducedMotionMq.removeEventListener("change", apply);
      cleanupInstance();
    };
  }, []);

  // Recalculate scroll bounds promptly after client-side route transitions.
  useEffect(() => {
    const instance = lenisRef.current;
    if (!instance) return;
    const rafId = requestAnimationFrame(() => {
      instance.resize();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
