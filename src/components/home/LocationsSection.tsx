"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import type { OutletLocation } from "@/types/content";
import { BrandButton } from "@/components/ui/BrandButton";
import { JaipurEditorialMap } from "@/components/graphics/JaipurEditorialMap";
import { trackEvent } from "@/lib/analytics";

interface LocationsSectionProps {
  outlets: OutletLocation[];
}

export function LocationsSection({ outlets }: LocationsSectionProps) {
  const [activeSlug, setActiveSlug] = useState(outlets[0]?.slug || "malviya-nagar");
  const [photoMode, setPhotoMode] = useState<"exterior" | "interior">("exterior");

  const activeOutlet = outlets.find((o) => o.slug === activeSlug) || outlets[0];
  const currentImg =
    photoMode === "exterior" ? activeOutlet.exteriorImage : activeOutlet.interiorImage;
  const currentAlt =
    photoMode === "exterior" ? activeOutlet.exteriorAlt : activeOutlet.interiorAlt;

  return (
    <section className="bg-[#251A14] py-20 text-[#F5EBDD] md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5EBDD]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#F5EBDD]/70">08 · Around Jaipur</p>
            <h2 className="type-section text-[#F5EBDD]">
              SEE YOU
              <br />
              <span className="type-section-italic font-normal">Around Town.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base text-[#F5EBDD]/80 md:text-lg">
            Four neighbourhoods. Your favourite coffee moments.
          </p>
        </div>

        {/* Interactive Split: Photo + Map Left | Outlet Selector & Specs Right */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Animated Outlet Photo + Decorative Jaipur Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[6px] border border-[#F5EBDD]/20 bg-[#251A14]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={`${activeOutlet.slug}-${photoMode}`}
                  initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0.99 }}
                  transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentImg}
                    alt={currentAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Exterior / Interior Switcher */}
              <div className="absolute bottom-3 left-3 z-10 flex gap-1.5 rounded-[3px] border border-[#F5EBDD]/40 bg-[#251A14] p-1">
                <button
                  type="button"
                  onClick={() => setPhotoMode("exterior")}
                  className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    photoMode === "exterior"
                      ? "bg-[#F5EBDD] text-[#251A14]"
                      : "text-[#F5EBDD]/80 hover:text-[#F5EBDD]"
                  }`}
                >
                  Lounge / Space
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoMode("interior")}
                  className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    photoMode === "interior"
                      ? "bg-[#F5EBDD] text-[#251A14]"
                      : "text-[#F5EBDD]/80 hover:text-[#F5EBDD]"
                  }`}
                >
                  Interior View
                </button>
              </div>
            </div>

            <JaipurEditorialMap
              outlets={outlets}
              activeSlug={activeSlug}
              onSelectOutlet={(slug) => setActiveSlug(slug as OutletLocation["slug"])}
            />
          </div>

          {/* Right: Animated Selector List & Active Outlet Details */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <p className="type-micro mb-3 text-[#F5EBDD]/60">Choose an Outlet</p>
              <div className="flex flex-col border-t border-[#F5EBDD]/20">
                {outlets.map((outlet, idx) => {
                  const selected = outlet.slug === activeSlug;
                  return (
                    <button
                      key={outlet.id}
                      type="button"
                      onClick={() => setActiveSlug(outlet.slug)}
                      aria-pressed={selected}
                      className={`group flex min-h-[68px] items-center justify-between border-b border-[#F5EBDD]/20 px-4 py-4 text-left transition-colors duration-200 ${
                        selected
                          ? "bg-[#F5EBDD] text-[#251A14]"
                          : "text-[#F5EBDD] hover:bg-[#F5EBDD]/10"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-xs opacity-70 block">
                          0{idx + 1} · {outlet.neighbourhoodTag}
                        </span>
                        <span className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
                          {outlet.shortName}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-transform duration-200 ${
                          selected ? "translate-x-0.5 -translate-y-0.5" : "opacity-60 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Outlet Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOutlet.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="rounded-[6px] border border-[#F5EBDD]/20 p-6 md:p-8"
              >
                <p className="type-micro text-[#F5EBDD]/65">{activeOutlet.neighbourhoodTag}</p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase md:text-3xl">
                  {activeOutlet.name}
                </h3>

                <ul className="mt-5 flex flex-col gap-3.5 text-sm md:text-base text-[#F5EBDD]/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{activeOutlet.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {activeOutlet.hours}
                      {!activeOutlet.hoursConfirmed && (
                        <span className="ml-2 font-mono text-[11px] uppercase opacity-65">
                          (Confirm hours via CMS)
                        </span>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                    <a
                      href={activeOutlet.phoneHref}
                      className="underline underline-offset-4 hover:opacity-75"
                    >
                      {activeOutlet.phoneDisplay}
                    </a>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <BrandButton
                    href={activeOutlet.googleMapsUrl}
                    external
                    variant="light"
                    onTrackClick={() =>
                      trackEvent("directions_click", { outlet: activeOutlet.slug })
                    }
                  >
                    Get Directions
                  </BrandButton>
                  <BrandButton
                    href={`/locations/${activeOutlet.slug}`}
                    variant="outline-light"
                    onTrackClick={() =>
                      trackEvent("outlet_view", { outlet: activeOutlet.slug })
                    }
                  >
                    View Outlet
                  </BrandButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
