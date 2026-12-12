import { defineField, defineType } from "sanity";

export const menuCategoryType = defineType({
  name: "menuCategory",
  title: "Menu Category",
  type: "document",
  fields: [
    defineField({ name: "number", title: "Display Number (e.g. 01)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "title", title: "Category Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({
      name: "division",
      title: "Division",
      type: "string",
      options: { list: ["Beverages", "Food"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "tagline", title: "Short Tagline", type: "string" }),
    defineField({ name: "image", title: "Category Product Cutout", type: "image", options: { hotspot: true } }),
    defineField({ name: "imageAlt", title: "Image Alt Text", type: "string" }),
    defineField({ name: "sortOrder", title: "Sort Order", type: "number" }),
  ],
});

export const menuItemType = defineType({
  name: "menuItem",
  title: "Menu Item",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Item Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "menuCategory" }], validation: (r) => r.required() }),
    defineField({
      name: "division",
      title: "Division",
      type: "string",
      options: { list: ["Beverages", "Food"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "priceInr", title: "Verified Price (INR)", type: "number" }),
    defineField({ name: "priceVerified", title: "Client Confirmed INR Price", type: "boolean", initialValue: false }),
    defineField({
      name: "dietary",
      title: "Dietary Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { list: ["Veg", "Contains Egg", "Non-Veg", "Dairy Free Option"] },
    }),
    defineField({ name: "image", title: "Product Photograph", type: "image", options: { hotspot: true } }),
    defineField({ name: "featuredSignature", title: "Feature in Signature Drinks", type: "boolean", initialValue: false }),
    defineField({
      name: "availableOutlets",
      title: "Available Outlets",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
});

export const outletType = defineType({
  name: "outlet",
  title: "Town Coffee Outlet",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Outlet Full Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "shortName", title: "Neighbourhood Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "shortName" }, validation: (r) => r.required() }),
    defineField({ name: "address", title: "Complete Address", type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({ name: "hours", title: "Opening Hours", type: "string", validation: (r) => r.required() }),
    defineField({ name: "hoursConfirmed", title: "Client Confirmed Hours", type: "boolean", initialValue: false }),
    defineField({ name: "phoneDisplay", title: "Contact Number", type: "string" }),
    defineField({ name: "phoneConfirmed", title: "Client Confirmed Phone", type: "boolean", initialValue: false }),
    defineField({ name: "googleMapsUrl", title: "Verified Google Maps URL", type: "url" }),
    defineField({ name: "swiggyUrl", title: "Verified Swiggy Order URL", type: "url" }),
    defineField({ name: "zomatoUrl", title: "Verified Zomato Order URL", type: "url" }),
    defineField({ name: "exteriorImage", title: "Exterior Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "interiorImage", title: "Interior Photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "galleryImages",
      title: "Gallery Photos",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({ name: "facilities", title: "Available Facilities", type: "array", of: [{ type: "string" }] }),
  ],
});

export const reviewType = defineType({
  name: "customerReview",
  title: "Verified Customer Review",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "Review Excerpt", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "reviewerName", title: "Public Display Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "rating", title: "Rating (e.g. 5.0 / 5)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "source", title: "Review Source", type: "string", validation: (r) => r.required() }),
    defineField({ name: "verified", title: "Verified Permission to Display", type: "boolean", initialValue: true }),
  ],
});

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site & Brand Settings",
  type: "document",
  fields: [
    defineField({ name: "instagramUrl", title: "Official Instagram URL", type: "url" }),
    defineField({ name: "primaryOrderUrl", title: "Primary Online Ordering URL", type: "url" }),
    defineField({ name: "menuPdfUrl", title: "Official Menu PDF URL", type: "url" }),
    defineField({ name: "storyFoundingNote", title: "Client-Approved Brand History Note", type: "text", rows: 4 }),
    defineField({ name: "storyFounders", title: "Client-Approved Founder Credits", type: "string" }),
  ],
});
