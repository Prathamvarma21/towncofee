"use client";

import React from "react";
import type { OutletLocation } from "@/types/content";

interface JaipurEditorialMapProps {
  outlets: OutletLocation[];
  activeSlug: string;
  onSelectOutlet: (slug: string) => void;
}

export function JaipurEditorialMap({
  outlets,
  activeSlug,
  onSelectOutlet,
}: JaipurEditorialMapProps) {
  return (
    <div className="relative w-full overflow-hidden rounded-[6px] border border-[#F5EBDD]/20 bg-[#F5EBDD] p-3 md:p-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#F5EBDD]">
        {/* Handcrafted Decorative Jaipur Editorial City Map SVG */}
        <svg
          viewBox="0 0 960 600"
          className="h-full w-full"
          role="img"
          aria-label="Illustrated decorative editorial map of Jaipur showing Town Coffee neighbourhoods"
        >
          <defs>
            <pattern id="jaipur-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="#251A14" fillOpacity="0.14" />
            </pattern>
          </defs>

          {/* Base texture */}
          <rect width="960" height="600" fill="#F5EBDD" />
          <rect width="960" height="600" fill="url(#jaipur-dot-grid)" />

          {/* Aravalli / Nahargarh subtle ridge silhouette */}
          <path
            d="M0 95 Q 140 42 260 88 T 510 68 T 790 86 L 960 54 L 960 0 L 0 0 Z"
            fill="#251A14"
            fillOpacity="0.06"
          />

          {/* Decorative City Roads & Winding Boulevards (no fake labels) */}
          <g stroke="#251A14" strokeLinecap="round" fill="none">
            <path d="M55 210 C 210 185, 390 250, 560 275 S 830 295, 925 260" strokeWidth="14" strokeOpacity="0.12" />
            <path d="M55 210 C 210 185, 390 250, 560 275 S 830 295, 925 260" strokeWidth="2.2" strokeDasharray="8 8" strokeOpacity="0.45" />

            <path d="M195 95 C 215 240, 265 370, 310 535" strokeWidth="12" strokeOpacity="0.12" />
            <path d="M195 95 C 215 240, 265 370, 310 535" strokeWidth="2" strokeDasharray="6 8" strokeOpacity="0.4" />

            <path d="M540 105 C 510 230, 595 360, 745 535" strokeWidth="16" strokeOpacity="0.12" />
            <path d="M540 105 C 510 230, 595 360, 745 535" strokeWidth="2.2" strokeDasharray="9 7" strokeOpacity="0.48" />

            <path d="M90 385 C 270 365, 420 420, 625 445 S 840 440, 925 465" strokeWidth="11" strokeOpacity="0.1" />
          </g>

          {/* Hawa Mahal Inspired Architectural Facade (Top Right Heritage Motif) */}
          <g transform="translate(650, 48)">
            <rect x="0" y="54" width="215" height="92" rx="3" fill="#D62828" stroke="#251A14" strokeWidth="2.5" />
            <rect x="26" y="26" width="163" height="32" rx="2" fill="#E86A28" stroke="#251A14" strokeWidth="2.5" />
            <path d="M54 26 L75 6 L108 6 L128 26 Z" fill="#F4C430" stroke="#251A14" strokeWidth="2.5" />
            <path d="M110 26 L132 8 L162 26 Z" fill="#F4C430" stroke="#251A14" strokeWidth="2.5" />
            {/* Jharokha arched windows */}
            {[18, 56, 94, 132, 170].map((x) => (
              <g key={x}>
                <path
                  d={`M${x} 95 V76 Q${x + 12} 62 ${x + 24} 76 V95 Z`}
                  fill="#F5EBDD"
                  stroke="#251A14"
                  strokeWidth="2"
                />
                <path
                  d={`M${x} 134 V114 Q${x + 12} 102 ${x + 24} 114 V134 Z`}
                  fill="#F5EBDD"
                  stroke="#251A14"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>

          {/* Pink City Heritage Arch / Gatehouse (Bottom Left Motif) */}
          <g transform="translate(65, 445)">
            <rect x="0" y="24" width="142" height="82" rx="4" fill="#E86A28" stroke="#251A14" strokeWidth="2.5" />
            <path d="M38 106 V62 Q71 34 104 62 V106 Z" fill="#F5EBDD" stroke="#251A14" strokeWidth="2.5" />
            <rect x="14" y="10" width="26" height="14" fill="#F4C430" stroke="#251A14" strokeWidth="2" />
            <rect x="102" y="10" width="26" height="14" fill="#F4C430" stroke="#251A14" strokeWidth="2" />
          </g>

          {/* Central Park / Albert Hall inspired botanical dome */}
          <g transform="translate(388, 128)">
            <rect x="0" y="34" width="112" height="50" rx="3" fill="#F4C430" stroke="#251A14" strokeWidth="2.2" />
            <path d="M26 34 Q56 0 86 34 Z" fill="#2B59C3" stroke="#251A14" strokeWidth="2.2" />
            <circle cx="56" cy="56" r="10" fill="#F5EBDD" stroke="#251A14" strokeWidth="2" />
          </g>

          {/* Lush Botanical Trees across neighbourhoods */}
          {[
            [125, 130, 1],
            [320, 260, 0.9],
            [420, 480, 1.05],
            [860, 355, 0.95],
            [620, 195, 0.85],
            [480, 355, 0.8],
          ].map(([cx, cy, s], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy}) scale(${s})`}>
              <line x1="0" y1="14" x2="0" y2="30" stroke="#251A14" strokeWidth="3" strokeLinecap="round" />
              <circle cx="0" cy="6" r="18" fill="#6B8E4E" stroke="#251A14" strokeWidth="2.2" />
              <circle cx="-11" cy="11" r="11" fill="#6B8E4E" stroke="#251A14" strokeWidth="2" />
              <circle cx="11" cy="12" r="10" fill="#6B8E4E" stroke="#251A14" strokeWidth="2" />
            </g>
          ))}

          {/* Compass Ornament */}
          <g transform="translate(888, 528)">
            <circle cx="0" cy="0" r="24" fill="none" stroke="#251A14" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M0 -18 L5 0 L0 18 L-5 0 Z" fill="#251A14" />
            <path d="M-18 0 L0 -5 L18 0 L0 5 Z" fill="#D62828" stroke="#251A14" strokeWidth="1.2" />
          </g>

          {/* Small Decorative City Blocks */}
          <rect x="295" y="160" width="38" height="24" rx="2" fill="#2B59C3" fillOpacity="0.85" stroke="#251A14" strokeWidth="2" />
          <rect x="595" y="345" width="44" height="28" rx="2" fill="#E87A90" fillOpacity="0.85" stroke="#251A14" strokeWidth="2" />
          <rect x="370" y="295" width="34" height="22" rx="2" fill="#F4C430" stroke="#251A14" strokeWidth="2" />
        </svg>

        {/* Interactive Coffee Cup Markers */}
        {outlets.map((outlet, index) => {
          const isActive = outlet.slug === activeSlug;
          return (
            <button
              key={outlet.id}
              type="button"
              onClick={() => onSelectOutlet(outlet.slug)}
              style={{
                left: `${outlet.mapCoordinates.xPercent}%`,
                top: `${outlet.mapCoordinates.yPercent}%`,
              }}
              aria-label={`Select ${outlet.name}`}
              aria-pressed={isActive}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none`}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#251A14] transition-transform duration-300 ${
                  isActive
                    ? "scale-115 bg-[#D62828] text-[#F5EBDD]"
                    : "bg-[#F5EBDD] text-[#251A14] hover:scale-105 hover:bg-[#F4C430]"
                }`}
              >
                {/* Mini takeaway coffee cup icon inside marker */}
                <svg width="20" height="22" viewBox="0 0 24 26" fill="none" aria-hidden="true">
                  <path
                    d="M5 8H19L17 23H7L5 8Z"
                    fill="currentColor"
                    fillOpacity="0.2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M3.5 6H20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M7 3H17L18.5 6H5.5L7 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </span>
              <span
                className={`mt-1.5 whitespace-nowrap rounded-[2px] border border-[#251A14] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 ${
                  isActive
                    ? "bg-[#251A14] text-[#F5EBDD]"
                    : "bg-[#F5EBDD] text-[#251A14]"
                }`}
              >
                0{index + 1} · {outlet.shortName}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-wider text-[#251A14]">
        <span>Decorative Jaipur Neighbourhood Illustration</span>
        <span>Not for GPS Navigation</span>
      </div>
    </div>
  );
}
