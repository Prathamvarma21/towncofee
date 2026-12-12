"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/townData";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#251A14] text-[#F5EBDD] pt-20 pb-8 md:pt-28 md:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Row: Editorial Statement + Colourful Illustrated Coffee Cup */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#F5EBDD]/20 pb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="type-micro mb-5 text-[#F5EBDD]/70">
              Town Coffee · Gourmet Espresso Bar · Jaipur
            </p>
            <h2 className="type-section text-[#F5EBDD]">
              LET&apos;S HAVE
              <br />
              <span className="type-section-italic font-normal">Coffee.</span>
            </h2>
          </div>

          <div className="flex items-end justify-between md:col-span-4 md:justify-end md:gap-8">
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/graphics/mascot-cup.webp"
                alt="Town Coffee illustrated cherry-red takeaway cup character"
                width={155}
                height={175}
                className="h-auto w-[124px] md:w-[155px]"
              />
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[3px] border border-[#F5EBDD] bg-[#251A14] text-[#F5EBDD] transition-colors duration-300 hover:bg-[#F5EBDD] hover:text-[#251A14]"
            >
              <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        {/* Middle Navigation Columns */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image
              src="/brand/logo-vanilla.webp"
              alt="Town Coffee Gourmet Espresso Bar"
              width={180}
              height={82}
              className="mb-5 h-auto w-[145px]"
            />
            <p className="max-w-xs text-sm leading-relaxed text-[#F5EBDD]/75">
              Specialty espresso, unhurried mornings, and warm neighbourhood
              tables across four Jaipur neighbourhoods.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="type-micro mb-4 text-[#F5EBDD]/60">Explore</p>
            <ul className="flex flex-col gap-3 text-base font-medium">
              <li>
                <Link href="/menu" className="hover:underline underline-offset-4">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:underline underline-offset-4">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:underline underline-offset-4">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:underline underline-offset-4">
                  Town Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline underline-offset-4">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="type-micro mb-4 text-[#F5EBDD]/60">Connect &amp; Order</p>
            <ul className="flex flex-col gap-3 text-base font-medium">
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.swiggySearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("order_click", { platform: "swiggy", source: "footer" })
                  }
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>Order Online · Swiggy</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.zomatoSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("order_click", { platform: "zomato", source: "footer" })
                  }
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>Order Online · Zomato</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="type-micro mb-4 text-[#F5EBDD]/60">Legal</p>
            <ul className="flex flex-col gap-3 text-sm font-medium text-[#F5EBDD]/80">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#F5EBDD] hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#F5EBDD] hover:underline underline-offset-4">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Brand Typographic Treatment */}
        <div className="border-t border-[#F5EBDD]/20 pt-8 pb-4 select-none">
          <p className="font-display text-[13vw] leading-[0.84] font-bold tracking-[-0.055em] text-[#F5EBDD] uppercase md:text-[11.2vw] lg:text-[10.4rem]">
            TOWN COFFEE
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-4 flex flex-col justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F5EBDD]/65 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Town Coffee · Gourmet Espresso Bar, Jaipur</span>
          <span>Malviya Nagar · Bais Godam · Vaishali Nagar · Khatipura Road</span>
        </div>
      </div>
    </footer>
  );
}
