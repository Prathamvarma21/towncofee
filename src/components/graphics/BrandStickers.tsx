"use client";

import React from "react";

export type StickerName =
  | "smiling-cup"
  | "espresso-machine"
  | "bean-character"
  | "croissant"
  | "takeaway-cup"
  | "starburst"
  | "lightning-bolt"
  | "heart"
  | "coffee-splash"
  | "sun"
  | "curved-arrow"
  | "coffee-pot";

interface StickerProps {
  name: StickerName;
  className?: string;
  size?: number;
  darkSurface?: boolean;
}

const ESPRESSO = "#251A14";
const VANILLA = "#F5EBDD";
const CHERRY = "#D62828";
const BUTTER = "#F4C430";
const MATCHA = "#6B8E4E";
const COBALT = "#2B59C3";
const ORANGE = "#E86A28";
const PINK = "#E87A90";

export function BrandSticker({
  name,
  className = "",
  size = 76,
  darkSurface = false,
}: StickerProps) {
  const stroke = darkSurface ? VANILLA : ESPRESSO;

  switch (name) {
    case "smiling-cup":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          {/* Steam puffs */}
          <path
            d="M36 22C33 17 38 13 36 8M51 20C48 15 54 11 51 6M64 23C62 18 67 14 65 9"
            stroke={ORANGE}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Saucer */}
          <ellipse cx="48" cy="83" rx="34" ry="8" fill={COBALT} stroke={ESPRESSO} strokeWidth="3" />
          {/* Cup handle */}
          <path
            d="M72 44C84 44 87 60 71 65"
            stroke={ESPRESSO}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M72 44C84 44 87 60 71 65"
            stroke={BUTTER}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Cup body */}
          <path
            d="M22 36H74L68 74C67 80 58 83 48 83C38 83 29 80 28 74L22 36Z"
            fill={BUTTER}
            stroke={ESPRESSO}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Espresso rim */}
          <ellipse cx="48" cy="36" rx="26" ry="7" fill="#5A331E" stroke={ESPRESSO} strokeWidth="3" />
          {/* Eyes & smile */}
          <ellipse cx="40" cy="54" rx="3.2" ry="4.5" fill={ESPRESSO} />
          <ellipse cx="56" cy="54" rx="3.2" ry="4.5" fill={ESPRESSO} />
          <circle cx="33" cy="60" r="3" fill={PINK} />
          <circle cx="63" cy="60" r="3" fill={PINK} />
          <path d="M41 63C44 68 52 68 55 63" stroke={ESPRESSO} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "espresso-machine":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          {/* Base */}
          <rect x="14" y="76" width="72" height="12" rx="3" fill={COBALT} stroke={ESPRESSO} strokeWidth="3" />
          {/* Body */}
          <rect x="20" y="22" width="60" height="54" rx="6" fill={CHERRY} stroke={ESPRESSO} strokeWidth="3" />
          {/* Top cup warmer */}
          <rect x="24" y="16" width="52" height="8" rx="2" fill={BUTTER} stroke={ESPRESSO} strokeWidth="3" />
          {/* Gauge */}
          <circle cx="36" cy="37" r="7" fill={VANILLA} stroke={ESPRESSO} strokeWidth="2.5" />
          <path d="M36 37L40 33" stroke={CHERRY} strokeWidth="2.5" strokeLinecap="round" />
          {/* Group head + portafilter */}
          <rect x="48" y="34" width="22" height="11" rx="2" fill={VANILLA} stroke={ESPRESSO} strokeWidth="2.5" />
          <path d="M70 39H89" stroke={ESPRESSO} strokeWidth="5" strokeLinecap="round" />
          {/* Espresso streams */}
          <path d="M55 46V60M62 46V60" stroke="#4D2918" strokeWidth="2.5" strokeLinecap="round" />
          {/* Little cup */}
          <path d="M49 60H69L66 76H52L49 60Z" fill={BUTTER} stroke={ESPRESSO} strokeWidth="2.5" />
        </svg>
      );

    case "bean-character":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          {/* Arms */}
          <path d="M26 48C17 44 14 34 19 28" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M74 48C83 52 87 44 84 36" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="18" cy="27" r="5" fill={VANILLA} stroke={ESPRESSO} strokeWidth="2.5" />
          <circle cx="84" cy="35" r="5" fill={VANILLA} stroke={ESPRESSO} strokeWidth="2.5" />
          {/* Legs & butter yellow shoes */}
          <path d="M40 72L34 86M60 72L66 86" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="30" cy="88" rx="9" ry="5" fill={BUTTER} stroke={ESPRESSO} strokeWidth="2.5" />
          <ellipse cx="70" cy="88" rx="9" ry="5" fill={BUTTER} stroke={ESPRESSO} strokeWidth="2.5" />
          {/* Bean body */}
          <ellipse cx="50" cy="48" rx="24" ry="29" fill="#6F3F26" stroke={ESPRESSO} strokeWidth="3" />
          <path d="M50 21C45 36 55 58 50 75" stroke={ESPRESSO} strokeWidth="3" strokeLinecap="round" />
          {/* Face */}
          <circle cx="41" cy="44" r="3.5" fill={VANILLA} />
          <circle cx="59" cy="44" r="3.5" fill={VANILLA} />
          <circle cx="41" cy="44" r="1.5" fill={ESPRESSO} />
          <circle cx="59" cy="44" r="1.5" fill={ESPRESSO} />
          <path d="M43 56C47 60 53 60 57 56" stroke={VANILLA} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "croissant":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M14 62C14 44 30 26 50 26C70 26 86 44 86 62C86 70 76 74 68 68C62 64 56 63 50 63C44 63 38 64 32 68C24 74 14 70 14 62Z"
            fill={BUTTER}
            stroke={ESPRESSO}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M36 29C34 41 34 54 37 64M64 29C66 41 66 54 63 64"
            stroke={ORANGE}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M25 38C24 48 25 57 29 66M75 38C76 48 75 57 71 66"
            stroke={ESPRESSO}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse cx="50" cy="44" rx="12" ry="15" fill={ORANGE} fillOpacity="0.45" stroke={ESPRESSO} strokeWidth="2.5" />
        </svg>
      );

    case "takeaway-cup":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path d="M27 32H73L66 86H34L27 32Z" fill={CHERRY} stroke={ESPRESSO} strokeWidth="3" strokeLinejoin="round" />
          <path d="M29 48H71L69 65H31L29 48Z" fill={VANILLA} stroke={ESPRESSO} strokeWidth="2.5" />
          <rect x="23" y="23" width="54" height="9" rx="3" fill={ESPRESSO} />
          <path d="M29 17H71L74 23H26L29 17Z" fill={BUTTER} stroke={ESPRESSO} strokeWidth="2.5" />
          <path d="M40 56H60" stroke={ESPRESSO} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "starburst":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M50 6L59 32L85 18L69 42L95 52L68 61L83 86L57 70L48 95L40 69L15 84L30 58L6 49L32 40L18 15L43 31L50 6Z"
            fill={BUTTER}
            stroke={ESPRESSO}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="51" r="9" fill={CHERRY} stroke={ESPRESSO} strokeWidth="2.5" />
        </svg>
      );

    case "lightning-bolt":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M58 10L24 54H48L40 90L76 44H52L58 10Z"
            fill={CHERRY}
            stroke={ESPRESSO}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M55 19L33 50H49L44 77L67 47H50L55 19Z"
            fill={BUTTER}
          />
        </svg>
      );

    case "heart":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M50 84C50 84 14 61 14 36C14 23 24 15 35 15C43 15 48 20 50 25C52 20 57 15 65 15C76 15 86 23 86 36C86 61 50 84 50 84Z"
            fill={PINK}
            stroke={ESPRESSO}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M31 28C27 30 25 34 25 38"
            stroke={VANILLA}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "coffee-splash":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M21 63C19 49 32 39 40 44C45 47 46 31 53 26C60 21 66 36 62 46C59 54 74 48 80 57C86 66 72 78 58 76C45 74 23 76 21 63Z"
            fill="#6E3B20"
            stroke={ESPRESSO}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="28" r="5" fill="#6E3B20" stroke={ESPRESSO} strokeWidth="2.5" />
          <circle cx="77" cy="31" r="6" fill={ORANGE} stroke={ESPRESSO} strokeWidth="2.5" />
          <circle cx="83" cy="74" r="4" fill="#6E3B20" stroke={ESPRESSO} strokeWidth="2.5" />
        </svg>
      );

    case "sun":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M50 8V18M50 82V92M8 50H18M82 50H92M20 20L27 27M73 73L80 80M80 20L73 27M27 73L20 80"
            stroke={ORANGE}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="22" fill={BUTTER} stroke={ESPRESSO} strokeWidth="3" />
          <circle cx="43" cy="46" r="2.6" fill={ESPRESSO} />
          <circle cx="57" cy="46" r="2.6" fill={ESPRESSO} />
          <path d="M43 56C46 60 54 60 57 56" stroke={ESPRESSO} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "curved-arrow":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M16 26C36 18 58 28 52 46C47 61 28 56 32 42C36 28 67 34 78 74"
            stroke={stroke}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M64 68L79 77L86 60"
            stroke={stroke}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "coffee-pot":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path d="M35 20C33 15 39 12 37 7M53 18C51 13 56 10 54 6" stroke={MATCHA} strokeWidth="3" strokeLinecap="round" />
          {/* Handle */}
          <path d="M68 42H80C84 42 86 58 80 65H70" stroke={ESPRESSO} strokeWidth="4.5" strokeLinecap="round" />
          {/* Spout */}
          <path d="M30 42L14 35L25 56" fill={COBALT} stroke={ESPRESSO} strokeWidth="3" strokeLinejoin="round" />
          {/* Body */}
          <path d="M30 34H68L72 82H26L30 34Z" fill={COBALT} stroke={ESPRESSO} strokeWidth="3" strokeLinejoin="round" />
          {/* Lid */}
          <path d="M33 34L42 25H56L65 34H33Z" fill={BUTTER} stroke={ESPRESSO} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="49" cy="23" r="3.5" fill={CHERRY} stroke={ESPRESSO} strokeWidth="2.5" />
          {/* Face */}
          <circle cx="43" cy="54" r="2.8" fill={VANILLA} />
          <circle cx="55" cy="54" r="2.8" fill={VANILLA} />
          <path d="M44 63C47 67 51 67 54 63" stroke={VANILLA} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function PreloaderCupVector({ progress }: { progress: number }) {
  const clamped = Math.max(0, Math.min(100, progress));
  // Fill rectangle rises from bottom y=116 up to y=42 inside clipPath
  const fillY = 118 - (clamped / 100) * 76;

  return (
    <svg width="110" height="132" viewBox="0 0 110 132" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="preloader-cup-clip">
          <path d="M23 42H87L78 118H32L23 42Z" />
        </clipPath>
      </defs>
      {/* Cup liquid fill animated by progress */}
      <g clipPath="url(#preloader-cup-clip)">
        <rect x="20" y="40" width="70" height="82" fill="#F5EBDD" />
        <path
          d={`M18 ${fillY} Q 36 ${fillY - 5}, 55 ${fillY} T 92 ${fillY} L 92 126 L 18 126 Z`}
          fill="#251A14"
        />
        {/* Subtle crema top line when filling */}
        {clamped > 5 && (
          <path
            d={`M18 ${fillY} Q 36 ${fillY - 5}, 55 ${fillY} T 92 ${fillY}`}
            stroke="#D62828"
            strokeWidth="3"
            fill="none"
          />
        )}
      </g>
      {/* Cup outline */}
      <path
        d="M23 42H87L78 118H32L23 42Z"
        stroke="#251A14"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Sleeve */}
      <path
        d="M27 68H83M29 94H81"
        stroke="#251A14"
        strokeWidth="2.5"
        strokeDasharray="4 4"
      />
      {/* Takeaway lid */}
      <path
        d="M16 32H94V42H16V32Z"
        fill="#F5EBDD"
        stroke="#251A14"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 21H86L91 32H19L24 21Z"
        fill="#F5EBDD"
        stroke="#251A14"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
