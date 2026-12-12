import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  OUTLET_LOCATIONS,
  CUSTOMER_REVIEWS,
  SITE_CONFIG,
} from "@/data/townData";
import type {
  CustomerReview,
  MenuCategory,
  MenuItem,
  OutletLocation,
} from "@/types/content";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const isSanityConfigured = Boolean(
  projectId && projectId !== "town-coffee-placeholder"
);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function urlForSanityImage(source: SanityImageSource) {
  return builder ? builder.image(source) : null;
}

export async function getMenuCategories(): Promise<MenuCategory[]> {
  if (!sanityClient) return MENU_CATEGORIES;
  try {
    const query = `*[_type == "menuCategory"] | order(sortOrder asc){
      "id": _id,
      number,
      "slug": slug.current,
      title,
      division,
      tagline,
      "image": image.asset->url,
      imageAlt
    }`;
    const data = await sanityClient.fetch<MenuCategory[]>(query);
    return data && data.length > 0 ? data : MENU_CATEGORIES;
  } catch {
    return MENU_CATEGORIES;
  }
}

export async function getMenuItems(): Promise<MenuItem[]> {
  if (!sanityClient) return MENU_ITEMS;
  try {
    const query = `*[_type == "menuItem"]{
      "id": _id,
      name,
      "categorySlug": category->slug.current,
      division,
      description,
      priceInr,
      priceVerified,
      dietary,
      "image": image.asset->url,
      featuredSignature,
      availableOutlets
    }`;
    const data = await sanityClient.fetch<MenuItem[]>(query);
    return data && data.length > 0 ? data : MENU_ITEMS;
  } catch {
    return MENU_ITEMS;
  }
}

export async function getOutlets(): Promise<OutletLocation[]> {
  if (!sanityClient) return OUTLET_LOCATIONS;
  try {
    const query = `*[_type == "outlet"]{
      "id": _id,
      "slug": slug.current,
      name,
      shortName,
      address,
      hours,
      hoursConfirmed,
      phoneDisplay,
      phoneConfirmed,
      googleMapsUrl,
      swiggyUrl,
      zomatoUrl,
      "exteriorImage": exteriorImage.asset->url,
      "interiorImage": interiorImage.asset->url,
      facilities
    }`;
    const data = await sanityClient.fetch<Partial<OutletLocation>[]>(query);
    if (!data || data.length === 0) return OUTLET_LOCATIONS;
    return OUTLET_LOCATIONS.map((fallback) => {
      const match = data.find((d) => d.slug === fallback.slug);
      return match ? { ...fallback, ...match } : fallback;
    });
  } catch {
    return OUTLET_LOCATIONS;
  }
}

export async function getOutletBySlug(slug: string): Promise<OutletLocation | undefined> {
  const outlets = await getOutlets();
  return outlets.find((o) => o.slug === slug);
}

export async function getReviews(): Promise<CustomerReview[]> {
  if (!sanityClient) return CUSTOMER_REVIEWS;
  try {
    const query = `*[_type == "customerReview" && verified == true]{
      "id": _id,
      quote,
      reviewerName,
      rating,
      source
    }`;
    const data = await sanityClient.fetch<CustomerReview[]>(query);
    return data && data.length > 0 ? data : CUSTOMER_REVIEWS;
  } catch {
    return CUSTOMER_REVIEWS;
  }
}

export function getSiteConfig() {
  return SITE_CONFIG;
}
