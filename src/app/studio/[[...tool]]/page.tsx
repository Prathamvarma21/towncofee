"use client";

import dynamic from "next/dynamic";
import { isSanityConfigured } from "@/lib/sanity";

const SanityStudioClient = dynamic(
  async () => {
    const [{ NextStudio }, configMod] = await Promise.all([
      import("next-sanity/studio"),
      import("../../../../sanity.config"),
    ]);
    return function LoadedStudio() {
      return <NextStudio config={configMod.default} />;
    };
  },
  {
    ssr: false,
    loading: () => (
      <div className="min-h-screen bg-[#F5EBDD] px-5 pt-32 text-[#251A14] md:px-10">
        <p className="font-mono text-xs uppercase tracking-wider">Loading Sanity Studio...</p>
      </div>
    ),
  }
);

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <section className="min-h-screen bg-[#F5EBDD] px-5 pt-32 pb-24 text-[#251A14] md:px-10">
        <div className="mx-auto max-w-2xl rounded-[6px] border border-[#251A14] p-8">
          <p className="type-micro mb-2 text-[#251A14]/70">Sanity Studio Setup</p>
          <h1 className="font-display text-3xl font-bold uppercase">
            Configure Sanity Project ID
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#251A14]/85">
            All Sanity document schemas (menu categories, menu items, outlets, reviews, and
            brand settings) are ready in <code>sanity/schemaTypes/</code>. Add{" "}
            <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> to <code>.env.local</code> or Vercel
            Environment Variables to launch the embedded Sanity Studio at{" "}
            <code>/studio</code>.
          </p>
        </div>
      </section>
    );
  }

  return <SanityStudioClient />;
}
