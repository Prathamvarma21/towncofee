"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandButton } from "@/components/ui/BrandButton";
import { BrandSticker } from "@/components/graphics/BrandStickers";

gsap.registerPlugin(ScrollTrigger);

export function FoodEditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".food-reveal",
        { clipPath: "inset(14% 0% 0% 0%)", opacity: 0, y: 26 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.to(".food-parallax-slow", {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5EBDD] py-20 text-[#251A14] md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#251A14]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#251A14]/70">06 · All-Day Kitchen</p>
            <h2 className="type-section">
              GOOD FOOD.
              <br />
              <span className="type-section-italic font-normal">Good Mood.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <BrandSticker name="croissant" size={62} className="hidden sm:block" />
            <BrandButton href="/menu?division=Food" variant="dark">
              Explore Food Menu
            </BrandButton>
          </div>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* 1. Large Overhead Breakfast Plate */}
          <div className="food-reveal group relative md:col-span-5">
            <div className="relative flex aspect-square items-center justify-center rounded-[6px] border border-[#251A14]/20 p-6 transition-colors duration-300 group-hover:border-[#251A14]">
              <Image
                src="/images/food/breakfast-plate.webp"
                alt="Overhead specialty café English breakfast plate with eggs, sourdough toast, tomato and mushrooms"
                width={680}
                height={674}
                className="h-auto w-[88%] object-contain transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-3"
              />
              <div className="pointer-events-none absolute top-4 left-4">
                <BrandSticker name="sun" size={56} />
              </div>
              <div className="pointer-events-none absolute right-5 bottom-4">
                <BrandSticker name="curved-arrow" size={48} className="rotate-45" />
              </div>
              <span className="absolute bottom-4 left-4 rounded-[2px] border border-[#251A14] bg-[#F5EBDD] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                Pairs w/ Cappuccino
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-display text-xl font-bold uppercase">
                All-Day Breakfast Plates
              </span>
              <span className="type-micro text-[#251A14]/65">Morning Staples</span>
            </div>
          </div>

          {/* 2. Center Sunlit Café Croissant & Toast Table + Artisan Pasta */}
          <div className="flex flex-col gap-8 md:col-span-4">
            <div className="food-reveal food-parallax-slow group relative">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#251A14]/20">
                <Image
                  src="/images/lifestyle/still-cafe-table.webp"
                  alt="Warm sunlit wooden table with flaky butter croissant, sourdough avocado toast, and latte"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5 flex items-baseline justify-between">
                <span className="font-display text-lg font-bold uppercase">
                  Croissants &amp; Sourdough
                </span>
                <span className="type-micro text-[#251A14]/65">Freshly Baked</span>
              </div>
            </div>

            <div className="food-reveal group relative">
              <div className="relative flex aspect-[4/3] items-center justify-center rounded-[6px] border border-[#251A14]/20 p-5 transition-colors duration-300 group-hover:border-[#251A14]">
                <Image
                  src="/images/food/artisan-pasta.webp"
                  alt="Artisan penne pasta with fresh basil, cherry tomatoes, and shaved parmesan"
                  width={680}
                  height={486}
                  className="h-auto w-[92%] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 rounded-[2px] border border-[#251A14] bg-[#F5EBDD] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                  All-Day Kitchen
                </span>
              </div>
              <div className="mt-2.5 flex items-baseline justify-between">
                <span className="font-display text-lg font-bold uppercase">
                  Pastas, Pizzas &amp; Burgers
                </span>
                <span className="type-micro text-[#251A14]/65">Kitchen Classics</span>
              </div>
            </div>
          </div>

          {/* 3. Right Cheesecake Cutout + Counter Showcase */}
          <div className="flex flex-col justify-between gap-8 md:col-span-3">
            <div className="food-reveal group relative">
              <div className="relative flex aspect-[4/3] items-center justify-center rounded-[6px] border border-[#251A14]/20 p-4 transition-colors duration-300 group-hover:border-[#251A14]">
                <Image
                  src="/images/food/cheesecake.webp"
                  alt="Biscoff baked cheesecake slice topped with caramelized spread and biscuit crumble"
                  width={640}
                  height={455}
                  className="h-auto w-[96%] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute -top-4 -right-2">
                  <BrandSticker name="heart" size={46} />
                </div>
              </div>
              <div className="mt-2.5">
                <span className="font-display text-lg font-bold uppercase block">
                  Biscoff Cheesecake
                </span>
                <span className="type-micro text-[#251A14]/65">₹285 · Dessert Counter</span>
              </div>
            </div>

            <div className="food-reveal relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#251A14]/15">
                <Image
                  src="/images/outlets/town-interior-05.webp"
                  alt="Town Coffee Jaipur dessert display counter and espresso bar"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#251A14]/80">
                From hearty sandwiches and burgers to warm croissants and mac &amp; cheese,
                made fresh across every Jaipur kitchen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
