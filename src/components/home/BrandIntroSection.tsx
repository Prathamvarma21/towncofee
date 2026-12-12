"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { BrandButton } from "@/components/ui/BrandButton";
import { BrandSticker, type StickerName } from "@/components/graphics/BrandStickers";

gsap.registerPlugin(ScrollTrigger);

const INTERACTIVE_STICKERS: { name: StickerName; label: string; pos: string; rot: number }[] = [
  { name: "smiling-cup", label: "Morning Espresso", pos: "-bottom-6 -left-4", rot: -8 },
  { name: "espresso-machine", label: "Bar Extraction", pos: "-top-7 -left-4 hidden sm:block", rot: 6 },
  { name: "coffee-pot", label: "Slow Pour", pos: "-bottom-6 right-8 hidden md:block", rot: 10 },
];

export function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);
  const [poppedSticker, setPoppedSticker] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".intro-line", {
        yPercent: 100,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      if (underlineRef.current) {
        const len = underlineRef.current.getTotalLength();
        gsap.set(underlineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(underlineRef.current, {
          strokeDashoffset: 0,
          duration: 1.0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            once: true,
          },
        });
      }

      gsap.fromTo(
        photoWrapRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          ease: "expo.out",
          scrollTrigger: {
            trigger: photoWrapRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      if (mascotRef.current) {
        gsap.fromTo(
          mascotRef.current,
          { xPercent: -15 },
          {
            xPercent: 85,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5EBDD] pt-20 pb-10 text-[#251A14] md:pt-32 md:pb-14"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 md:grid-cols-12 md:items-center md:gap-10 md:px-10">
        {/* Left: Oversized Editorial Copy + Hand-Drawn SVG Underline */}
        <div className="md:col-span-6 lg:col-span-6">
          <p className="type-micro mb-4 text-[#251A14]/70">
            03 · Welcome to Our Living Room
          </p>
          <h2 className="type-section text-[#251A14]">
            <span className="block overflow-hidden">
              <span className="intro-line block">NOT JUST COFFEE.</span>
            </span>
            <span className="relative block overflow-hidden pb-3">
              <span className="intro-line type-section-italic block font-normal">
                It&apos;s a Town Thing.
              </span>
              <svg
                viewBox="0 0 380 22"
                fill="none"
                aria-hidden="true"
                className="mt-1 h-4 w-[240px] md:w-[330px]"
              >
                <path
                  ref={underlineRef}
                  d="M4 15 C 95 4, 240 20, 374 8"
                  stroke="#D62828"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#251A14]/85 md:text-lg">
            From your first sip to your last conversation, Town Coffee is a place for the
            everyday moments that matter. Come for the coffee, stay for the food, and
            make yourself at home.
          </p>

          <div className="mt-8 flex items-center gap-5">
            <BrandButton href="/our-story" variant="dark">
              Get to Know Us
            </BrandButton>
            <BrandSticker name="heart" size={52} className="hidden sm:block" />
          </div>
        </div>

        {/* Right: Authentic Town Coffee Café Photography + Interactive Tactile Sticker Cluster */}
        <div className="relative md:col-span-6 lg:col-span-6">
          <div
            ref={photoWrapRef}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#251A14]/20"
          >
            <Image
              src="/images/outlets/town-interior-01.webp"
              alt="Inside Town Coffee Jaipur showing red velvet sofa seating and the Town Coffee wall logo"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Handwritten Graphic Overlay Note */}
          <div className="pointer-events-none absolute -top-5 right-3 z-10 rotate-3 rounded-[4px] border border-[#251A14] bg-[#F5EBDD] px-4 py-2 text-[#251A14] md:-top-6 md:right-8">
            <p className="font-editorial text-lg italic leading-tight md:text-xl">
              “Meet us on the red sofa.”
            </p>
          </div>

          {/* Interactive Tap-to-Pop Retro Stickers */}
          {INTERACTIVE_STICKERS.map((st) => {
            const isPopped = poppedSticker === st.name;
            return (
              <motion.button
                key={st.name}
                type="button"
                aria-label={`${st.label} sticker`}
                onClick={() => setPoppedSticker(isPopped ? null : st.name)}
                initial={{ rotate: st.rot }}
                whileHover={{ scale: 1.12, rotate: st.rot + 6 }}
                whileTap={{ scale: 0.92 }}
                animate={{
                  scale: isPopped ? 1.18 : 1,
                  rotate: isPopped ? st.rot - 8 : st.rot,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className={`absolute z-20 cursor-pointer focus-visible:outline-offset-4 ${st.pos}`}
              >
                <BrandSticker name={st.name} size={78} />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom Walking Mascot Track */}
      <div className="relative mt-16 border-t border-[#251A14]/20 pt-3 md:mt-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div ref={mascotRef} className="w-[74px] md:w-[92px]">
            <Image
              src="/images/graphics/mascot-cup.webp"
              alt="Town Coffee retro cherry-red coffee cup mascot walking across the page"
              width={110}
              height={124}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
