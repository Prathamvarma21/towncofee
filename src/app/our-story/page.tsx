import type { Metadata } from "next";
import Image from "next/image";
import { BrandButton } from "@/components/ui/BrandButton";
import { BrandSticker } from "@/components/graphics/BrandStickers";
import { SITE_CONFIG } from "@/data/townData";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "A little more than coffee — explore the philosophy, espresso bar craft, all-day kitchen, and Jaipur neighbourhood community at Town Coffee.",
  alternates: { canonical: "/our-story" },
};

export default function OurStoryPage() {
  return (
    <article className="min-h-screen bg-[#F5EBDD] pt-28 pb-24 text-[#251A14] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Hero Headline */}
        <header className="border-b border-[#251A14]/20 pb-12">
          <div className="flex items-center justify-between gap-4">
            <p className="type-micro text-[#251A14]/70">Our Story · Jaipur</p>
            <BrandSticker name="smiling-cup" size={56} className="hidden sm:block" />
          </div>
          <h1 className="type-hero mt-3">
            A LITTLE MORE
            <br />
            <span className="type-hero-italic font-normal">Than Coffee.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#251A14]/85 md:text-xl">
            From your first sip to your last conversation, Town Coffee is built as an
            everyday escape across Jaipur—where thoughtful espresso craft meets an
            unhurried all-day table.
          </p>
        </header>

        {/* Chapter 1: Brand Philosophy */}
        <section className="mt-16 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="type-micro mb-3 text-[#251A14]/65">01 · Brand Philosophy</p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
              An Everyday Escape,{" "}
              <span className="type-section-italic font-normal">One Cup at a Time.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#251A14]/85 md:text-lg">
              Town Coffee was imagined not as a stiff template coffee counter, but as a warm
              neighbourhood living room. Whether you arrive early for quiet reading in the
              book corner, open a laptop by the tall steel windows, or sink into the red
              velvet sofa with friends at dusk, every table invites you to linger.
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#251A14]/20">
              <Image
                src="/images/outlets/town-interior-01.webp"
                alt="Town Coffee Jaipur velvet lounge seating and book shelves"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Chapter 2: Espresso & Manual Coffee Culture */}
        <section className="mt-24 grid grid-cols-1 items-center gap-10 border-t border-[#251A14]/20 pt-16 md:grid-cols-12">
          <div className="order-2 grid grid-cols-2 gap-4 md:order-1 md:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#251A14]/20">
              <Image
                src="/images/lifestyle/still-espresso-pull.webp"
                alt="Fresh espresso shot extracting from naked portafilter"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#251A14]/20">
              <Image
                src="/images/lifestyle/still-latte-art.webp"
                alt="Barista pouring microfoam rosetta latte art"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[6px] border border-[#251A14]/20">
              <Image
                src="/images/outlets/town-interior-05.webp"
                alt="Town Coffee Jaipur gourmet espresso bar counter and menu board"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-6">
            <p className="type-micro mb-3 text-[#251A14]/65">02 · Coffee Culture</p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
              Dialed In{" "}
              <span className="type-section-italic font-normal">Behind the Bar.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#251A14]/85 md:text-lg">
              Every outlet centres on our gourmet espresso bar—from calibrated espresso
              shots and glossy steamed milk to slow-steeped cold brews, phin-dripped
              Vietnamese iced coffees, and manual brews crafted cup by cup.
            </p>
            <div className="mt-7">
              <BrandButton href="/menu?division=Beverages" variant="dark">
                Explore Beverage Menu
              </BrandButton>
            </div>
          </div>
        </section>

        {/* Chapter 3: The All-Day Kitchen */}
        <section className="mt-24 grid grid-cols-1 items-center gap-10 border-t border-[#251A14]/20 pt-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="type-micro mb-3 text-[#251A14]/65">03 · Food Experience</p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
              Stay for{" "}
              <span className="type-section-italic font-normal">the Table.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#251A14]/85 md:text-lg">
              Great coffee deserves unhurried company from the kitchen. Morning plates,
              flaky croissants, hearty sandwiches and burgers, sharing pizzas, pasta bowls,
              and baked Biscoff cheesecakes carry tables seamlessly from breakfast to
              late evening.
            </p>
            <div className="mt-7">
              <BrandButton href="/menu?division=Food" variant="outline-dark">
                Explore Food Menu
              </BrandButton>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#251A14]/20">
              <Image
                src="/images/lifestyle/still-cafe-table.webp"
                alt="Sunlit café table with butter croissant, avocado toast, and warm latte"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Chapter 4: Jaipur Neighbourhood Community */}
        <section className="mt-24 rounded-[6px] bg-[#251A14] p-8 text-[#F5EBDD] md:p-14">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="type-micro mb-3 text-[#F5EBDD]/70">04 · The Jaipur Community</p>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
                Four Neighbourhoods.{" "}
                <span className="type-section-italic font-normal">One Table.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F5EBDD]/85 md:text-lg">
                Across Malviya Nagar, Bais Godam / C-Scheme, Vaishali Nagar, and Khatipura
                Road, Town Coffee brings Jaipur creatives, students, remote workers, and
                old friends together daily.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BrandButton href="/locations" variant="light">
                  Find Your Nearest Outlet
                </BrandButton>
                <BrandButton href={SITE_CONFIG.instagramUrl} external variant="outline-light">
                  Follow on Instagram
                </BrandButton>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-[#F5EBDD]/20">
                <Image
                  src="/images/outlets/town-interior-06.webp"
                  alt="Warm sunset daylight across Town Coffee Jaipur wooden dining tables"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Transparent Editorial Notice for Client CMS Expansion */}
        <p className="mt-10 font-mono text-xs uppercase tracking-wider text-[#251A14]/65">
          Note for brand review: Client-approved founder names, founding timeline, and
          roastery details can be added directly via Sanity CMS `siteSettings`.
        </p>
      </div>
    </article>
  );
}
