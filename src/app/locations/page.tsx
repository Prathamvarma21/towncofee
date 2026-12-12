import type { Metadata } from "next";
import { getOutlets } from "@/lib/sanity";
import { LocationsSection } from "@/components/home/LocationsSection";

export const metadata: Metadata = {
  title: "Our Locations in Jaipur",
  description:
    "Visit Town Coffee across Malviya Nagar (JLN Marg), Bais Godam / C-Scheme (Bhawani Singh Road), Vaishali Nagar (Sarthi Marg), and Khatipura Road (Sirsi Road) in Jaipur.",
  alternates: { canonical: "/locations" },
};

export default async function LocationsIndexPage() {
  const outlets = await getOutlets();

  return (
    <div className="bg-[#251A14] pt-20 text-[#F5EBDD] md:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 pt-10 md:px-10">
        <p className="type-micro mb-3 text-[#F5EBDD]/70">Town Coffee · Jaipur, Rajasthan</p>
        <h1 className="type-hero text-[#F5EBDD]">
          OUR
          <br />
          <span className="type-hero-italic font-normal">Locations.</span>
        </h1>
      </div>

      <LocationsSection outlets={outlets} />
    </div>
  );
}
