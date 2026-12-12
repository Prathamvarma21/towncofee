"use client";

import React from "react";

interface EditorialMarqueeProps {
  items: string[];
  variant?: "dark" | "light";
  speedSeconds?: number;
}

export function EditorialMarquee({
  items,
  variant = "dark",
  speedSeconds = 26,
}: EditorialMarqueeProps) {
  const isDark = variant === "dark";
  const trackItems = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border-y select-none ${
        isDark
          ? "border-[#F5EBDD]/20 bg-[#251A14] text-[#F5EBDD]"
          : "border-[#251A14]/20 bg-[#F5EBDD] text-[#251A14]"
      }`}
    >
      <div
        style={{ animationDuration: `${speedSeconds}s` }}
        className="flex w-max items-center gap-8 py-3.5 animate-[marqueeScroll_linear_infinite] motion-reduce:animate-none"
      >
        {trackItems.map((label, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em]">
              {label}
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="shrink-0 opacity-75"
            >
              <path
                d="M6 0L7.3 4.7L12 6L7.3 7.3L6 12L4.7 7.3L0 6L4.7 4.7L6 0Z"
                fill="currentColor"
              />
            </svg>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marqueeScroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
}

export function RotatingEspressoSeal({
  className = "",
  size = 132,
  darkSurface = false,
}: {
  className?: string;
  size?: number;
  darkSurface?: boolean;
}) {
  const ink = darkSurface ? "#F5EBDD" : "#251A14";

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full animate-[spinSlow_24s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <path
            id={`seal-circle-${darkSurface ? "d" : "l"}`}
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="none"
          stroke={ink}
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <text
          fill={ink}
          fontSize="7.8"
          fontWeight="700"
          letterSpacing="1.65"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <textPath href={`#seal-circle-${darkSurface ? "d" : "l"}`} startOffset="2%">
            TOWN COFFEE · ESPRESSO BAR · JAIPUR ·
          </textPath>
        </text>
      </svg>

      {/* Center espresso cup emblem */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        className="absolute"
      >
        <path
          d="M10 13H25L23 26H12L10 13Z"
          fill="#D62828"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M8 10.5H27" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M12 7.5H23L24.5 10.5H10.5L12 7.5Z" fill="#F4C430" stroke={ink} strokeWidth="1.8" />
      </svg>

      <style jsx>{`
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
