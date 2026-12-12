"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GALLERY_CARDS, SITE_CONFIG } from "@/data/townData";
import { BrandButton } from "@/components/ui/BrandButton";

const CATEGORIES = ["All", "Interiors", "Behind the Bar", "Espresso Craft", "Table Moments", "Café Corners"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");

  const visible = GALLERY_CARDS.filter(
    (card) => filter === "All" || card.category === filter
  );

  return (
    <section className="min-h-screen bg-[#F5EBDD] pt-28 pb-24 text-[#251A14] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#251A14]/20 pb-10 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#251A14]/70">
              Town Gallery · {SITE_CONFIG.instagramHandle}
            </p>
            <h1 className="type-hero">
              LIFE HAPPENS
              <br />
              <span className="type-hero-italic font-normal">Over Coffee.</span>
            </h1>
          </div>

          <BrandButton href={SITE_CONFIG.instagramUrl} external variant="dark">
            Follow on Instagram
          </BrandButton>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`min-h-[44px] rounded-[3px] border px-4 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                    : "border-[#251A14]/30 text-[#251A14] hover:border-[#251A14]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Polaroid Magazine Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((card) => (
            <figure
              key={card.id}
              style={{ transform: `rotate(${card.rotationDeg * 0.6}deg)` }}
              className="rounded-[4px] border border-[#251A14] bg-[#F5EBDD] p-3.5 pb-6 transition-transform duration-300 hover:rotate-0"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#251A14]/20">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-2">
                <span className="font-editorial text-xl italic leading-tight">
                  {card.note}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#251A14]/65">
                  {card.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
