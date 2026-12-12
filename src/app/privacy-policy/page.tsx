import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Town Coffee Gourmet Espresso Bar, Jaipur.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="min-h-screen bg-[#F5EBDD] pt-28 pb-24 text-[#251A14] md:pt-36">
      <div className="mx-auto max-w-[920px] px-5 md:px-10">
        <p className="type-micro mb-3 text-[#251A14]/70">Legal Notice · Town Coffee Jaipur</p>
        <h1 className="type-section">
          PRIVACY{" "}
          <span className="type-section-italic font-normal">Policy.</span>
        </h1>

        <div className="mt-10 flex flex-col gap-6 border-t border-[#251A14]/20 pt-8 text-base leading-relaxed text-[#251A14]/85">
          <p>
            Town Coffee (Gourmet Espresso Bar, Jaipur) respects your privacy and handles
            contact enquiries submitted through this website strictly for responding to
            customer questions, feedback, event bookings, and partnership requests.
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-[#251A14]">
            1. Information We Collect
          </h2>
          <p>
            When you submit our Contact Us form, we collect your name, email address, phone
            number, preferred Town Coffee outlet, enquiry category, and message content.
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-[#251A14]">
            2. Analytics &amp; External Platforms
          </h2>
          <p>
            When configured with Google Analytics 4, aggregated non-identifying page and
            interaction telemetry helps improve navigation and menu clarity. External food
            ordering links direct you to third-party platforms (Swiggy and Zomato), which
            operate under their respective privacy policies.
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-[#251A14]">
            3. Contact &amp; Updates
          </h2>
          <p>
            To request updates or deletion of any enquiry sent via this website, please reach
            us through our Contact page or call +91 91459 52212.
          </p>
        </div>
      </div>
    </article>
  );
}
