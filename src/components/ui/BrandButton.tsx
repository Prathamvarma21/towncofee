"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BrandButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "dark" | "light" | "outline-dark" | "outline-light";
  external?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  onTrackClick?: () => void;
}

export function BrandButton({
  href,
  onClick,
  children,
  variant = "dark",
  external = false,
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
  onTrackClick,
}: BrandButtonProps) {
  const magnetRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !magnetRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    magnetRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleLeave = () => {
    if (magnetRef.current) {
      magnetRef.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const variantClass =
    variant === "dark"
      ? "tc-btn-dark"
      : variant === "light"
        ? "tc-btn-light"
        : variant === "outline-dark"
          ? "tc-btn-outline-dark"
          : "tc-btn-outline-light";

  const content = (
    <span
      ref={magnetRef}
      className="relative z-10 inline-flex items-center gap-2.5 transition-transform duration-200 ease-out"
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={onTrackClick}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          className={`group/btn tc-btn ${variantClass} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        onClick={onTrackClick}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`group/btn tc-btn ${variantClass} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={() => {
        onTrackClick?.();
        onClick?.();
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-label={ariaLabel}
      className={`group/btn tc-btn ${variantClass} disabled:opacity-50 ${className}`}
    >
      {content}
    </button>
  );
}
