"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { GalleryCard } from "@/types/content";
import { BrandButton } from "@/components/ui/BrandButton";
import { SITE_CONFIG } from "@/data/townData";
import { BrandSticker } from "@/components/graphics/BrandStickers";

gsap.registerPlugin(ScrollTrigger);

const TAPE_COLORS = ["#F4C430", "#D62828", "#6B8E4E", "#2B59C3"];

interface CommunityGallerySectionProps {
  cards: GalleryCard[];
}

export function CommunityGallerySection({ cards }: CommunityGallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (row1Ref.current) {
        gsap.to(row1Ref.current, {
          x: -140,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85,
          },
        });
      }
      if (row2Ref.current) {
        gsap.fromTo(
          row2Ref.current,
          { x: -160 },
          {
            x: 20,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.85,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const topRow = cards.slice(0, Math.ceil(cards.length / 2));
  const bottomRow = cards.slice(Math.ceil(cards.length / 2));

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#F5EBDD] py-20 text-[#251A14] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#251A14]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#251A14]/70">
              09 · {SITE_CONFIG.instagramHandle}
            </p>
            <h2 className="type-section">
              LIFE HAPPENS
              <br />
              <span className="type-section-italic font-normal">Over Coffee.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <BrandSticker name="bean-character" size={58} className="hidden sm:block" />
            <BrandButton href={SITE_CONFIG.instagramUrl} external variant="dark">
              Follow Us on Instagram
            </BrandButton>
            <BrandButton href="/gallery" variant="outline-dark">
              Town Gallery
            </BrandButton>
          </div>
        </div>
      </div>

      {/* Opposing Dual-Row Polaroid Magazine Collage */}
      <div className="mt-12 flex flex-col gap-6 overflow-x-auto no-scrollbar lg:overflow-hidden">
        <div
          ref={row1Ref}
          className="flex w-max items-center gap-6 px-5 pt-4 pb-2 md:gap-8 md:px-10"
        >
          {[...topRow, ...topRow].map((card, i) => (
            <figure
              key={`${card.id}-r1-${i}`}
              style={{ transform: `rotate(${card.rotationDeg}deg)` }}
              className="relative w-[260px] shrink-0 rounded-[3px] border border-[#251A14] bg-[#F5EBDD] p-3 pb-5 transition-transform duration-300 hover:rotate-0 sm:w-[320px]"
            >
              {/* Decorative Washi Tape Strip (Artwork accent) */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: TAPE_COLORS[i % TAPE_COLORS.length] }}
                className="absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-2 border border-[#251A14]"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#251A14]/20">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                <span className="font-editorial text-lg italic leading-tight text-[#251A14]">
                  {card.note}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#251A14]/65">
                  {card.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div
          ref={row2Ref}
          className="hidden lg:flex w-max items-center gap-8 px-10 pt-2 pb-6"
        >
          {[...bottomRow, ...bottomRow].map((card, i) => (
            <figure
              key={`${card.id}-r2-${i}`}
              style={{ transform: `rotate(${card.rotationDeg * -1}deg)` }}
              className="relative w-[320px] shrink-0 rounded-[3px] border border-[#251A14] bg-[#F5EBDD] p-3 pb-5 transition-transform duration-300 hover:rotate-0"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: TAPE_COLORS[(i + 2) % TAPE_COLORS.length] }}
                className="absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 rotate-2 border border-[#251A14]"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#251A14]/20">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                <span className="font-editorial text-lg italic leading-tight text-[#251A14]">
                  {card.note}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#251A14]/65">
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
