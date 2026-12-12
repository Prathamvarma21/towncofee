"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 135;

const SCENE_CHAPTERS = [
  {
    range: [0, 0.22],
    kicker: "01 · Origin",
    title: "IT STARTS WITH A BEAN.",
    caption: "Whole-bean precision & aromatic roast ready to pour.",
  },
  {
    range: [0.22, 0.45],
    kicker: "02 · Chill",
    title: "BREWED WITH INTENTION.",
    caption: "Crystal-clear ice meets tall bar glassware.",
  },
  {
    range: [0.45, 0.78],
    kicker: "03 · Pour",
    title: "MADE FOR YOUR MOMENTS.",
    caption: "Silky cold milk followed by rich espresso swirls.",
  },
  {
    range: [0.78, 1.01],
    kicker: "04 · Serve",
    title: "GOOD COFFEE.\nGREAT VIBES.",
    caption: "Condensed, settled, and cold to the last sip.",
  },
];

function getFramePath(idx: number) {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, idx));
  return `/sequences/iced-latte/frame-${String(clamped).padStart(3, "0")}.webp`;
}

export function ScrollExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cupIntroRef = useRef<HTMLDivElement>(null);
  const beansRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const finalHeadlineRef = useRef<HTMLDivElement>(null);

  const [activeChapter, setActiveChapter] = useState(0);

  const reducedOrLowPerf = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lowMem =
        "deviceMemory" in navigator &&
        Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8) <= 2;
      return prefersReduced || lowMem;
    },
    () => false
  );

  useEffect(() => {
    const isNarrowMobile = window.innerWidth < 768;
    if (reducedOrLowPerf) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx2d = canvas?.getContext("2d");
    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES + 1).fill(null);
    let currentFrame = 1;
    let isDisposed = false;

    const drawFrame = (frameIndex: number) => {
      if (!canvas || !ctx2d) return;
      let img = frames[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset <= 15; offset++) {
          const prev = frames[Math.max(1, frameIndex - offset)];
          const next = frames[Math.min(TOTAL_FRAMES, frameIndex + offset)];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth * dpr;
      const ch = canvas.clientHeight * dpr;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      ctx2d.fillStyle = "#251A14";
      ctx2d.fillRect(0, 0, cw, ch);

      const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx2d.drawImage(img, dx, dy, dw, dh);
    };

    const loadFrame = (idx: number) => {
      if (isDisposed || frames[idx]) return;
      const im = new window.Image();
      im.decoding = "async";
      im.src = getFramePath(idx);
      im.onload = () => {
        if (!isDisposed && idx === currentFrame) drawFrame(currentFrame);
      };
      frames[idx] = im;
    };

    const step = isNarrowMobile ? 3 : 1;
    for (let i = 1; i <= TOTAL_FRAMES; i += 6) loadFrame(i);
    const preloadTimer = window.setTimeout(() => {
      for (let i = 1; i <= TOTAL_FRAMES; i += step) {
        if (i % 6 !== 1) loadFrame(i);
      }
    }, 200);

    // Pure sticky container + ScrollTrigger progress tracking (no DOM reparenting via pin:true!)
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        onUpdate: (self) => {
          const p = self.progress;

          const chIdx = SCENE_CHAPTERS.findIndex((c) => p >= c.range[0] && p < c.range[1]);
          if (chIdx !== -1) setActiveChapter(chIdx);

          const wipeProgress = Math.min(1, p / 0.18);
          if (wipeRef.current) {
            const topInset = Math.max(0, (1 - wipeProgress) * 100);
            wipeRef.current.style.clipPath = `inset(${topInset}% 0 0 0)`;
          }

          if (cupIntroRef.current && beansRef.current) {
            if (p < 0.22) {
              const t = p / 0.22;
              const fadeOut = t > 0.65 ? Math.max(0, 1 - (t - 0.65) / 0.35) : 1;
              cupIntroRef.current.style.opacity = String(fadeOut);
              cupIntroRef.current.style.transform = `translate3d(0, ${(1 - t) * 44}px, 0) scale(${
                0.88 + t * 0.16
              })`;
              beansRef.current.style.opacity = String(fadeOut);
              beansRef.current.style.transform = `translate3d(0, ${-t * 36}px, 0) rotate(${t * 14}deg)`;
            } else {
              cupIntroRef.current.style.opacity = "0";
              beansRef.current.style.opacity = "0";
            }
          }

          if (canvasWrapRef.current) {
            const canvasAlpha = p < 0.14 ? 0 : Math.min(1, (p - 0.14) / 0.1);
            canvasWrapRef.current.style.opacity = String(canvasAlpha);

            const seqStart = 0.18;
            const seqEnd = 0.85;
            const seqNorm = Math.max(0, Math.min(1, (p - seqStart) / (seqEnd - seqStart)));
            const targetIdx = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(1 + seqNorm * (TOTAL_FRAMES - 1))));
            if (targetIdx !== currentFrame) {
              currentFrame = targetIdx;
              drawFrame(currentFrame);
            }

            const shiftNorm = Math.max(0, Math.min(1, (p - 0.85) / 0.15));
            const shiftX = isNarrowMobile ? 0 : shiftNorm * 18;
            canvasWrapRef.current.style.transform = `translate3d(${shiftX}%, 0, 0)`;
          }

          if (finalHeadlineRef.current) {
            const headNorm = Math.max(0, Math.min(1, (p - 0.82) / 0.14));
            finalHeadlineRef.current.style.opacity = String(headNorm);
            finalHeadlineRef.current.style.transform = `translate3d(0, ${(1 - headNorm) * 28}px, 0)`;
          }
        },
      });
    }, sectionRef);

    return () => {
      isDisposed = true;
      window.clearTimeout(preloadTimer);
      ctx.revert();
    };
  }, [reducedOrLowPerf]);

  if (reducedOrLowPerf) {
    return (
      <section className="bg-[#251A14] py-20 text-[#F5EBDD] md:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-6">
            <span className="type-micro mb-4 block text-[#F5EBDD]/70">
              Brewed With Intention
            </span>
            <h2 className="type-section text-[#F5EBDD]">
              GOOD COFFEE.
              <br />
              <span className="type-section-italic font-normal">Great Vibes.</span>
            </h2>
            <p className="mt-5 max-w-md text-[#F5EBDD]/80">
              From freshly roasted espresso beans to ice, cold milk, and slow swirls —
              every glass is built layer by layer at Town Coffee.
            </p>
          </div>
          <div className="flex justify-center md:col-span-6">
            <Image
              src="/sequences/iced-latte/frame-135.webp"
              alt="Finished Town Coffee iced latte with condensation droplets"
              width={960}
              height={540}
              className="h-auto w-full max-w-[540px] rounded-[4px]"
            />
          </div>
        </div>
      </section>
    );
  }

  const chapter = SCENE_CHAPTERS[activeChapter] || SCENE_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Scroll-controlled iced latte preparation story"
      className="relative h-[260vh] w-full bg-[#F5EBDD] md:h-[360vh]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden text-[#F5EBDD]">
        {/* Controlled Background Wipe from Warm Vanilla to Dark Espresso */}
        <div
          ref={wipeRef}
          style={{ clipPath: "inset(100% 0 0 0)" }}
          className="absolute inset-0 bg-[#251A14]"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 py-10 md:px-10 md:py-14">
          {/* Top Progress Strip */}
          <div className="flex items-center justify-between border-b border-current/20 pb-3 mix-blend-difference text-[#F5EBDD]">
            <span className="type-micro">{chapter.kicker}</span>
            <span className="type-micro">Scroll Craft · 135-Frame Sequence</span>
          </div>

          {/* Center Stage: Cup Intro -> HTML Canvas Coffee Sequence */}
          <div className="relative flex flex-1 items-center justify-center">
            <div
              ref={beansRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <Image
                src="/images/beans/bean-02.webp"
                alt=""
                width={64}
                height={64}
                className="absolute top-[18%] left-[22%] w-10 md:w-14"
              />
              <Image
                src="/images/beans/bean-05.webp"
                alt=""
                width={64}
                height={64}
                className="absolute top-[24%] right-[24%] w-11 md:w-14"
              />
              <Image
                src="/images/beans/bean-09.webp"
                alt=""
                width={64}
                height={64}
                className="absolute bottom-[24%] left-[27%] w-10 md:w-12"
              />
              <Image
                src="/images/beans/bean-12.webp"
                alt=""
                width={64}
                height={64}
                className="absolute bottom-[20%] right-[26%] w-10 md:w-14"
              />
            </div>

            <div
              ref={cupIntroRef}
              className="pointer-events-none absolute z-10 flex items-center justify-center"
            >
              <Image
                src="/images/hero/cup-red.webp"
                alt="Town Coffee takeaway cup transitioning into iced latte preparation"
                width={320}
                height={452}
                className="h-auto w-[190px] sm:w-[230px] md:w-[260px]"
              />
            </div>

            <div
              ref={canvasWrapRef}
              style={{ opacity: 0 }}
              className="relative z-10 flex h-full w-full items-center justify-center transition-none"
            >
              <canvas
                ref={canvasRef}
                className="h-[52svh] w-full max-w-[920px] md:h-[68svh]"
                aria-label="Interactive iced latte pouring animation synchronized to scroll"
              />
            </div>

            <div
              ref={finalHeadlineRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute left-0 bottom-4 z-20 max-w-xl md:top-1/2 md:bottom-auto md:-translate-y-1/2"
            >
              <p className="type-micro mb-3 text-[#F5EBDD]/75">Town Signature Pour</p>
              <h2 className="type-section text-[#F5EBDD]">
                GOOD COFFEE.
                <br />
                <span className="type-section-italic font-normal">Great Vibes.</span>
              </h2>
            </div>
          </div>

          {/* Bottom Dynamic Story Caption */}
          <div
            className={`flex items-end justify-between border-t border-current/20 pt-4 transition-opacity duration-300 mix-blend-difference text-[#F5EBDD] ${
              activeChapter === 3 ? "opacity-0 md:opacity-100" : "opacity-100"
            }`}
          >
            <p className="font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl">
              {chapter.title.replace("\n", " ")}
            </p>
            <p className="hidden max-w-xs text-right text-sm text-[#F5EBDD]/80 md:block">
              {chapter.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
