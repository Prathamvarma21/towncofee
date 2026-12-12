"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { BrandSticker } from "@/components/graphics/BrandStickers";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const cupYellowRef = useRef<HTMLDivElement>(null);
  const cupRedRef = useRef<HTMLDivElement>(null);
  const cupGreenRef = useRef<HTMLDivElement>(null);
  const floatGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        [line1Ref.current, line2Ref.current],
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.12 }
      )
        .fromTo(
          cupRedRef.current,
          { y: 140, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 1.0, ease: "expo.out" },
          "-=0.55"
        )
        .fromTo(
          cupYellowRef.current,
          { y: 150, rotation: -4, opacity: 0 },
          { y: 0, rotation: -12, opacity: 1, duration: 0.95, ease: "expo.out" },
          "-=0.82"
        )
        .fromTo(
          cupGreenRef.current,
          { y: 150, rotation: 4, opacity: 0 },
          { y: 0, rotation: 12, opacity: 1, duration: 0.95, ease: "expo.out" },
          "-=0.88"
        )
        .fromTo(
          ".hero-float",
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.65, stagger: 0.06, ease: "power3.out" },
          "-=0.6"
        );

      // Start Hero choreography right as the Preloader lifts (or immediately if already seen)
      let started = false;
      const playIntro = () => {
        if (started) return;
        started = true;
        tl.play(0);
      };

      const checkId = window.setTimeout(() => {
        if (
          !(window as Window & { __TOWN_PRELOADER_ACTIVE__?: boolean })
            .__TOWN_PRELOADER_ACTIVE__
        ) {
          playIntro();
        }
      }, 40);

      const fallbackId = window.setTimeout(playIntro, 1800);
      window.addEventListener("town:preloader-lift", playIntro, { once: true });

      // Subtle desktop pointer parallax (no touch/mobile clutter)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        const el = sectionRef.current;
        if (!el) return;

        const qxYellow = gsap.quickTo(cupYellowRef.current, "x", { duration: 0.6, ease: "power2.out" });
        const qyYellow = gsap.quickTo(cupYellowRef.current, "y", { duration: 0.6, ease: "power2.out" });
        const qxRed = gsap.quickTo(cupRedRef.current, "x", { duration: 0.6, ease: "power2.out" });
        const qyRed = gsap.quickTo(cupRedRef.current, "y", { duration: 0.6, ease: "power2.out" });
        const qxGreen = gsap.quickTo(cupGreenRef.current, "x", { duration: 0.6, ease: "power2.out" });
        const qyGreen = gsap.quickTo(cupGreenRef.current, "y", { duration: 0.6, ease: "power2.out" });
        const qxFloat = gsap.quickTo(floatGroupRef.current, "x", { duration: 0.75, ease: "power2.out" });
        const qyFloat = gsap.quickTo(floatGroupRef.current, "y", { duration: 0.75, ease: "power2.out" });

        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          qxYellow(nx * -14);
          qyYellow(ny * -10);
          qxRed(nx * 10);
          qyRed(ny * 12);
          qxGreen(nx * 18);
          qyGreen(ny * -8);
          qxFloat(nx * 24);
          qyFloat(ny * 18);
        };

        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
      });

      return () => {
        window.clearTimeout(checkId);
        window.clearTimeout(fallbackId);
        window.removeEventListener("town:preloader-lift", playIntro);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F5EBDD] pt-24 pb-12 text-[#251A14] md:pt-28 md:pb-16"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
        {/* Central Editorial Composition: Headline + Layered Trio Cups */}
        <div className="relative py-6 md:py-10">
          {/* Decorative Floating Beans & Brand Graphic Marks */}
          <div
            ref={floatGroupRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
          >
            <div className="hero-float absolute -top-5 left-1 sm:top-2 md:left-[8%]">
              <Image
                src="/images/beans/bean-01.webp"
                alt=""
                width={52}
                height={62}
                className="h-auto w-7 rotate-[-22deg] sm:w-9 md:w-12"
              />
            </div>
            <div className="hero-float absolute -top-6 right-1 sm:top-6 md:right-[10%]">
              <BrandSticker name="starburst" size={64} className="w-9 sm:w-12 md:w-16" />
            </div>
            <div className="hero-float hidden md:block absolute bottom-16 left-[12%]">
              <BrandSticker name="coffee-splash" size={76} className="w-16" />
            </div>
            <div className="hero-float hidden sm:block absolute top-[46%] right-[4%] md:right-[6%]">
              <Image
                src="/images/beans/bean-04.webp"
                alt=""
                width={56}
                height={56}
                className="h-auto w-9 rotate-[28deg] md:w-13"
              />
            </div>
            <div className="hero-float hidden sm:block absolute bottom-8 right-[24%]">
              <Image
                src="/images/beans/bean-07.webp"
                alt=""
                width={46}
                height={56}
                className="h-auto w-8 rotate-[-14deg] md:w-11"
              />
            </div>
            <div className="hero-float hidden md:block absolute top-[22%] left-[21%]">
              <BrandSticker name="curved-arrow" size={62} className="w-14 opacity-85" />
            </div>
          </div>

          {/* Giant Display Headline (z-10 behind center cup overlap, fully legible) */}
          <div className="relative z-10 text-center">
            <h1 className="flex flex-col items-center">
              <span className="overflow-hidden block">
                <span ref={line1Ref} className="type-hero block text-[#251A14]">
                  GOOD DAYS.
                </span>
              </span>
              <span className="overflow-hidden block mt-1 md:mt-2">
                <span ref={line2Ref} className="type-hero-italic block text-[#251A14]">
                  Great Coffee.
                </span>
              </span>
            </h1>
          </div>

          {/* Three Branded Takeaway Cups Overlapping Lower Headline Edge */}
          <div className="relative z-20 mx-auto -mt-4 flex max-w-[780px] items-end justify-center px-2 sm:-mt-8 md:-mt-12">
            {/* Left Butter Yellow Cup */}
            <div
              ref={cupYellowRef}
              className="relative -mr-5 mb-2 w-[30%] max-w-[215px] origin-bottom -rotate-12 sm:-mr-8 md:-mr-10"
            >
              <Image
                src="/images/hero/cup-yellow.webp"
                alt="Town Coffee butter yellow matte takeaway coffee cup"
                width={370}
                height={526}
                priority
                className="h-auto w-full select-none"
              />
            </div>

            {/* Center Largest Cherry Red Cup */}
            <div
              ref={cupRedRef}
              className="relative z-30 w-[37%] max-w-[268px]"
            >
              <Image
                src="/images/hero/cup-red.webp"
                alt="Town Coffee cherry red matte takeaway coffee cup"
                width={410}
                height={580}
                priority
                className="h-auto w-full select-none"
              />
            </div>

            {/* Right Matcha Green Cup */}
            <div
              ref={cupGreenRef}
              className="relative -ml-5 mb-2 w-[30%] max-w-[215px] origin-bottom rotate-12 sm:-ml-8 md:-ml-10"
            >
              <Image
                src="/images/hero/cup-green.webp"
                alt="Town Coffee matcha green matte takeaway coffee cup"
                width={372}
                height={526}
                priority
                className="h-auto w-full select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
