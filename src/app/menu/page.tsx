import type { Metadata } from "next";
import { getMenuCategories, getMenuItems } from "@/lib/sanity";
import { MenuInteractiveClient } from "@/components/menu/MenuInteractiveClient";
import { BrandButton } from "@/components/ui/BrandButton";
import { SITE_CONFIG } from "@/data/townData";

export const metadata: Metadata = {
  title: "Food & Beverage Menu",
  description:
    "Explore Town Coffee Jaipur's gourmet espresso bar beverages, Vietnamese iced coffee, cold brews, breakfasts, sandwiches, burgers, pizzas, pastas, and cheesecakes.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; division?: string }>;
}) {
  const params = await searchParams;
  const [categories, items] = await Promise.all([
    getMenuCategories(),
    getMenuItems(),
  ]);

  return (
    <section className="min-h-screen bg-[#F5EBDD] pt-28 pb-24 text-[#251A14] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#251A14]/20 pb-10 md:flex-row md:items-end">
          <div>
            <p className="type-micro mb-3 text-[#251A14]/70">
              Town Coffee · Gourmet Espresso Bar
            </p>
            <h1 className="type-hero">
              GOOD THINGS
              <br />
              <span className="type-hero-italic font-normal">On the Menu.</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <BrandButton href={SITE_CONFIG.swiggySearchUrl} external variant="dark">
              Order via Swiggy
            </BrandButton>
            <BrandButton href={SITE_CONFIG.zomatoSearchUrl} external variant="outline-dark">
              Order via Zomato
            </BrandButton>
          </div>
        </div>

        <div className="mt-10">
          <MenuInteractiveClient
            categories={categories}
            items={items}
            initialCategory={params.category}
            initialDivision={params.division}
          />
        </div>
      </div>
    </section>
  );
}
