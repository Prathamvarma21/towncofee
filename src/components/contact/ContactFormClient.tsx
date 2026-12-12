"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandButton } from "@/components/ui/BrandButton";
import { trackEvent } from "@/lib/analytics";

type FieldErrors = Partial<
  Record<
    "name" | "email" | "phone" | "preferredOutlet" | "enquiryType" | "message",
    string[]
  >
>;

export function ContactFormClient() {
  const formLoadedAtRef = useRef<number>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredOutlet, setPreferredOutlet] = useState("Malviya Nagar");
  const [enquiryType, setEnquiryType] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          preferredOutlet,
          enquiryType,
          message,
          website,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setFieldErrors(payload.fieldErrors || {});
        setStatusMessage({
          type: "error",
          text:
            payload.error ||
            "Could not send your message. Please verify your entries and try again.",
        });
        return;
      }

      trackEvent("contact_submit", {
        outlet: preferredOutlet,
        enquiry_type: enquiryType,
      });

      setStatusMessage({
        type: "success",
        text: payload.message,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. Please check your connection.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Honest Submission Status Banner */}
      {statusMessage && (
        <div
          role="alert"
          className={`rounded-[4px] border p-4 text-sm font-medium ${
            statusMessage.type === "success"
              ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
              : "border-[#251A14] bg-[#F5EBDD] text-[#251A14]"
          }`}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-wider mb-1">
            {statusMessage.type === "success" ? "Message Delivered" : "Delivery Notice"}
          </p>
          <p>{statusMessage.text}</p>
        </div>
      )}

      {/* Hidden Honeypot Spam Trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-field">Leave blank</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="type-micro mb-2 block">
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-[52px] w-full rounded-[3px] border border-[#251A14]/40 bg-transparent px-4 text-base text-[#251A14] placeholder:text-[#251A14]/45 focus:border-[#251A14] focus:outline-none"
          />
          {fieldErrors.name?.[0] && (
            <p className="mt-1.5 font-mono text-xs text-[#251A14]">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="type-micro mb-2 block">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-[52px] w-full rounded-[3px] border border-[#251A14]/40 bg-transparent px-4 text-base text-[#251A14] placeholder:text-[#251A14]/45 focus:border-[#251A14] focus:outline-none"
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1.5 font-mono text-xs text-[#251A14]">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="type-micro mb-2 block">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="h-[52px] w-full rounded-[3px] border border-[#251A14]/40 bg-transparent px-4 text-base text-[#251A14] placeholder:text-[#251A14]/45 focus:border-[#251A14] focus:outline-none"
          />
          {fieldErrors.phone?.[0] && (
            <p className="mt-1.5 font-mono text-xs text-[#251A14]">{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-outlet" className="type-micro mb-2 block">
            Preferred Outlet *
          </label>
          <select
            id="contact-outlet"
            name="preferredOutlet"
            value={preferredOutlet}
            onChange={(e) => setPreferredOutlet(e.target.value)}
            className="h-[52px] w-full rounded-[3px] border border-[#251A14]/40 bg-[#F5EBDD] px-4 text-base text-[#251A14] focus:border-[#251A14] focus:outline-none"
          >
            <option value="Malviya Nagar">Malviya Nagar (JLN Marg)</option>
            <option value="Bais Godam / C-Scheme">Bais Godam / C-Scheme</option>
            <option value="Vaishali Nagar">Vaishali Nagar (Sarthi Marg)</option>
            <option value="Khatipura Road">Khatipura Road (Sirsi Road)</option>
            <option value="General / All Outlets">General / All Outlets</option>
          </select>
        </div>
      </div>

      <div>
        <span className="type-micro mb-2 block">Enquiry Type *</span>
        <div className="flex flex-wrap gap-2">
          {(
            [
              "General Enquiry",
              "Feedback",
              "Collaboration",
              "Events",
              "Other",
            ] as const
          ).map((typeOption) => {
            const active = enquiryType === typeOption;
            return (
              <button
                key={typeOption}
                type="button"
                onClick={() => setEnquiryType(typeOption)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-[3px] border px-4 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[#251A14] bg-[#251A14] text-[#F5EBDD]"
                    : "border-[#251A14]/35 bg-transparent text-[#251A14] hover:border-[#251A14]"
                }`}
              >
                {typeOption}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="type-micro mb-2 block">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your event, feedback, or coffee question..."
          className="w-full rounded-[3px] border border-[#251A14]/40 bg-transparent p-4 text-base text-[#251A14] placeholder:text-[#251A14]/45 focus:border-[#251A14] focus:outline-none"
        />
        {fieldErrors.message?.[0] && (
          <p className="mt-1.5 font-mono text-xs text-[#251A14]">{fieldErrors.message[0]}</p>
        )}
      </div>

      <div className="pt-2">
        <BrandButton type="submit" disabled={submitting} variant="dark">
          {submitting ? "Sending..." : "Send Message"}
        </BrandButton>
      </div>
    </form>
  );
}
