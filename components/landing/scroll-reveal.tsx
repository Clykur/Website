"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Lightweight GPU-composited reveal using IntersectionObserver + CSS transitions.
 * Replaces GSAP ScrollTrigger scrub loops to eliminate scroll-jank and bundle weight.
 * Elements stay readable immediately if JS is delayed or reduced motion is preferred.
 */
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const items = Array.from(
      element.querySelectorAll<HTMLElement>("[data-reveal-item]"),
    );
    if (items.length === 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      for (const el of items) {
        el.style.opacity = "1";
        el.style.transform = "translate3d(0, 0, 0)";
      }
      return;
    }

    const revealItems = () => {
      items.forEach((el, index) => {
        const delayMs = Math.min(index * 45, 220);
        el.style.transition = `transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;
        el.style.transform = "translate3d(0, 0, 0)";
        el.style.opacity = "1";
      });
    };

    const rect = element.getBoundingClientRect();
    const alreadyVisible =
      rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
    if (alreadyVisible) {
      revealItems();
      return;
    }

    for (const el of items) {
      el.style.transform = "translate3d(0, 18px, 0)";
      el.style.opacity = "0.01";
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealItems();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
