"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { getImageProps } from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_MARKET,
  MARKET_CONFIG,
  type Market,
  type MarketConfig,
  buildMarketCookieString,
  filterMarketQueryParams,
  getEquivalentMarketPath,
  marketForDedicatedPath,
} from "@/lib/market";
import {
  BrushCanvasOverlay,
  type BrushCanvasMode,
  type BrushCanvasPhase,
} from "@/components/market/brush-canvas-overlay";
import {
  MARKET_COMMIT_SAFETY_TIMEOUT_MS,
  MARKET_COVERED_MIN_HOLD_MS,
  MARKET_HERO_ENTERING_ATTR,
  MARKET_HERO_SETTLE_DURATION_MS,
  MARKET_INTRO_HOLD_MS,
  MARKET_INTRO_OUT_MS,
  MARKET_INTRO_SESSION_KEY,
  MARKET_SCRIBBLE_IN_MS,
  MARKET_SCRIBBLE_OUT_MS,
  type TransitionOrigin,
  captureTransitionOrigin,
  prefersReducedMotion,
  waitForNextPaint,
} from "@/lib/market-transition";

type PendingCommit = {
  targetMarket: Market;
  expectedPath: string;
  isSameRoute: boolean;
  resolve: () => void;
  timer: ReturnType<typeof setTimeout>;
};

type BrushState = {
  phase: "idle" | BrushCanvasPhase;
  mode: BrushCanvasMode;
  targetMarket: Market;
  origin: TransitionOrigin;
  showLabel: boolean;
  runId: number;
};

type MarketContextValue = {
  market: Market;
  config: MarketConfig;
  isSwitching: boolean;
  setMarket: (
    nextMarket: Market,
    origin?: TransitionOrigin | HTMLElement | null,
    beforeCommit?: () => void,
  ) => void;
};

const MarketContext = createContext<MarketContextValue>({
  market: DEFAULT_MARKET,
  config: MARKET_CONFIG[DEFAULT_MARKET],
  isSwitching: false,
  setMarket: () => {},
});

const HERO_ROUTE_PATHS = new Set(["/", "/india", "/global"]);

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function persistMarketCookie(market: Market) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const isHttps = window.location.protocol === "https:";
  document.cookie = buildMarketCookieString(market, isHttps);
  document.documentElement.dataset.market = market;
}

