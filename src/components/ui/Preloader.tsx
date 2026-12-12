"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { PreloaderCupVector } from "@/components/graphics/BrandStickers";

const STORAGE_KEY = "town_preloader_v2_seen";

declare global {
  interface Window {
    __TOWN_PRELOADER_ACTIVE__?: boolean;
  }
}

export function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = window.sessionStorage.getItem(STORAGE_KEY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      window.__TOWN_PRELOADER_ACTIVE__ = false;
      window.dispatchEvent(new CustomEvent("town:preloader-lift"));
      return;
    }

    window.__TOWN_PRELOADER_ACTIVE__ = true;

    let rafId = 0;
    let exitTimer = 0;
    let unmountTimer = 0;
    let completed = false;
    const start = performance.now();
    const duration = 1050;

    const finish = () => {
      if (completed) return;
      completed = true;
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      window.__TOWN_PRELOADER_ACTIVE__ = false;
      setExiting(true);
      window.dispatchEvent(new CustomEvent("town:preloader-lift"));
      unmountTimer = window.setTimeout(() => setMounted(false), 620);
    };

    const step = (now: number) => {
      setMounted(true);
      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(next);

      if (next < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        exitTimer = window.setTimeout(finish, 160);
      }
    };

    rafId = requestAnimationFrame(step);

    const safetyTimer = window.setTimeout(finish, 2000);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#F5EBDD] px-6 py-10 text-[#251A14] transition-transform duration-600 ease-[cubic-bezier(0.19,1,0.22,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
      aria-live="polite"
      aria-label="Loading Town Coffee Jaipur"
    >
      <div className="type-micro tracking-[0.18em]">Jaipur · Gourmet Espresso Bar</div>

      <div className="flex flex-col items-center gap-6">
        <Image
          src="/brand/logo-espresso.webp"
          alt="Town Coffee Gourmet Espresso Bar"
          width={210}
          height={96}
          priority
          className="h-auto w-[170px] md:w-[210px]"
        />

        <PreloaderCupVector progress={progress} />

        <div className="flex items-baseline gap-2 font-mono text-2xl font-bold tracking-tight md:text-3xl">
          <span>{String(progress).padStart(3, "0")}</span>
          <span className="text-sm">%</span>
        </div>
      </div>

      <div className="type-micro opacity-70">Brewing Your Everyday Escape</div>
    </div>
  );
}
