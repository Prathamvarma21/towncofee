"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { MenuCategory } from "@/types/content";
import { BrandSticker, type StickerName } from "@/components/graphics/BrandStickers";

gsap.registerPlugin(ScrollTrigger);

const STICKER_MAP: Record<MenuCategory["accentSticker"], StickerName> = {
  cup: "smiling-cup",
  iced: "takeaway-cup",
  bolt: "lightning-bolt",
  splash: "coffee-splash",
  sun: "sun",
  burger: "espresso-machine",
  pasta: "coffee-pot",
  croissant: "croissant",
};

const AURA_HEX: Record<MenuCategory["accentSticker"], string> = {
  cup: "#F4C430",
  iced: "#D62828",
  bolt: "#2B59C3",
  splash: "#E86A28",
  sun: "#F4C430",
  burger: "#6B8E4E",
  pasta: "#D62828",
  croissant: "#E87A90",
};

interface MenuShowcaseSectionProps {
  categories: MenuCategory[];
}

export function MenuShowcaseSection({ categories }: MenuShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      if (!track) return;
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F5EBDD] text-[#251A14] lg:h-[260vh]"
    >
      <div className="py-16 md:py-24 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-between lg:overflow-hidden">
        {/* Header */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-4 px-5 pb-10 md:flex-row md:items-end md:px-10">
          <div>
            <p className="type-micro mb-3 text-[#251A14]/70">04 · Crafted All Day</p>
            <h2 className="type-section">
              WHAT ARE YOU
              <br />
              <span className="type-section-italic font-normal">Craving Today?</span>
            </h2>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:opacity-70"
          >
            <span>See Complete Menu</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Desktop Horizontal Scroll Track / Mobile Swipeable Carousel */}
        <div className="w-full overflow-x-auto no-scrollbar snap-x snap-mandatory lg:overflow-visible">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 px-5 pb-4 md:gap-8 md:px-10"
          >
            {categories.map((cat) => {
              const isCutout = !cat.image.includes("still-");
              const aura = AURA_HEX[cat.accentSticker];
              return (
                <Link
                  key={cat.id}
                  href={`/menu?category=${cat.slug}`}
                  className="group relative flex w-[78vw] max-w-[330px] shrink-0 snap-center flex-col justify-between border-t border-b border-[#251A14]/25 pt-5 pb-6 transition-colors duration-300 hover:border-[#251A14] sm:w-[360px] lg:w-[390px] lg:max-w-none"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold transition-transform duration-300 group-hover:translate-x-1">
                      {cat.number}
                    </span>
                    <span className="type-micro rounded-[2px] border border-[#251A14]/30 px-2 py-0.5">
                      {cat.division}
                    </span>
                  </div>

                  <div className="relative my-6 flex h-[280px] items-center justify-center md:h-[320px]">
                    {/* Artwork-only colourful graphic starburst ring behind product on hover */}
                    <svg
                      viewBox="0 0 260 260"
                      aria-hidden="true"
                      className="pointer-events-none absolute h-[230px] w-[230px] scale-75 opacity-0 transition-all duration-500 ease-out group-hover:scale-105 group-hover:rotate-12 group-hover:opacity-100"
                    >
                      <circle
                        cx="130"
                        cy="130"
                        r="116"
                        fill={aura}
                        fillOpacity="0.18"
                        stroke="#251A14"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                      />
                    </svg>

                    <div
                      className={`relative z-10 transition-transform duration-500 ease-out group-hover:scale-105 ${
                        isCutout
                          ? "h-[112%] w-[112%] -my-4"
                          : "h-[245px] w-full overflow-hidden rounded-[4px] border border-[#251A14]/20"
                      }`}
                    >
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="(max-width: 768px) 80vw, 420px"
                        className={isCutout ? "object-contain" : "object-cover"}
                      />
                    </div>

                    <div className="pointer-events-none absolute -top-2 right-1 z-20 scale-75 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <BrandSticker name={STICKER_MAP[cat.accentSticker]} size={68} />
                    </div>

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 bottom-2 z-20 flex h-14 w-14 scale-75 items-center justify-center rounded-full border border-[#251A14] bg-[#251A14] text-[#F5EBDD] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#251A14]/75">{cat.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
