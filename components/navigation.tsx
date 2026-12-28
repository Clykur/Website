"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { MarketSelector } from "@/components/market/market-selector";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
} from "@/lib/site-config";
import {
  flattenGroupItems,
  NAV_STRUCTURE,
  type NavGroup,
  type NavItem,
} from "@/lib/site-navigation";
import { cn } from "@/lib/utils";

const PAGE_SECTION_ORDER = [
  "services",
  "how-we-build",
  "why-ai-native",
  "ai-capabilities",
  "technology-stack",
  "client-works",
  "about",
  "case-studies",
  "trust",
  "faq",
  "contact",
] as const;

const NAV_GROUP_META: Record<
  string,
  { eyebrow: string; summary: string; footerLink?: { href: string; label: string } }
> = {
  services: {
    eyebrow: "Capabilities",
    summary: "Custom software engineered in-house, end to end.",
    footerLink: { href: "/services", label: "Explore all services" },
  },
  work: {
    eyebrow: "Showcase",
    summary: "Internal builds, prototypes, and architecture breakdowns.",
  },
  industries: {
    eyebrow: "Sectors",
    summary: "Product engineering tailored to domain constraints.",
    footerLink: { href: "/industries", label: "View all industries" },
  },
  resources: {
    eyebrow: "Learn",
    summary: "Practical guides, FAQs, and how delivery works.",
  },
  company: {
    eyebrow: "CLYKUR",
    summary: "Founder-led sole proprietorship based in Bengaluru.",
  },
};

const NAV_ITEM_DESCRIPTIONS: Record<string, string> = {
  "svc-web": "Fast, accessible web apps and business platforms.",
  "svc-mobile": "Cross-platform mobile apps built for reliability.",
  "svc-product": "Full-stack architecture from spec to production.",
  "svc-mvp": "Scoped first releases ready to test with real users.",
  "work-portfolio": "Internal builds, prototypes, and UI systems.",
  "work-cases": "Technical walkthroughs and design decisions.",
  "ind-saas": "Multi-tenant dashboards, billing, and role access.",
  "ind-startups": "Focused build cycles for early product launches.",
  "ind-health": "Privacy-conscious clinic and patient interfaces.",
  "ind-edu": "Course platforms, portals, and workflow tools.",
  "ind-fintech": "Secure web tools and structured data flows.",
  "res-blog": "Engineering guides on MVPs, stacks, and security.",
  "res-faq": "Answers on pricing bands, ownership, and process.",
  "res-process": "Written milestones, review cycles, and handover.",
  "co-about": "Background, principles, and registration details.",
  "co-careers": "Current staffing status and open role updates.",
  "co-contact": "Send a project brief in INR or USD bands.",
};

function mapScrollSectionToNavId(raw: string): string {
  if (!raw) return "";
  if (raw === "how-we-build") return "process";
  const navSectionIds = new Set([
    "services",
    "about",
    "process",
    "client-works",
    "case-studies",
    "faq",
    "trust",
    "contact",
  ]);
  return navSectionIds.has(raw) ? raw : "";
}

function isNavItemActive(
  item: NavItem,
  pathname: string,
  activeSection: string,
): boolean {
  const href = item.href;
  if (href.startsWith("/#")) {
    const sectionId = href.slice(2);
    return pathname === "/" && activeSection === sectionId;
  }
  if (href === "/") return pathname === "/";
  if (pathname === href) return true;
  if (href === "/services")
    return pathname === "/services" || pathname.startsWith("/services/");
  if (href === "/careers")
    return pathname === "/careers" || pathname.startsWith("/careers/");
  if (href.startsWith("/industries/")) return pathname === href;
  if (href.startsWith("/blog"))
    return pathname === href || pathname.startsWith("/blog/");
  return false;
}

function groupContainsActive(
  group: NavGroup,
  activeSection: string,
  pathname: string,
): boolean {
  return flattenGroupItems(group).some((i) =>
    isNavItemActive(i, pathname, activeSection),
  );
}

function getOpenNavGroup(openId: string | null): NavGroup | null {
  if (!openId) return null;
  const block = NAV_STRUCTURE.find(
    (b) => b.type === "group" && b.id === openId,
  );
  return block && block.type === "group" ? block : null;
}

