"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { SignatureDrink } from "@/types/content";
import { BrandButton } from "@/components/ui/BrandButton";
import { BrandSticker, type StickerName } from "@/components/graphics/BrandStickers";
import { RotatingEspressoSeal } from "@/components/ui/EditorialMarquee";

interface SignatureDrinksSectionProps {
  drinks: SignatureDrink[];
}

const DOT_COLORS = {
  cherry: "#D62828",
  butter: "#F4C430",
  matcha: "#6B8E4E",
  cobalt: "#2B59C3",
  orange: "#E86A28",
};

const DRINK_STICKERS: Record<string, StickerName> = {
  "sig-caramel": "coffee-splash",
  "sig-vietnamese": "coffee-pot",
  "sig-biscoff": "croissant",
  "sig-cold-brew": "lightning-bolt",
  "sig-cappuccino": "smiling-cup",
};

export function SignatureDrinksSection({ drinks }: SignatureDrinksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = drinks[activeIndex] || drinks[0];
  const stickerName = DRINK_STICKERS[current.id] || "starburst";

  return (
    <section className="relative overflow-hidden bg-[#251A14] py-20 text-[#F5EBDD] md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5EBDD]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#F5EBDD]/70">05 · Poured to Order</p>
            <h2 className="type-section text-[#F5EBDD]">
              MEET YOUR
              <br />
              <span className="type-section-italic font-normal">New Favourite.</span>
            </h2>
          </div>

          <BrandButton href="/menu?division=Beverages" variant="light">
            View Full Beverage Menu
          </BrandButton>
        </div>

        {/* Interactive Stage */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Selector List */}
          <div className="order-2 flex flex-col gap-2 lg:order-1 lg:col-span-4">
            <p className="type-micro mb-2 text-[#F5EBDD]/60">Select Signature Drink</p>
            {drinks.map((drink, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={selected}
                  className={`flex min-h-[54px] items-center justify-between border-b px-3 py-3.5 text-left transition-all duration-200 ${
                    selected
                      ? "border-[#F5EBDD] bg-[#F5EBDD] text-[#251A14]"
                      : "border-[#F5EBDD]/20 text-[#F5EBDD]/80 hover:border-[#F5EBDD]/60 hover:text-[#F5EBDD]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs opacity-70">0{idx + 1}</span>
                    <span className="font-display text-lg font-bold uppercase tracking-tight md:text-xl">
                      {drink.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold">
                    {drink.priceVerified && drink.priceInr
                      ? `₹${drink.priceInr}`
                      : "Bar Spec"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center: Rotating Espresso Seal + Photorealistic Drink Cutout + Colourful Artwork Accents */}
          <div className="relative order-1 flex min-h-[400px] items-center justify-center sm:min-h-[460px] lg:order-2 lg:col-span-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[310px] w-[310px] rounded-full border border-[#F5EBDD]/18 sm:h-[360px] sm:w-[360px]" />
              <div className="absolute -top-2 right-4 hidden sm:block opacity-70">
                <RotatingEspressoSeal size={108} darkSurface />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 32, scale: 0.92, rotate: -3 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, y: -26, scale: 0.92, rotate: 3 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-[360px] w-[280px] items-center justify-center sm:h-[430px] sm:w-[320px]"
              >
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  sizes="(max-width: 768px) 300px, 340px"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {/* Colourful Ingredient Artwork & Beans Floating Around Glass */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.id}-graphics`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.32 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <Image
                  src="/images/beans/bean-03.webp"
                  alt=""
                  width={48}
                  height={56}
                  className="absolute top-6 left-4 w-9 rotate-12"
                />
                <Image
                  src="/images/beans/bean-08.webp"
                  alt=""
                  width={48}
                  height={48}
                  className="absolute right-4 bottom-8 w-9 -rotate-12"
                />
                <div className="absolute bottom-6 left-4">
                  <BrandSticker name={stickerName} size={58} darkSurface />
                </div>
                <div className="absolute top-12 left-10 hidden sm:block">
                  <BrandSticker name="starburst" size={42} darkSurface />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Simultaneous Drink Narrative & Ingredients */}
          <div className="order-3 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.id}-copy`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.32 }}
              >
                <span className="type-micro text-[#F5EBDD]/70">{current.subtitle}</span>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#F5EBDD] md:text-4xl">
                  {current.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#F5EBDD]/80 md:text-lg">
                  {current.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {current.ingredients.map((ing) => (
                    <span
                      key={ing.label}
                      className="inline-flex items-center gap-2 rounded-[3px] border border-[#F5EBDD]/25 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#F5EBDD]"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: DOT_COLORS[ing.color] }}
                      />
                      {ing.label}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#F5EBDD]/20 pt-5 flex items-center justify-between">
                  <div>
                    <span className="type-micro block text-[#F5EBDD]/60">Price</span>
                    <span className="font-mono text-xl font-bold">
                      {current.priceVerified && current.priceInr
                        ? `₹${current.priceInr}`
                        : "Seasonal Menu Price"}
                    </span>
                  </div>
                  <BrandButton
                    href={`/menu?category=${current.menuCategorySlug}`}
                    variant="outline-light"
                  >
                    See in Menu
                  </BrandButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
