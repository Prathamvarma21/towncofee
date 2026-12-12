import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Town Coffee Jaipur website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <article className="min-h-screen bg-[#F5EBDD] pt-28 pb-24 text-[#251A14] md:pt-36">
      <div className="mx-auto max-w-[920px] px-5 md:px-10">
        <p className="type-micro mb-3 text-[#251A14]/70">Legal Notice · Town Coffee Jaipur</p>
        <h1 className="type-section">
          TERMS &amp;{" "}
          <span className="type-section-italic font-normal">Conditions.</span>
        </h1>

        <div className="mt-10 flex flex-col gap-6 border-t border-[#251A14]/20 pt-8 text-base leading-relaxed text-[#251A14]/85">
          <p>
            By browsing this website for Town Coffee (Gourmet Espresso Bar, Jaipur), you agree
            to these terms of use.
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-[#251A14]">
            1. Menu Availability &amp; Pricing
          </h2>
          <p>
            Menu items, seasonal beverages, dietary availability, and INR prices displayed on
            this site are subject to change across outlets, seasonal stock, and applicable
            taxes. Online delivery orders are fulfilled via external partner platforms and
            governed by their checkout terms.
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-[#251A14]">
            2. Brand Assets &amp; Intellectual Property
          </h2>
          <p>
            The Town Coffee Gourmet Espresso Bar logo, custom editorial illustrations,
            photographs, and website copy remain the property of Town Coffee Jaipur and may
            not be reproduced for commercial purposes without written consent.
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-[#251A14]">
            3. Outlet Operating Hours
          </h2>
          <p>
            Listed hours are provided for convenience and may vary on public holidays or
            special events. Please contact your preferred outlet directly to confirm seating
            or group reservations.
          </p>
        </div>
      </div>
    </article>
  );
}
