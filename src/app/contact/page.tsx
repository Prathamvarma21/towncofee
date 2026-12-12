import type { Metadata } from "next";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { getOutlets } from "@/lib/sanity";
import { SITE_CONFIG } from "@/data/townData";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Town Coffee Jaipur for general enquiries, feedback, collaborations, or café events across Malviya Nagar, Bais Godam, Vaishali Nagar, and Khatipura Road.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const outlets = await getOutlets();

  return (
    <section className="min-h-screen bg-[#F5EBDD] pt-28 pb-24 text-[#251A14] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="border-b border-[#251A14]/20 pb-10">
          <p className="type-micro mb-3 text-[#251A14]/70">Town Coffee · Jaipur</p>
          <h1 className="type-hero">
            LET&apos;S TALK
            <br />
            <span className="type-hero-italic font-normal">Over Coffee.</span>
          </h1>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>

          <aside className="flex flex-col justify-between gap-8 border-t border-[#251A14]/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <p className="type-micro mb-4 text-[#251A14]/65">Jaipur Neighbourhoods</p>
              <ul className="flex flex-col gap-6">
                {outlets.map((outlet) => (
                  <li key={outlet.id} className="border-b border-[#251A14]/15 pb-4">
                    <h2 className="font-display text-xl font-bold uppercase">
                      {outlet.shortName}
                    </h2>
                    <p className="mt-1 text-sm text-[#251A14]/80">{outlet.address}</p>
                    <div className="mt-2 flex flex-wrap gap-4 font-mono text-xs">
                      <a
                        href={outlet.phoneHref}
                        className="underline underline-offset-4 hover:opacity-70"
                      >
                        {outlet.phoneDisplay}
                      </a>
                      <span>{outlet.hours}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[4px] border border-[#251A14]/25 p-5">
              <p className="type-micro mb-2 text-[#251A14]/65">Community</p>
              <p className="text-sm text-[#251A14]/85">
                Follow daily pours, seasonal pours, and Jaipur café updates at{" "}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-4"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
