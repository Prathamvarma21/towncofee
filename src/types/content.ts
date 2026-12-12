export type MenuDivision = "Beverages" | "Food";

export type MenuCategorySlug =
  | "espresso-hot-coffee"
  | "iced-coffee"
  | "cold-brews"
  | "frappes-shakes"
  | "breakfast"
  | "sandwiches-burgers"
  | "pizza-pasta"
  | "desserts";

export type DietaryTag = "Veg" | "Contains Egg" | "Non-Veg" | "Dairy Free Option";

export interface MenuCategory {
  id: string;
  number: string;
  slug: MenuCategorySlug;
  title: string;
  division: MenuDivision;
  tagline: string;
  image: string;
  imageAlt: string;
  accentSticker: "cup" | "iced" | "bolt" | "splash" | "sun" | "burger" | "pasta" | "croissant";
}

export interface MenuItem {
  id: string;
  name: string;
  categorySlug: MenuCategorySlug;
  division: MenuDivision;
  description: string;
  priceInr: number | null;
  priceNote?: string;
  priceVerified: boolean;
  dietary?: DietaryTag[];
  image?: string;
  imageAlt?: string;
  featuredSignature?: boolean;
  availableOutlets: string[]; // outlet slugs or ['all']
  highlightNote?: string;
}

export interface SignatureDrink {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  priceInr: number | null;
  priceVerified: boolean;
  image: string;
  imageAlt: string;
  ingredients: {
    label: string;
    color: "cherry" | "butter" | "matcha" | "cobalt" | "orange";
  }[];
  menuCategorySlug: MenuCategorySlug;
}

export interface OutletLocation {
  id: string;
  slug: "malviya-nagar" | "bais-godam" | "vaishali-nagar" | "khatipura-road";
  name: string;
  shortName: string;
  neighbourhoodTag: string;
  address: string;
  city: string;
  postalCode: string;
  hours: string;
  hoursConfirmed: boolean;
  phoneDisplay: string;
  phoneHref: string;
  phoneConfirmed: boolean;
  googleMapsUrl: string;
  googleMapsEmbedQuery: string;
  swiggyUrl: string;
  zomatoUrl: string;
  exteriorImage: string;
  exteriorAlt: string;
  interiorImage: string;
  interiorAlt: string;
  galleryImages: { src: string; alt: string }[];
  facilities: string[];
  mapCoordinates: { xPercent: number; yPercent: number };
  outletHighlights: string[];
}

export interface CustomerReview {
  id: string;
  quote: string;
  reviewerName: string;
  rating: string;
  source: string;
}

export interface GalleryCard {
  id: string;
  image: string;
  alt: string;
  note: string;
  rotationDeg: number;
  category: string;
  aspect: "portrait" | "landscape" | "square";
}