function normalizeRoute(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const DEFAULT_ORIGIN: TransitionOrigin = {
  x: 640,
  y: 360,
  vw: 1280,
  vh: 720,
  maxRadius: 735,
};

const IDLE_BRUSH: BrushState = {
  phase: "idle",
  mode: "switch",
  targetMarket: DEFAULT_MARKET,
  origin: DEFAULT_ORIGIN,
  showLabel: false,
  runId: 0,
};

export function MarketProvider({
  initialMarket,
  children,
}: {
  initialMarket: Market;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const cleanPathname = normalizeRoute(pathname);
  const router = useRouter();

  const [market, setMarketState] = useState<Market>(initialMarket);
  const [prevPathname, setPrevPathname] = useState<string>(cleanPathname);
  const [prevInitialMarket, setPrevInitialMarket] =
    useState<Market>(initialMarket);
  const [isSwitching, setIsSwitching] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [brush, setBrush] = useState<BrushState>(IDLE_BRUSH);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [, startTransition] = useTransition();

  const switchingRef = useRef(false);
  const mountedRef = useRef(true);
  const runCounterRef = useRef(0);
  const introStartedRef = useRef(false);
  const pendingCommitRef = useRef<PendingCommit | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync synchronously when RSC delivers an updated initialMarket (after router.refresh()).
  if (prevInitialMarket !== initialMarket) {
    setPrevInitialMarket(initialMarket);
    if (initialMarket !== market && !isSwitching) {
      setMarketState(initialMarket);
    }
  }

  // Sync synchronously when navigating directly to a dedicated regional route (/india or /global).
  if (prevPathname !== cleanPathname) {
    setPrevPathname(cleanPathname);
    const dedicated = marketForDedicatedPath(cleanPathname);
    if (dedicated && dedicated !== market) {
      setMarketState(dedicated);
    }
  }

  const settlePendingCommit = useCallback(() => {
    const pending = pendingCommitRef.current;
    if (!pending) return;
    pendingCommitRef.current = null;
    clearTimeout(pending.timer);
    pending.resolve();
  }, []);

  const cleanupBrush = useCallback(() => {
    if (mountedRef.current) {
      setBrush((prev) => (prev.phase === "idle" ? prev : IDLE_BRUSH));
      setIsSwitching(false);
    }
    switchingRef.current = false;
  }, []);

  const triggerHeroSettle = useCallback(() => {
    if (typeof document === "undefined" || prefersReducedMotion()) return;
    const root = document.documentElement;
    root.removeAttribute(MARKET_HERO_ENTERING_ATTR);
    void root.offsetWidth;
    root.setAttribute(MARKET_HERO_ENTERING_ATTR, "true");
    if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      root.removeAttribute(MARKET_HERO_ENTERING_ATTR);
      settleTimerRef.current = null;
    }, MARKET_HERO_SETTLE_DURATION_MS + 40);
  }, []);

  // Once-per-session free-flowing oval brush reveal when the website opens.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (introStartedRef.current) return;
    introStartedRef.current = true;

    if (prefersReducedMotion()) return;
    try {
      if (window.sessionStorage.getItem(MARKET_INTRO_SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(MARKET_INTRO_SESSION_KEY, "1");
    } catch {
      return;
    }

    const origin = captureTransitionOrigin(null);
    const runId = ++runCounterRef.current;
    let cancelled = false;

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled || !mountedRef.current || switchingRef.current) return;

      void (async () => {
        try {
          setBrush({
            phase: "covered",
            mode: "intro",
            targetMarket: initialMarket,
            origin,
            showLabel: false,
            runId,
          });
          await waitMs(MARKET_INTRO_HOLD_MS);
          if (
            cancelled ||
            !mountedRef.current ||
            runCounterRef.current !== runId
          ) {
            return;
          }
          triggerHeroSettle();
          setBrush((prev) =>
            prev.runId === runId ? { ...prev, phase: "out" } : prev,
          );
          await waitMs(MARKET_INTRO_OUT_MS);
        } finally {
          if (runCounterRef.current === runId) {
            cleanupBrush();
          }
        }
      })();
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [initialMarket, cleanupBrush, triggerHeroSettle]);

  // Resolve pending commit strictly when React commits the destination route or server market.
  useEffect(() => {
    const pending = pendingCommitRef.current;
    if (!pending) return;

    const committed = pending.isSameRoute
      ? initialMarket === pending.targetMarket
      : cleanPathname === normalizeRoute(pending.expectedPath);

    if (committed) {
      void waitForNextPaint().then(() => {
        if (pendingCommitRef.current === pending) {
          settlePendingCommit();
        }
      });
    }
  }, [initialMarket, cleanPathname, settlePendingCommit]);

  // Persist cookie on dedicated URL visits and keep data-market aligned.
  useEffect(() => {
    const dedicated = marketForDedicatedPath(cleanPathname);
    if (dedicated) {
      persistMarketCookie(dedicated);
      return;
    }
    document.documentElement.dataset.market = market;
  }, [cleanPathname, market]);

  // Cleanup on unmount & tab hide so no overlay can ever get stuck.
  useEffect(() => {
    mountedRef.current = true;
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden" && switchingRef.current) {
        settlePendingCommit();
        cleanupBrush();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      mountedRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      settlePendingCommit();
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      if (typeof document !== "undefined") {
        document.documentElement.removeAttribute(MARKET_HERO_ENTERING_ATTR);
      }
    };
  }, [cleanupBrush, settlePendingCommit]);

  // Warm opposite market route & hero image silently via Image() (no unused <link preload> warnings).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!HERO_ROUTE_PATHS.has(cleanPathname)) return;

    const opposite: Market = market === "india" ? "global" : "india";
    const oppositeRoute = MARKET_CONFIG[opposite].dedicatedPath;

    let idleHandle: number | null = null;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

    const runPrefetch = () => {
      router.prefetch(oppositeRoute);
      const { props } = getImageProps({
        src: MARKET_CONFIG[opposite].heroImage,
        alt: "",
        fill: true,
        sizes: "100vw",
        quality: 90,
      });
      if (props.srcSet) {
        const img = new window.Image();
        img.decoding = "async";
        if (props.sizes) img.sizes = props.sizes;
        img.srcset = props.srcSet;
      }
    };

    if ("requestIdleCallback" in window) {
      idleHandle = (
        window as Window & {
          requestIdleCallback: (
            cb: () => void,
            opts?: { timeout: number },
          ) => number;
        }
      ).requestIdleCallback(runPrefetch, { timeout: 1500 });
    } else {
      timeoutHandle = setTimeout(runPrefetch, 450);
    }

    return () => {
      if (idleHandle !== null && "cancelIdleCallback" in window) {
        (
          window as Window & { cancelIdleCallback: (id: number) => void }
        ).cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle) clearTimeout(timeoutHandle);
    };
  }, [market, cleanPathname, router]);

  const dispatchMarketCommit = useCallback(
    (nextMarket: Market, beforeCommit?: () => void): Promise<void> => {
      persistMarketCookie(nextMarket);
      setMarketState(nextMarket);

      const { path: destPath, isSameRoute } = getEquivalentMarketPath(
        cleanPathname,
        nextMarket,
      );
      const safeQuery =
        typeof window !== "undefined"
          ? filterMarketQueryParams(window.location.search)
          : "";

      beforeCommit?.();

      return new Promise<void>((resolve) => {
        const timer = setTimeout(() => {
          if (pendingCommitRef.current?.targetMarket === nextMarket) {
            settlePendingCommit();
          }
        }, MARKET_COMMIT_SAFETY_TIMEOUT_MS);

        pendingCommitRef.current = {
          targetMarket: nextMarket,
          expectedPath: destPath,
          isSameRoute,
          resolve,
          timer,
        };

        startTransition(() => {
          try {
            if (!isSameRoute) {
              router.push(`${destPath}${safeQuery}`);
            } else {
              router.refresh();
            }
          } catch {
            settlePendingCommit();
          }
        });
      });
    },
    [cleanPathname, router, settlePendingCommit],
  );

  const announceMarket = useCallback((nextMarket: Market) => {
    setAnnouncement(
      nextMarket === "global"
        ? "Switched to Global market"
        : "Switched to India market",
    );
  }, []);

  const setMarket = useCallback(
    (
      nextMarket: Market,
      originInput?: TransitionOrigin | HTMLElement | null,
      beforeCommit?: () => void,
    ) => {
      if (switchingRef.current) return;
      if (nextMarket === market) return;

      // Reduced motion: instant switch with zero brush animation.
      if (prefersReducedMotion()) {
        switchingRef.current = true;
        setIsSwitching(true);
        void dispatchMarketCommit(nextMarket, beforeCommit).finally(() => {
          announceMarket(nextMarket);
          cleanupBrush();
        });
        return;
      }

      const origin: TransitionOrigin =
        originInput && "maxRadius" in originInput
          ? originInput
          : captureTransitionOrigin(
              originInput instanceof HTMLElement ? originInput : null,
            );

      const runId = ++runCounterRef.current;
      switchingRef.current = true;
      setIsSwitching(true);

      // Silky Retina canvas oval paintbrush sweep from exact clicked origin.
      void (async () => {
        try {
          setBrush({
            phase: "in",
            mode: "switch",
            targetMarket: nextMarket,
            origin,
            showLabel: false,
            runId,
          });

          const commitPromise = dispatchMarketCommit(nextMarket, beforeCommit);
          await waitMs(MARKET_SCRIBBLE_IN_MS);

          if (!mountedRef.current || runCounterRef.current !== runId) return;
          setBrush((prev) =>
            prev.runId === runId
              ? { ...prev, phase: "covered", showLabel: true }
              : prev,
          );

          await Promise.all([commitPromise, waitMs(MARKET_COVERED_MIN_HOLD_MS)]);

          if (!mountedRef.current || runCounterRef.current !== runId) return;
          triggerHeroSettle();
          setBrush((prev) =>
            prev.runId === runId
              ? { ...prev, phase: "out", showLabel: false }
              : prev,
          );

          await waitMs(MARKET_SCRIBBLE_OUT_MS);
          announceMarket(nextMarket);
        } finally {
          if (runCounterRef.current === runId) {
            cleanupBrush();
          }
        }
      })();
    },
    [
      market,
      dispatchMarketCommit,
      announceMarket,
      cleanupBrush,
      triggerHeroSettle,
    ],
  );

  const value = useMemo<MarketContextValue>(
    () => ({
      market,
      config: MARKET_CONFIG[market],
      isSwitching,
      setMarket,
    }),
    [market, isSwitching, setMarket],
  );

  const brushPortal =
    isMounted && brush.phase !== "idle"
      ? createPortal(
          <BrushCanvasOverlay
            phase={brush.phase}
            mode={brush.mode}
            origin={brush.origin}
            label={brush.targetMarket === "global" ? "GLOBAL" : "INDIA"}
            showLabel={brush.showLabel}
          />,
          document.body,
        )
      : null;

  return (
    <MarketContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>
      {brushPortal}
    </MarketContext.Provider>
  );
}

export function useMarket(): MarketContextValue {
  return useContext(MarketContext);
}
