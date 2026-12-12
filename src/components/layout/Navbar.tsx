"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/townData";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/our-story" },
  { label: "Locations", href: "/locations" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderMenuOpen, setOrderMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const orderMenuRef = useRef<HTMLDivElement>(null);

  // Pages with dark Espresso hero backgrounds at the very top
  const darkTopRoute =
    pathname.startsWith("/locations/") && pathname !== "/locations";

  useEffect(() => {
    const onPopState = () => {
      setMobileOpen(false);
      setOrderMenuOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (mobileOpen) {
        setHidden(false);
        return;
      }

      if (y > 160 && y > lastScrollY.current + 6) {
        setHidden(true);
        setOrderMenuOpen(false);
      } else if (y < lastScrollY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (orderMenuRef.current && !orderMenuRef.current.contains(e.target as Node)) {
        setOrderMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const useLightText = !scrolled && darkTopRoute && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "h-[64px] md:h-[74px] bg-[#F5EBDD] border-b border-[#251A14]/15 text-[#251A14]"
            : `h-[64px] md:h-[90px] bg-transparent ${
                useLightText ? "text-[#F5EBDD]" : "text-[#251A14]"
              }`
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10"
        >
          {/* Left: Official Original Logo */}
          <Link
            href="/"
            aria-label="Town Coffee Home"
            className="relative z-50 flex items-center focus-visible:outline-offset-4"
          >
            <Image
              src={
                mobileOpen || useLightText
                  ? "/brand/logo-vanilla.webp"
                  : "/brand/logo-espresso.webp"
              }
              alt="Town Coffee Gourmet Espresso Bar"
              width={140}
              height={64}
              priority
              className="h-auto w-[96px] md:w-[116px] transition-opacity duration-200"
            />
          </Link>

          {/* Center: Desktop Links */}
          <ul className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setMobileOpen(false);
                      setOrderMenuOpen(false);
                    }}
                    className={`relative py-1 font-mono text-[13px] font-bold uppercase tracking-[0.1em] transition-opacity duration-200 hover:opacity-70 ${
                      active ? "opacity-100" : "opacity-85"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] w-full ${
                          useLightText ? "bg-[#F5EBDD]" : "bg-[#251A14]"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Order Online + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <div ref={orderMenuRef} className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setOrderMenuOpen((prev) => !prev)}
                aria-expanded={orderMenuOpen}
                className={`group/btn tc-btn h-[46px] px-5 ${
                  useLightText ? "tc-btn-light" : "tc-btn-dark"
                }`}
              >
                <span>Order Online</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>

              <AnimatePresence>
                {orderMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-2 w-60 rounded-[4px] border border-[#251A14] bg-[#F5EBDD] p-2 text-[#251A14]"
                  >
                    <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest opacity-65">
                      Verified Delivery Platforms
                    </p>
                    <a
                      href={SITE_CONFIG.swiggySearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("order_click", { platform: "swiggy", source: "navbar" })
                      }
                      className="flex items-center justify-between rounded-[2px] px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors hover:bg-[#251A14] hover:text-[#F5EBDD]"
                    >
                      <span>Order on Swiggy</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={SITE_CONFIG.zomatoSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("order_click", { platform: "zomato", source: "navbar" })
                      }
                      className="mt-1 flex items-center justify-between rounded-[2px] px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors hover:bg-[#251A14] hover:text-[#F5EBDD]"
                    >
                      <span>Order on Zomato</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Custom Animated Hamburger for Mobile (min 44x44 touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
            >
              <span
                className={`h-[2px] w-7 transition-all duration-300 ${
                  mobileOpen
                    ? "translate-y-[4px] rotate-45 bg-[#F5EBDD]"
                    : useLightText
                      ? "bg-[#F5EBDD]"
                      : "bg-[#251A14]"
                }`}
              />
              <span
                className={`h-[2px] w-7 transition-all duration-300 ${
                  mobileOpen
                    ? "-translate-y-[4px] -rotate-45 bg-[#F5EBDD]"
                    : useLightText
                      ? "bg-[#F5EBDD]"
                      : "bg-[#251A14]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Espresso Mobile Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#251A14] px-6 pt-24 pb-10 text-[#F5EBDD] md:hidden"
          >
            <div className="flex flex-col gap-3">
              {[...NAV_LINKS, { label: "Gallery", href: "/gallery" }, { label: "Contact", href: "/contact" }].map(
                (item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.055, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block font-display text-4xl font-bold uppercase tracking-tight text-[#F5EBDD] transition-opacity active:opacity-60"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              )}
            </div>

            <div className="flex items-end justify-between gap-4 border-t border-[#F5EBDD]/20 pt-6">
              <div className="flex flex-col gap-3">
                <span className="type-micro text-[#F5EBDD]/70">Jaipur · Four Outlets</span>
                <a
                  href={SITE_CONFIG.primaryOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("order_click", { platform: "swiggy", source: "mobile_menu" })
                  }
                  className="tc-btn tc-btn-light h-[48px] px-5"
                >
                  <span>Order Online</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
                className="shrink-0"
              >
                <Image
                  src="/images/graphics/mascot-cup.webp"
                  alt="Town Coffee cheerful takeaway cup mascot"
                  width={92}
                  height={104}
                  className="h-auto w-[84px]"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
