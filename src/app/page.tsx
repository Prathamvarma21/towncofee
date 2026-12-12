import type { Metadata } from "next";
import {
  GALLERY_CARDS,
  SIGNATURE_DRINKS,
} from "@/data/townData";
import {
  getMenuCategories,
  getOutlets,
  getReviews,
} from "@/lib/sanity";
import { HeroSection } from "@/components/home/HeroSection";
import { ScrollExperienceSection } from "@/components/home/ScrollExperienceSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { MenuShowcaseSection } from "@/components/home/MenuShowcaseSection";
import { SignatureDrinksSection } from "@/components/home/SignatureDrinksSection";
import { FoodEditorialSection } from "@/components/home/FoodEditorialSection";
import { CafeFilmSection } from "@/components/home/CafeFilmSection";
import { LocationsSection } from "@/components/home/LocationsSection";
import { CommunityGallerySection } from "@/components/home/CommunityGallerySection";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";

export const metadata: Metadata = {
  title: "Town Coffee — Gourmet Espresso Bar | Jaipur, India",
  description:
    "Explore Town Coffee in Jaipur — specialty espresso, iced lattes, cold brews, and all-day café comfort food across four neighbourhoods.",
};

export default async function HomePage() {
  const [categories, outlets, reviews] = await Promise.all([
    getMenuCategories(),
    getOutlets(),
    getReviews(),
  ]);

  return (
    <>
      {/* 01: Cinematic Warm Vanilla Hero */}
      <HeroSection />

      {/* 02: Scroll-Controlled Coffee Experience (Vanilla -> Espresso wipe + 135-frame Canvas) */}
      <ScrollExperienceSection />

      {/* 03: Brand Introduction + Walking Mascot */}
      <BrandIntroSection />

      {/* 04: Animated Horizontal Menu Showcase */}
      <MenuShowcaseSection categories={categories} />

      {/* 05: Interactive Signature Drinks Selector */}
      <SignatureDrinksSection drinks={SIGNATURE_DRINKS} />

      {/* 06: Food Editorial Grid */}
      <FoodEditorialSection />

      {/* 07: Full-Screen Authentic Café Film */}
      <CafeFilmSection />

      {/* 08: Interactive Jaipur Outlets + Decorative Illustrated Map */}
      <LocationsSection outlets={outlets} />

      {/* 09: Community & Polaroid Magazine Collage */}
      <CommunityGallerySection cards={GALLERY_CARDS} />

      {/* 10: Verified Customer Reviews */}
      <CustomerReviewsSection reviews={reviews} />
    </>
  );
}
