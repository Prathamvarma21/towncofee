"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CustomerReview } from "@/types/content";

interface CustomerReviewsSectionProps {
  reviews: CustomerReview[];
}

export function CustomerReviewsSection({ reviews }: CustomerReviewsSectionProps) {
  const [index, setIndex] = useState(0);
  const current = reviews[index] || reviews[0];

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  return (
    <section className="border-t border-[#251A14]/15 bg-[#F5EBDD] py-20 text-[#251A14] md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#251A14]/70">10 · Verified Public Voices</p>
            <h2 className="type-section">
              GOOD WORDS.
              <br />
              <span className="type-section-italic font-normal">Great Company.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="mr-2 flex items-center gap-1.5">
              {reviews.map((rev, i) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View review ${i + 1} by ${rev.reviewerName}`}
                  aria-pressed={i === index}
                  className={`h-10 min-w-[40px] rounded-[3px] border px-2 font-mono text-xs font-bold transition-colors ${
                    i === index
                      ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                      : "border-[#251A14]/25 bg-transparent text-[#251A14] hover:border-[#251A14]"
                  }`}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous customer review"
              className="flex h-12 w-12 items-center justify-center rounded-[3px] border border-[#251A14] bg-transparent text-[#251A14] transition-colors hover:bg-[#251A14] hover:text-[#F5EBDD]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next customer review"
              className="flex h-12 w-12 items-center justify-center rounded-[3px] border border-[#251A14] bg-transparent text-[#251A14] transition-colors hover:bg-[#251A14] hover:text-[#F5EBDD]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Oversized Quote Mark + Animated Review Block */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#251A14]/20 pt-10 md:grid-cols-12 md:pt-14">
          <div className="md:col-span-2">
            <span
              aria-hidden="true"
              className="font-editorial text-[96px] leading-none text-[#251A14] md:text-[136px]"
            >
              “
            </span>
          </div>

          <div className="md:col-span-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-editorial text-2xl italic leading-snug text-[#251A14] sm:text-3xl md:text-4xl">
                  {current.quote}
                </p>

                <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#251A14]/15 pt-5">
                  <div>
                    <cite className="not-italic font-display text-xl font-bold uppercase tracking-tight">
                      {current.reviewerName}
                    </cite>
                    <p className="type-micro mt-1 text-[#251A14]/65">{current.source}</p>
                  </div>
                  <div className="rounded-[3px] border border-[#251A14] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider">
                    Rating · {current.rating}
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
