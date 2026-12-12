import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, Phone, ArrowLeft } from "lucide-react";
import { getOutletBySlug, getOutlets } from "@/lib/sanity";
import { BrandButton } from "@/components/ui/BrandButton";
import { OUTLET_LOCATIONS } from "@/data/townData";

export async function generateStaticParams() {
  return OUTLET_LOCATIONS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const outlet = await getOutletBySlug(slug);
  if (!outlet) return { title: "Outlet Not Found" };

  return {
    title: `${outlet.name} — Café & Espresso Bar`,
    description: `Visit ${outlet.name} at ${outlet.address}. Explore timings, directions, facilities, gallery, and online ordering.`,
    alternates: { canonical: `/locations/${outlet.slug}` },
  };
}

export default async function OutletDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [outlet, allOutlets] = await Promise.all([
    getOutletBySlug(slug),
    getOutlets(),
  ]);

  if (!outlet) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: outlet.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: outlet.address,
      addressLocality: "Jaipur",
      addressRegion: "RJ",
      postalCode: outlet.postalCode,
      addressCountry: "IN",
    },
    telephone: outlet.phoneDisplay,
    servesCuisine: ["Specialty Coffee", "Espresso", "Breakfast", "Cafe"],
    url: `https://towncoffee.in/locations/${outlet.slug}`,
    hasMap: outlet.googleMapsUrl,
    priceRange: "₹₹",
  };

  const otherOutlets = allOutlets.filter((o) => o.slug !== outlet.slug);

  return (
    <article className="min-h-screen bg-[#F5EBDD] text-[#251A14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cinematic Dark Espresso Outlet Hero */}
      <header className="bg-[#251A14] pt-28 pb-16 text-[#F5EBDD] md:pt-36 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/75 hover:text-[#F5EBDD]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Jaipur Outlets</span>
          </Link>

          <p className="type-micro mt-6 text-[#F5EBDD]/70">{outlet.neighbourhoodTag}</p>
          <h1 className="type-hero mt-2 text-[#F5EBDD]">{outlet.shortName}</h1>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#F5EBDD]/20 lg:col-span-7">
              <Image
                src={outlet.exteriorImage}
                alt={outlet.exteriorAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-5 rounded-[6px] border border-[#F5EBDD]/20 p-6 lg:col-span-5 md:p-8">
              <ul className="flex flex-col gap-4 text-sm md:text-base text-[#F5EBDD]/90">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{outlet.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {outlet.hours}
                    {!outlet.hoursConfirmed && (
                      <span className="ml-2 font-mono text-[11px] uppercase opacity-65">
                        (Confirm exact timing in Sanity CMS)
                      </span>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  <a href={outlet.phoneHref} className="underline underline-offset-4">
                    {outlet.phoneDisplay}
                  </a>
                </li>
              </ul>

              <div className="mt-2 flex flex-wrap gap-3">
                <BrandButton href={outlet.googleMapsUrl} external variant="light">
                  Get Directions
                </BrandButton>
                <BrandButton href={outlet.swiggyUrl} external variant="outline-light">
                  Order on Swiggy
                </BrandButton>
                <BrandButton href={outlet.zomatoUrl} external variant="outline-light">
                  Zomato
                </BrandButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Outlet Details, Gallery, Facilities & Verified Google Map Embed */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="type-micro mb-3 text-[#251A14]/65">Space &amp; Facilities</p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
              Around This Café
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-base text-[#251A14]/85">
              {outlet.outletHighlights.map((hl) => (
                <li key={hl}>— {hl}</li>
              ))}
            </ul>

            <h3 className="type-micro mt-8 mb-3 text-[#251A14]/65">Available Facilities</h3>
            <div className="flex flex-wrap gap-2">
              {outlet.facilities.map((fac) => (
                <span
                  key={fac}
                  className="rounded-[3px] border border-[#251A14]/35 px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider"
                >
                  {fac}
                </span>
              ))}
            </div>

            <div className="mt-10 border-t border-[#251A14]/20 pt-6">
              <h3 className="font-display text-2xl font-bold uppercase">
                Menu at {outlet.shortName}
              </h3>
              <p className="mt-2 text-sm text-[#251A14]/80">
                Full gourmet espresso bar, iced coffees, cold brews, breakfasts, burgers,
                pastas, pizzas &amp; desserts served daily.
              </p>
              <div className="mt-5">
                <BrandButton href="/menu" variant="dark">
                  Browse Full Menu
                </BrandButton>
              </div>
            </div>
          </div>

          {/* Verified Google Maps Embed */}
          <div className="lg:col-span-6">
            <p className="type-micro mb-3 text-[#251A14]/65">Navigation Map</p>
            <div className="aspect-[16/11] w-full overflow-hidden rounded-[6px] border border-[#251A14]/25">
              <iframe
                title={`Google Map for ${outlet.name}`}
                src={`https://maps.google.com/maps?q=${outlet.googleMapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Authentic Image Gallery */}
        <section className="mt-20 border-t border-[#251A14]/20 pt-14">
          <p className="type-micro mb-3 text-[#251A14]/65">Outlet Photography</p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Inside Town Coffee
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {outlet.galleryImages.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#251A14]/20"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Other Outlets Strip */}
        <section className="mt-20 border-t border-[#251A14]/20 pt-12">
          <p className="type-micro mb-4 text-[#251A14]/65">Visit Other Jaipur Neighbourhoods</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherOutlets.map((other) => (
              <Link
                key={other.id}
                href={`/locations/${other.slug}`}
                className="group rounded-[4px] border border-[#251A14]/30 p-5 transition-colors hover:bg-[#251A14] hover:text-[#F5EBDD]"
              >
                <span className="type-micro opacity-65 block">{other.neighbourhoodTag}</span>
                <span className="mt-1 block font-display text-2xl font-bold uppercase">
                  {other.shortName}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
