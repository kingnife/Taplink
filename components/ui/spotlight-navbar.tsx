"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import AnimatedButton from "@/components/ui/animated-button";
import Tapline from "@/public/Tapline.png";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavButton {
  label: string;
  href?: string;
}

export interface SpotlightNavbarProps {
  items?: NavItem[];
  buttons?: NavButton[];
  className?: string;
  onItemClick?: (item: NavItem, index: number) => void;
  defaultActiveIndex?: number;
}

export function SpotlightNavbar({
  items = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Events", href: "#events" },
    { label: "Sponsors", href: "#sponsors" },
    { label: "Pricing", href: "#pricing" },
  ],
  buttons = [],
  className,
  onItemClick,
  defaultActiveIndex = 0,
}: SpotlightNavbarProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [isDark, setIsDark] = useState(false);

  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!navRef.current) return;

    const nav = navRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = nav.getBoundingClientRect();
      const x = e.clientX - rect.left;

      setHoverX(x);

      spotlightX.current = x;

      nav.style.setProperty("--spotlight-x", `${x}px`);
    };

    const handleMouseLeave = () => {
      setHoverX(null);

      const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);

      if (activeItem) {
        const navRect = nav.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();

        const targetX = itemRect.left - navRect.left + itemRect.width / 2;

        animate(spotlightX.current, targetX, {
          type: "spring",
          stiffness: 200,
          damping: 20,

          onUpdate: (v) => {
            spotlightX.current = v;

            nav.style.setProperty("--spotlight-x", `${v}px`);
          },
        });
      }
    };

    nav.addEventListener("mousemove", handleMouseMove);
    nav.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      nav.removeEventListener("mousemove", handleMouseMove);
      nav.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!navRef.current) return;

    const nav = navRef.current;

    const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);

    if (activeItem) {
      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();

      const targetX = itemRect.left - navRect.left + itemRect.width / 2;

      animate(ambienceX.current, targetX, {
        type: "spring",
        stiffness: 200,
        damping: 20,

        onUpdate: (v) => {
          ambienceX.current = v;

          nav.style.setProperty("--ambience-x", `${v}px`);
        },
      });
    }
  }, [activeIndex]);

  const handleItemClick = (item: NavItem, index: number) => {
    setActiveIndex(index);

    onItemClick?.(item, index);
  };

  return (
    <div className={cn("relative flex justify-center pt-10", className)}>
      <nav
        ref={navRef}
        className={cn(
          "spotlight-nav spotlight-nav-bg glass-border spotlight-nav-shadow",
          "relative min-h-16 w-full max-w-full shadow-[3px_3px_0px_0px_#000000] border-[1.5px] transition-all duration-300 overflow-hidden",
        )}
      >
        {/* Main Navbar Content */}

        <div className="relative flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2 py-2 z-[10] sm:px-4 lg:gap-x-8">
          {/* Logo */}

          <div className="flex shrink-0 items-center gap-2 px-2 sm:px-0">
            <img src={Tapline.src} alt="TAPLINE" className="h-5 w-auto" />
            <span className="font-bold text-lg text-black dark:text-white">
              TAPLINE
            </span>
          </div>

          {/* Navigation Links */}

          <ul className="relative order-3 flex w-full items-center justify-center gap-1 overflow-x-auto sm:order-none sm:w-auto sm:gap-3 lg:gap-6">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="relative h-full flex items-center justify-center"
              >
                <a
                  href={item.href}
                  data-index={idx}
                  onClick={(e) => {
                    handleItemClick(item, idx);
                  }}
                  className={cn(
                    "whitespace-nowrap px-2 py-2 text-base font-medium transition-colors duration-200 rounded-full sm:px-3",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-white/30",

                    activeIndex === idx
                      ? "text-black dark:text-white"
                      : "text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Navbar Buttons */}
          {buttons.length > 0 && (
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              {buttons.map((button, index) => (
                <AnimatedButton
                  key={button.label}
                  onClick={() => {
                    if (button.href) {
                      router.push(button.href);
                    }
                  }}
                  className={
                    index === 1
                      ? "bg-yellow-400 h-10 text-[11px] border-2 border-black rounded-none px-3 py-2 font-semibold text-black shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all sm:h-12 sm:px-5"
                      : "bg-transparent h-10 text-[11px] border-2 border-black rounded-none px-3 py-2 font-semibold text-black hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all sm:h-12 sm:px-5"
                  }
                >
                  {button.label}
                </AnimatedButton>
              ))}
            </div>
          )}
        </div>

        {/* Moving Spotlight */}

        <div
          className="pointer-events-none absolute bottom-0 left-0 w-full h-full z-[1] opacity-0 transition-opacity duration-300"
          style={{
            opacity: hoverX !== null ? 1 : 0,

            background: `
              radial-gradient(
                120px circle at var(--spotlight-x) 100%, 
                var(--spotlight-color, rgba(0,0,0,0.1)) 0%, 
                transparent 50%
              )
            `,
          }}
        />

        {/* Active State Ambience */}

        <div
          className="pointer-events-none absolute bottom-0 left-0 w-full h-[2px] z-[2]"
          style={{
            background: `
              radial-gradient(
                60px circle at var(--ambience-x) 0%, 
                var(--ambience-color, rgba(0,0,0,1)) 0%, 
                transparent 100%
              )
            `,
          }}
        />
      </nav>

      {/* Dynamic Colors */}

      <style jsx>{`
        nav {
          --spotlight-color: rgba(0, 0, 0, 0.08);
          --ambience-color: rgba(0, 0, 0, 0.8);
        }

        :global(.dark) nav {
          --spotlight-color: rgba(255, 255, 255, 0.15);
          --ambience-color: rgba(255, 255, 255, 1);
        }
      `}</style>
    </div>
  );
}