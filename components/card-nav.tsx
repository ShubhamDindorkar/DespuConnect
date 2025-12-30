"use client";

import React, { useLayoutEffect, useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";
import { gsap } from "gsap";

type CardNavLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

export type CardNavItem = {
  label: string;
  bgColor: string;
  textColor: string;
  links: CardNavLink[];
};

export interface CardNavProps {
  logo?: React.ReactNode;
  logoAlt?: string;
  items: CardNavItem[];
  className?: string;
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
  onGetStarted?: () => void;
}

const CardNav: React.FC<CardNavProps> = ({
  logo,
  logoAlt = "DespuConnect Logo",
  items,
  className = "",
  baseColor,
  menuColor,
  buttonBgColor,
  buttonTextColor,
  onGetStarted,
}) => {
  const { theme } = useTheme();
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Use theme-aware colors if not provided
  const navBaseColor = baseColor || (theme === "dark" ? "#121214" : "#FFFFFF");
  const navMenuColor = menuColor || (theme === "dark" ? "#EDEDED" : "#111111");
  const navButtonBg = buttonBgColor || (theme === "dark" ? "#818CF8" : "#6366F1");
  const navButtonText = buttonTextColor || "#FFFFFF";

  const calculateHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 260;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      const contentEl = navEl.querySelector(".card-nav-content") as HTMLElement;
      if (contentEl) {
        const wasVisible = contentEl.style.visibility;
        const wasPointerEvents = contentEl.style.pointerEvents;
        const wasPosition = contentEl.style.position;
        const wasHeight = contentEl.style.height;

        contentEl.style.visibility = "visible";
        contentEl.style.pointerEvents = "auto";
        contentEl.style.position = "static";
        contentEl.style.height = "auto";

        contentEl.offsetHeight;

        const topBar = 60;
        const padding = 16;
        const contentHeight = contentEl.scrollHeight;

        contentEl.style.visibility = wasVisible;
        contentEl.style.pointerEvents = wasPointerEvents;
        contentEl.style.position = wasPosition;
        contentEl.style.height = wasHeight;

        return topBar + contentHeight + padding;
      }
    }
    return 260;
  };

  const createTimeline = useCallback(() => {
    const navEl = navRef.current;
    if (!navEl) return null;

    gsap.set(navEl, { height: 60, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 50, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(navEl, {
      height: calculateHeight,
      duration: 0.4,
      ease: "power3.out",
    });

    tl.to(
      cardsRef.current,
      { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", stagger: 0.08 },
      "-=0.1"
    );

    return tl;
  }, []);

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;

    return () => {
      tl?.kill();
      tlRef.current = null;
    };
  }, [createTimeline]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;

      if (isExpanded) {
        const newHeight = calculateHeight();
        gsap.set(navRef.current, { height: newHeight });

        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          newTl.progress(1);
          tlRef.current = newTl;
        }
      } else {
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          tlRef.current = newTl;
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isExpanded, createTimeline]);

  const toggleMenu = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (!isExpanded) {
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      tl.play(0);
    } else {
      setIsHamburgerOpen(false);
      tl.eventCallback("onReverseComplete", () => setIsExpanded(false));
      tl.reverse();
    }
  };

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    if (el) cardsRef.current[i] = el;
  };

  return (
    <div
      className={cn(
        "card-nav-container w-full flex justify-center sticky top-4 z-[99] mb-4 pt-2",
        className
      )}
    >
      <div className="w-[90%] max-w-[800px] relative">
      <nav
        ref={navRef}
        className={cn(
          "card-nav block h-[60px] p-0 rounded-xl shadow-md relative overflow-hidden will-change-[height]",
          "border border-light-border dark:border-dark-border",
          isExpanded && "open"
        )}
        style={{
          backgroundColor: navBaseColor,
        }}
      >
        <div className="card-nav-top absolute inset-x-0 top-0 h-[60px] flex items-center justify-between p-2 pl-[1.1rem] z-[2]">
          <div
            className={cn(
              "hamburger-menu group h-full flex flex-col items-center justify-center cursor-pointer gap-[6px] order-2 md:order-none",
              isHamburgerOpen && "open"
            )}
            onClick={toggleMenu}
            role="button"
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            tabIndex={0}
            style={{ color: navMenuColor }}
          >
            <div
              className={cn(
                "hamburger-line w-[30px] h-[2px] bg-current transition-all duration-300 ease-linear",
                isHamburgerOpen
                  ? "translate-y-[4px] rotate-45"
                  : "group-hover:opacity-75"
              )}
            />
            <div
              className={cn(
                "hamburger-line w-[30px] h-[2px] bg-current transition-all duration-300 ease-linear",
                isHamburgerOpen
                  ? "-translate-y-[4px] -rotate-45"
                  : "group-hover:opacity-75"
              )}
            />
          </div>

          <div className="logo-container flex items-center justify-center flex-1 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 order-1 md:order-none">
            {logo || (
              <span className="text-2xl font-serif font-medium text-light-text dark:text-dark-text">
                DespuConnect
              </span>
            )}
          </div>

          {onGetStarted ? (
            <button
              type="button"
              className="card-nav-cta-button hidden md:inline-flex border-0 rounded-[calc(0.75rem-0.2rem)] px-4 items-center h-full font-medium cursor-pointer transition-opacity duration-300 hover:opacity-90"
              style={{ backgroundColor: navButtonBg, color: navButtonText }}
              onClick={onGetStarted}
            >
              Get Started
            </button>
          ) : (
            <Link
              href="/auth"
              className="card-nav-cta-button hidden md:inline-flex border-0 rounded-[calc(0.75rem-0.2rem)] px-4 items-center h-full font-medium cursor-pointer transition-opacity duration-300 hover:opacity-90"
              style={{ backgroundColor: navButtonBg, color: navButtonText }}
            >
              Sign In
            </Link>
          )}
        </div>

        <div
          className={cn(
            "card-nav-content absolute left-0 right-0 top-[60px] bottom-0 p-2 flex flex-col items-stretch gap-2 justify-start z-[1] transition-all duration-300",
            isExpanded
              ? "visible pointer-events-auto"
              : "invisible pointer-events-none",
            "md:flex-row md:items-end md:gap-[12px]"
          )}
          aria-hidden={!isExpanded}
        >
          {(items || []).slice(0, 3).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card select-none relative flex flex-col gap-2 p-[12px_16px] rounded-[calc(0.75rem-0.2rem)] min-w-0 flex-[1_1_auto] h-auto min-h-[60px] md:h-full md:min-h-0 md:flex-[1_1_0%]"
              ref={setCardRef(idx)}
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <div className="nav-card-label font-normal tracking-[-0.5px] text-[18px] md:text-[22px]">
                {item.label}
              </div>
              <div className="nav-card-links mt-auto flex flex-col gap-[2px]">
                {item.links?.map((lnk, i) => (
                  <Link
                    key={`${lnk.label}-${i}`}
                    className="nav-card-link inline-flex items-center gap-[6px] no-underline cursor-pointer transition-opacity duration-300 hover:opacity-75 text-[15px] md:text-[16px]"
                    href={lnk.href}
                    aria-label={lnk.ariaLabel}
                    onClick={() => {
                      setIsExpanded(false);
                      setIsHamburgerOpen(false);
                    }}
                  >
                    <ArrowUpRight
                      className="nav-card-link-icon shrink-0 w-4 h-4"
                      aria-hidden="true"
                    />
                    {lnk.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
      </div>
    </div>
  );
};

export default CardNav;

