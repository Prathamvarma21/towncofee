"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, FileDown, X } from "lucide-react";
import type { DietaryTag, MenuCategory, MenuDivision, MenuItem } from "@/types/content";
import { BrandButton } from "@/components/ui/BrandButton";
import { SITE_CONFIG } from "@/data/townData";
import { trackEvent } from "@/lib/analytics";

interface MenuInteractiveClientProps {
  categories: MenuCategory[];
  items: MenuItem[];
  initialCategory?: string;
  initialDivision?: string;
}

export function MenuInteractiveClient({
  categories,
  items,
  initialCategory,
  initialDivision,
}: MenuInteractiveClientProps) {
  const [division, setDivision] = useState<"All" | MenuDivision>(
    initialDivision === "Beverages" || initialDivision === "Food"
      ? initialDivision
      : "All"
  );
  const [activeCat, setActiveCat] = useState<string>(initialCategory || "all");
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    trackEvent("menu_view", {
      division,
      category: activeCat,
    });
  }, [division, activeCat]);

  const visibleCategories = useMemo(() => {
    return categories.filter((c) => division === "All" || c.division === division);
  }, [categories, division]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (division !== "All" && item.division !== division) return false;
      if (activeCat !== "all" && item.categorySlug !== activeCat) return false;
      if (vegOnly && !item.dietary?.includes("Veg" as DietaryTag)) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, division, activeCat, vegOnly, search]);

  const groupedByCat = useMemo(() => {
    return visibleCategories
      .filter((c) => activeCat === "all" || c.slug === activeCat)
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.categorySlug === cat.slug),
      }))
      .filter((group) => group.items.length > 0);
  }, [visibleCategories, activeCat, filteredItems]);

  return (
    <div>
      {/* Division Tabs, Search & Veg Filter Bar */}
      <div className="flex flex-col gap-5 border-b border-[#251A14]/20 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Beverages", "Food"] as const).map((tab) => {
            const active = division === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setDivision(tab);
                  setActiveCat("all");
                }}
                aria-pressed={active}
                className={`min-h-[46px] rounded-[3px] border px-5 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                    : "border-[#251A14]/35 bg-transparent text-[#251A14] hover:border-[#251A14]"
                }`}
              >
                {tab}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            aria-pressed={vegOnly}
            className={`min-h-[46px] rounded-[3px] border px-4 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
              vegOnly
                ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                : "border-[#251A14]/35 bg-transparent text-[#251A14] hover:border-[#251A14]"
            }`}
          >
            Veg Verified
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#251A14]/60" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search menu items"
              placeholder="Search coffee, pasta, burgers..."
              className="h-[46px] w-full rounded-[3px] border border-[#251A14]/40 bg-transparent pr-9 pl-10 text-sm text-[#251A14] placeholder:text-[#251A14]/50 focus:border-[#251A14] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear menu search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#251A14]/70 hover:text-[#251A14]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {SITE_CONFIG.menuPdfUrl ? (
            <BrandButton href={SITE_CONFIG.menuPdfUrl} external variant="outline-dark">
              Download Menu PDF
            </BrandButton>
          ) : (
            <span
              title="Link active once client supplies current official menu PDF URL in Sanity CMS"
              className="inline-flex h-[46px] items-center gap-2 rounded-[3px] border border-[#251A14]/30 px-4 font-mono text-[11px] uppercase tracking-wider text-[#251A14]/70"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>PDF Menu · CMS Link Pending</span>
            </span>
          )}
        </div>
      </div>

      {/* Sticky Category Pill Navigation */}
      <div className="sticky top-[64px] md:top-[74px] z-30 -mx-5 border-b border-[#251A14]/15 bg-[#F5EBDD] px-5 py-3 md:-mx-10 md:px-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCat("all")}
            className={`min-h-[40px] shrink-0 rounded-[3px] border px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
              activeCat === "all"
                ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                : "border-[#251A14]/25 text-[#251A14] hover:border-[#251A14]"
            }`}
          >
            All Categories
          </button>
          {visibleCategories.map((cat) => {
            const active = activeCat === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.slug)}
                className={`min-h-[40px] shrink-0 rounded-[3px] border px-3.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                    : "border-[#251A14]/25 text-[#251A14] hover:border-[#251A14]"
                }`}
              >
                {cat.number} · {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Transparent Data Honesty Notice */}
      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[#251A14]/70">
        Pricing note: Listed INR figures reflect verified public delivery menus. Items marked
        “Confirm in CMS” await final dine-in tariff confirmation from Town Coffee.
      </p>

      {/* Menu Category Sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${division}-${activeCat}-${vegOnly}-${search}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 flex flex-col gap-16"
        >
          {groupedByCat.length === 0 ? (
            <div className="rounded-[4px] border border-[#251A14]/25 p-10 text-center">
              <p className="font-display text-2xl font-bold uppercase">
                No matching menu items found
              </p>
              <p className="mt-2 text-sm text-[#251A14]/75">
                Try clearing your search filter or switching between Beverages and Food.
              </p>
            </div>
          ) : (
            groupedByCat.map(({ category, items: catItems }) => (
              <section key={category.id} aria-labelledby={`cat-heading-${category.slug}`}>
                <div className="flex flex-col justify-between gap-2 border-b border-[#251A14] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="type-micro text-[#251A14]/65">
                      {category.number} · {category.division}
                    </span>
                    <h2
                      id={`cat-heading-${category.slug}`}
                      className="mt-1 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl"
                    >
                      {category.title}
                    </h2>
                  </div>
                  <p className="text-sm text-[#251A14]/75">{category.tagline}</p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {catItems.map((item) => (
                    <article
                      key={item.id}
                      className="flex items-start gap-5 border-b border-[#251A14]/15 pb-6"
                    >
                      {item.image && (
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[4px] border border-[#251A14]/15 p-1.5">
                          <Image
                            src={item.image}
                            alt={item.imageAlt || item.name}
                            fill
                            sizes="96px"
                            className="object-contain p-1"
                          />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between gap-2">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                            {item.name}
                          </h3>
                          <span className="shrink-0 font-mono text-base font-bold">
                            {item.priceVerified && item.priceInr
                              ? `₹${item.priceInr}`
                              : "Confirm in CMS"}
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed text-[#251A14]/80">
                          {item.description}
                        </p>

                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          {item.dietary?.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[2px] border border-[#251A14]/35 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#251A14]/60">
                            {item.availableOutlets.includes("all")
                              ? "All 4 Jaipur Outlets"
                              : item.availableOutlets.join(", ")}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
