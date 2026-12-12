"use client";

import React, { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function CafeFilmSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <section
      aria-label="Town Coffee café atmosphere film"
      className="relative h-[78svh] min-h-[480px] w-full overflow-hidden bg-[#251A14] text-[#F5EBDD] md:h-[92svh]"
    >
      <video
        ref={videoRef}
        src="/videos/town-cafe-film.mp4"
        poster="/videos/town-cafe-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />

      {/* Subtle uniform dark espresso scrim for clean Vanilla text legibility (no gradient washout) */}
      <div className="pointer-events-none absolute inset-0 bg-[#251A14]/45" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 py-10 md:px-10 md:py-14">
        <div className="flex items-center justify-between">
          <span className="type-micro">07 · Inside Town Coffee</span>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={paused ? "Play café film" : "Pause café film"}
            className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-[#F5EBDD] bg-[#251A14] px-4 font-mono text-xs font-bold uppercase tracking-wider text-[#F5EBDD] transition-colors duration-200 hover:bg-[#F5EBDD] hover:text-[#251A14]"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Play Film</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause Film</span>
              </>
            )}
          </button>
        </div>

        <div>
          <h2 className="type-section text-[#F5EBDD]">
            GREAT COFFEE.
            <br />
            GREAT FOOD.
            <br />
            <span className="type-section-italic font-normal">Great Vibe.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-[#F5EBDD]/85 md:text-base">
            Fresh espresso dialed in daily, silky latte pours, warm plates, and sunlit tables
            built for unhurried Jaipur conversations.
          </p>
        </div>
      </div>
    </section>
  );
}