function DesktopDropdownPanel({
  group,
  activeSection,
  pathname,
  onPick,
}: {
  group: NavGroup;
  activeSection: string;
  pathname: string;
  onPick: () => void;
}) {
  const meta = NAV_GROUP_META[group.id] ?? {
    eyebrow: group.label,
    summary: "",
  };
  const allItems = flattenGroupItems(group);
  const linkItems = allItems.filter(
    (i) => !i.label.toLowerCase().includes("view all"),
  );
  const footerLink = meta.footerLink;
  const footerActive = footerLink ? pathname === footerLink.href : false;

  // Include footerLink as a closing grid tile when it fills an odd 3-col row cleanly (e.g., Industries: 5 + 1 = 6).
  const foldFooterIntoGrid = Boolean(footerLink && linkItems.length === 5);
  const gridColClass =
    linkItems.length === 2
      ? "grid-cols-2"
      : linkItems.length === 3
        ? "grid-cols-1 md:grid-cols-3"
        : linkItems.length === 4
          ? "grid-cols-2"
          : "grid-cols-2 lg:grid-cols-3";

  return (
    <div className="overflow-hidden rounded-2xl border border-foreground/[0.09] bg-surface-base shadow-[0_24px_60px_-24px_rgba(10,10,10,0.18)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-4 border-b border-foreground/[0.07] bg-secondary/75 px-6 py-5 lg:col-span-4 lg:border-b-0 lg:border-r lg:px-7 lg:py-6">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
              {meta.eyebrow}
            </p>
            <p className="mt-1.5 font-poppins text-[17px] font-medium tracking-[-0.02em] text-foreground">
              {group.label}
            </p>
            {meta.summary ? (
              <p className="mt-1.5 max-w-xs text-[13px] leading-[1.6] text-foreground/[0.58]">
                {meta.summary}
              </p>
            ) : null}
          </div>

          {footerLink && !foldFooterIntoGrid ? (
            <Link
              href={footerLink.href}
              role="menuitem"
              onClick={onPick}
              className={cn(
                "group/footer inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                footerActive
                  ? "text-brand"
                  : "text-foreground/[0.78] hover:text-brand",
              )}
            >
              <span>{footerLink.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-brand transition-transform duration-200 group-hover/footer:-translate-y-0.5 group-hover/footer:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
          ) : null}
        </div>

        <ul
          className={cn(
            "grid gap-px bg-foreground/[0.07] lg:col-span-8",
            gridColClass,
          )}
        >
          {linkItems.map((item) => {
            const itemActive = isNavItemActive(item, pathname, activeSection);
            const desc = NAV_ITEM_DESCRIPTIONS[item.id];

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  role="menuitem"
                  onClick={onPick}
                  className={cn(
                    "group/nav-row flex h-full min-h-[5.5rem] flex-col justify-between px-5 py-4 transition-colors duration-150 focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35 lg:px-6 lg:py-5",
                    itemActive
                      ? "bg-brand/[0.05]"
                      : "bg-surface-base hover:bg-secondary/65",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "font-poppins text-[14.5px] font-medium leading-snug tracking-[-0.015em] transition-colors",
                        itemActive
                          ? "text-brand"
                          : "text-foreground group-hover/nav-row:text-brand",
                      )}
                    >
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/nav-row:-translate-y-0.5 group-hover/nav-row:translate-x-0.5",
                        itemActive
                          ? "text-brand"
                          : "text-foreground/[0.3] group-hover/nav-row:text-brand",
                      )}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </div>
                  {desc ? (
                    <p className="mt-1.5 text-left text-[12.5px] leading-[1.5] text-foreground/[0.54]">
                      {desc}
                    </p>
                  ) : null}
                </Link>
              </li>
            );
          })}

          {footerLink && foldFooterIntoGrid ? (
            <li>
              <Link
                href={footerLink.href}
                role="menuitem"
                onClick={onPick}
                className={cn(
                  "group/footer flex h-full min-h-[5.5rem] flex-col justify-between px-5 py-4 transition-colors duration-150 focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35 lg:px-6 lg:py-5",
                  footerActive
                    ? "bg-brand/[0.06]"
                    : "bg-secondary/55 hover:bg-secondary",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "font-poppins text-[14.5px] font-medium leading-snug tracking-[-0.015em] transition-colors",
                      footerActive
                        ? "text-brand"
                        : "text-foreground/[0.82] group-hover/footer:text-brand",
                    )}
                  >
                    {footerLink.label}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand transition-transform duration-200 group-hover/footer:-translate-y-0.5 group-hover/footer:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </div>
                <p className="mt-1.5 text-left text-[12.5px] leading-[1.5] text-foreground/[0.52]">
                  Browse every sector we support.
                </p>
              </Link>
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}

export function Navigation() {
  const pathname = usePathname() ?? "";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navActiveSection = pathname === "/" ? activeSection : "";
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenGroup, setMobileOpenGroup] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const wasMobileMenuOpenRef = useRef(false);

  const focusFirstMenuItem = () => {
    requestAnimationFrame(() => {
      const first = desktopMenuRef.current?.querySelector<HTMLElement>(
        '[role="menuitem"]',
      );
      first?.focus();
    });
  };

  const handleTriggerKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    blockId: string,
  ) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpenDropdown(blockId);
      focusFirstMenuItem();
    } else if (e.key === "Escape" && openDropdown === blockId) {
      e.preventDefault();
      setOpenDropdown(null);
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      desktopMenuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]',
      ) ?? [],
    );
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = items[(currentIndex + 1) % items.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = items[(currentIndex - 1 + items.length) % items.length];
      prev?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    } else if (e.key === "Escape" && openDropdown) {
      e.preventDefault();
      const activeTrigger = triggerRefs.current[openDropdown];
      setOpenDropdown(null);
      activeTrigger?.focus();
    }
  };

  // Close menus cleanly when route changes (no effect needed).
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
    setMobileOpenGroup(null);
    setOpenDropdown(null);
  }

  useEffect(() => {
    if (isMobileMenuOpen) {
      wasMobileMenuOpenRef.current = true;
      const drawer = mobileDrawerRef.current;
      if (!drawer) return;
      const focusableSelector =
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const firstFocusable =
        drawer.querySelector<HTMLElement>(focusableSelector);
      firstFocusable?.focus();

      const handleTrap = (e: KeyboardEvent) => {
        if (e.key !== "Tab") return;
        const focusables = Array.from(
          drawer.querySelectorAll<HTMLElement>(focusableSelector),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };

      document.addEventListener("keydown", handleTrap);
      return () => document.removeEventListener("keydown", handleTrap);
    } else if (wasMobileMenuOpenRef.current) {
      wasMobileMenuOpenRef.current = false;
      mobileToggleRef.current?.focus();
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const sentinel = document.getElementById("nav-scroll-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setIsScrolled(!e.isIntersecting);
      },
      { root: null, threshold: 0 },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const NAV_OFFSET = 140;

    const updateActiveFromSections = () => {
      const y = window.scrollY;
      const activationPoint = y + NAV_OFFSET;
      let currentRaw = "";

      for (const id of PAGE_SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (activationPoint >= top) {
          currentRaw = id;
        }
      }

      setActiveSection(mapScrollSectionToNavId(currentRaw));
    };

    const io = new IntersectionObserver(
      () => {
        updateActiveFromSections();
      },
      {
        root: null,
        rootMargin: `-${NAV_OFFSET}px 0px -45% 0px`,
        threshold: 0,
      },
    );

    for (const id of PAGE_SECTION_ORDER) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }

    updateActiveFromSections();

    const onLayout = () => updateActiveFromSections();
    window.addEventListener("hashchange", onLayout);
    window.addEventListener("resize", onLayout);

    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", onLayout);
      window.removeEventListener("resize", onLayout);
    };
  }, [pathname]);

  const iconStroke = 1.65;
  const openNavGroup = getOpenNavGroup(openDropdown);

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed left-0 right-0 top-0 z-[100] transform-gpu transition-[background-color,border-color,box-shadow] duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
        isScrolled
          ? "border-b border-foreground/[0.07] bg-surface-base/[0.9] shadow-[0_8px_28px_-14px_rgba(10,10,10,0.08)] backdrop-blur-md supports-[backdrop-filter]:bg-surface-base/[0.82]"
          : "border-b border-transparent bg-gradient-to-b from-surface-base via-surface-base/85 to-surface-base/0",
      )}
    >
      <div className="clykur-container">
        <div
          ref={dropdownContainerRef}
          onMouseLeave={() => setOpenDropdown(null)}
          onBlur={(e) => {
            if (
              openDropdown &&
              !dropdownContainerRef.current?.contains(
                e.relatedTarget as Node | null,
              )
            ) {
              setOpenDropdown(null);
            }
          }}
          className="relative flex h-16 items-center justify-between gap-2 md:h-20"
        >
          <Link
            href="/"
            className="relative z-[102] flex shrink-0 items-center py-1"
            aria-label="CLYKUR home"
          >
            <Image
              src="/ClykurLogo.png"
              alt="CLYKUR"
              width={1192}
              height={392}
              className="h-9 w-auto object-contain sm:h-10 md:h-8 lg:h-10 xl:h-11"
              priority
              unoptimized
            />
          </Link>

          <div className="z-[101] hidden flex-1 justify-center px-2 md:flex lg:px-6">
            <div className="w-max max-w-full">
              <div className="flex items-center justify-center gap-0.5 lg:gap-1">
                {NAV_STRUCTURE.map((block) => {
                  if (block.type === "link") {
                    const isActive = isNavItemActive(
                      {
                        href: block.href,
                        label: block.label,
                        id: block.id,
                        icon: Menu,
                      },
                      pathname,
                      navActiveSection,
                    );

                    return (
                      <Link
                        key={block.id}
                        href={block.href}
                        className={cn(
                          "group relative shrink-0 rounded-lg px-2 py-2 text-[12px] font-medium tracking-[-0.01em] transition-colors duration-200 lg:px-3 lg:text-[13px]",
                          isActive
                            ? "text-foreground"
                            : "text-foreground/[0.56] hover:text-foreground",
                        )}
                      >
                        <span className="relative z-10 whitespace-nowrap">
                          {block.label}
                        </span>
                        <span
                          className={cn(
                            "pointer-events-none absolute bottom-0.5 left-2 right-2 h-[2px] origin-center rounded-full bg-brand transition-[transform,opacity] duration-250 lg:left-3 lg:right-3",
                            isActive
                              ? "scale-x-100 opacity-100"
                              : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100",
                          )}
                          aria-hidden
                        />
                      </Link>
                    );
                  }

                  const isOpen = openDropdown === block.id;
                  const groupActive = groupContainsActive(
                    block,
                    navActiveSection,
                    pathname ?? "",
                  );
                  return (
                    <div key={block.id} className="relative">
                      <button
                        ref={(el) => {
                          triggerRefs.current[block.id] = el;
                        }}
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        onMouseEnter={() => setOpenDropdown(block.id)}
                        onKeyDown={(e) => handleTriggerKeyDown(e, block.id)}
                        onClick={() =>
                          setOpenDropdown((d) =>
                            d === block.id ? null : block.id,
                          )
                        }
                        className={cn(
                          "group relative flex shrink-0 items-center gap-1 rounded-lg px-2 py-2 text-left text-[12px] font-medium tracking-[-0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 lg:gap-1.5 lg:px-3 lg:text-[13px]",
                          groupActive || isOpen
                            ? "text-foreground"
                            : "text-foreground/[0.56] hover:text-foreground",
                        )}
                      >
                        <span className="whitespace-nowrap">{block.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 shrink-0 opacity-55 transition-transform duration-200",
                            isOpen && "rotate-180 text-brand opacity-100",
                          )}
                          strokeWidth={iconStroke}
                          aria-hidden
                        />
                        <span
                          className={cn(
                            "pointer-events-none absolute bottom-0.5 left-2 right-2 h-[2px] origin-center rounded-full bg-brand transition-[transform,opacity] duration-250 lg:left-3 lg:right-3",
                            groupActive || isOpen
                              ? "scale-x-100 opacity-100"
                              : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100",
                          )}
                          aria-hidden
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {openNavGroup ? (
              <div className="absolute inset-x-0 top-full z-[110] hidden pt-2 md:block">
                <motion.div
                  ref={desktopMenuRef}
                  key={openNavGroup.id}
                  role="menu"
                  aria-label={`${openNavGroup.label} menu`}
                  onKeyDown={handleMenuKeyDown}
                  initial={{ opacity: 0, y: 6, scale: 0.992 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.995 }}
                  transition={{
                    duration: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="origin-top"
                >
                  <DesktopDropdownPanel
                    group={openNavGroup}
                    activeSection={navActiveSection}
                    pathname={pathname ?? ""}
                    onPick={() => setOpenDropdown(null)}
                  />
                </motion.div>
              </div>
            ) : null}
          </AnimatePresence>

          <div className="relative z-[102] ml-auto flex shrink-0 items-center gap-2 lg:gap-3">
            <MarketSelector variant="navbar" className="hidden md:inline-flex" />
            <Link
              href="/contact#inquiry-form"
              className={cn(
                primaryGradientCtaClassName,
                "hidden shrink-0 whitespace-nowrap !px-3.5 !py-2 text-[12px] lg:inline-flex xl:!px-5",
              )}
            >
              Start a project
            </Link>
          </div>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((p) => !p)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "relative z-[101] -mr-2 flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 md:hidden",
              isMobileMenuOpen
                ? "text-foreground"
                : "text-foreground/75 hover:text-brand",
            )}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.85} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.85} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[98] bg-foreground/[0.18] backdrop-blur-[2px] md:hidden"
              aria-label="Close menu"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              ref={mobileDrawerRef}
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ opacity: 0, y: -10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 right-0 top-[4.5rem] z-[99] mx-3 flex max-h-[min(82vh,calc(100dvh-5.5rem))] flex-col overflow-hidden rounded-2xl border border-foreground/[0.09] bg-surface-base shadow-[0_24px_64px_-24px_rgba(10,10,10,0.22)] md:hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-foreground/[0.07] bg-secondary/70 px-4 py-3">
                <MarketSelector
                  variant="mobile"
                  onSelect={() => setIsMobileMenuOpen(false)}
                />
              </div>

              <div className="flex-1 divide-y divide-foreground/[0.07] overflow-y-auto">
                {NAV_STRUCTURE.map((block) => {
                  if (block.type === "link") {
                    return (
                      <Link
                        key={block.id}
                        href={block.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex min-h-[52px] items-center justify-between px-5 py-3.5 text-[15.5px] font-medium tracking-[-0.015em] text-foreground transition-colors hover:bg-secondary/60"
                      >
                        {block.label}
                        <ArrowUpRight
                          className="h-4 w-4 text-foreground/35"
                          aria-hidden
                        />
                      </Link>
                    );
                  }

                  const expanded = mobileOpenGroup === block.id;
                  const groupActive = groupContainsActive(
                    block,
                    navActiveSection,
                    pathname ?? "",
                  );
                  const panelId = `mobile-group-${block.id}`;
                  const items = flattenGroupItems(block);

                  return (
                    <div key={block.id}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() =>
                          setMobileOpenGroup((g) =>
                            g === block.id ? null : block.id,
                          )
                        }
                        className={cn(
                          "flex min-h-[54px] w-full items-center justify-between px-5 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35",
                          expanded ? "bg-secondary/55" : "bg-surface-base hover:bg-secondary/40",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "font-poppins text-[15.5px] font-medium tracking-[-0.015em]",
                              groupActive || expanded
                                ? "text-foreground"
                                : "text-foreground/[0.85]",
                            )}
                          >
                            {block.label}
                          </span>
                          {groupActive ? (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-brand"
                              aria-hidden
                            />
                          ) : null}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-foreground/45 transition-transform duration-200",
                            expanded && "rotate-180 text-brand",
                          )}
                          strokeWidth={2}
                          aria-hidden
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded ? (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden border-t border-foreground/[0.06] bg-secondary/45"
                          >
                            <ul className="divide-y divide-foreground/[0.05]">
                              {items.map((item) => {
                                const itemActive = isNavItemActive(
                                  item,
                                  pathname ?? "",
                                  navActiveSection,
                                );
                                const desc = NAV_ITEM_DESCRIPTIONS[item.id];
                                return (
                                  <li key={item.id}>
                                    <Link
                                      href={item.href}
                                      onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setMobileOpenGroup(null);
                                      }}
                                      className={cn(
                                        "flex min-h-[48px] items-center justify-between gap-3 px-5 py-3 transition-colors active:bg-secondary",
                                        itemActive
                                          ? "bg-brand/[0.05]"
                                          : "hover:bg-secondary/75",
                                      )}
                                    >
                                      <div className="min-w-0">
                                        <p
                                          className={cn(
                                            "font-poppins text-[14px] font-medium leading-snug",
                                            itemActive
                                              ? "text-brand"
                                              : "text-foreground/[0.88]",
                                          )}
                                        >
                                          {item.label}
                                        </p>
                                        {desc ? (
                                          <p className="mt-0.5 text-[12px] leading-snug text-foreground/[0.52]">
                                            {desc}
                                          </p>
                                        ) : null}
                                      </div>
                                      <ArrowUpRight
                                        className={cn(
                                          "h-3.5 w-3.5 shrink-0",
                                          itemActive
                                            ? "text-brand"
                                            : "text-foreground/[0.3]",
                                        )}
                                        aria-hidden
                                      />
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="shrink-0 border-t border-foreground/[0.08] bg-secondary/50 p-4">
                <Link
                  href="/contact#inquiry-form"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    primaryGradientCtaClassName,
                    "w-full justify-center py-3",
                  )}
                >
                  Start a project
                </Link>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12px] text-foreground/[0.56]">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-brand"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <span className="text-foreground/25" aria-hidden>
                    ·
                  </span>
                  <a
                    href={`tel:${CONTACT_PHONE_E164}`}
                    className="hover:text-brand"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
