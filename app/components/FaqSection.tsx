"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, Phone } from "lucide-react";

const faqs = [
  {
    question: "What is included in the Regular Umrah Package?",
    answer:
      "Our 10-day Regular Umrah Package includes complete visa processing, return air tickets, accommodation near Haram Shariff in Makkah with 3-time daily meals, Ziyarat tours to historical and religious sites, qualified religious guidance (Sheikh/Guide), and 24/7 group assistance.",
  },
  {
    question: "What is included in the Regular Hajj Package?",
    answer:
      "Our 25-day Regular Hajj Package includes visa processing, return air tickets, accommodation near Haram Shariff with 3-time daily meals, Premium (B) category tents in Mina & Arafa, Ziyarat tours, religious guidance during the trip, and 24/7 group assistance. Departures are scheduled for June.",
  },
  {
    question:
      "How close are the hotels to the Haram in Makkah and Masjid an-Nabawi in Madinah?",
    answer:
      "We carefully select comfortable hotels within close proximity to Haram Shariff (Masjid al-Haram) in Makkah and within walking distance of Masjid an-Nabawi in Madinah. This ensures easy access for prayers and rituals, with group transport also provided where needed.",
  },
  {
    question: "When are the upcoming departure dates?",
    answer:
      "Our Regular Umrah package typically departs in the 1st week of September (and special groups such as January 4th, 2027 are announced via our homepage banner). Our Regular Hajj package departs in June. Contact our team or subscribe to our updates for exact confirmed dates and seat availability.",
  },
  {
    question: "Do you provide religious guidance during the rituals?",
    answer:
      "Yes. Our team includes qualified scholars and mentors who guide you step-by-step through all Hajj and Umrah rituals, alongside our on-ground staff in Makkah and Madinah who assist directly with accommodation, transport, and Ziyarat tours.",
  },
  {
    question: "What documents are needed for visa processing?",
    answer:
      "We handle the full visa processing for you. Typically, you will need a valid passport (with sufficient validity), passport-sized photographs, and vaccination/medical records as required by Saudi authorities. Once you book, our team gives you an exact checklist.",
  },
  {
    question: "Are meals and local transportation included?",
    answer:
      "Yes. Both packages include 3-time daily meals at your accommodation. Local transportation in Makkah and Madinah for rituals, Ziyarat tours, and transfers between the holy sites (including Mina & Arafa during Hajj) is organized by our ground team.",
  },
  {
    question: "Can I customize a package or travel with family?",
    answer:
      "Absolutely. Our advisors work closely with you to customize your journey—whether you want a private family room, a tailored itinerary, or a balance between budget and premium comfort. Reach out via WhatsApp or our contact page to discuss your needs.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything You Need to Know Before You Travel
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Answers to common questions about our Hajj and Umrah packages,
            hotels, visas, and guidance.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? "border-emerald-600 bg-white shadow-md"
                    : "border-gray-200 bg-white hover:border-emerald-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-bold text-gray-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-700 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 rounded-2xl bg-emerald-900 p-8 text-center text-white shadow-lg">
          <h3 className="text-xl font-bold sm:text-2xl">
            Still have questions about your journey?
          </h3>
          <p className="mt-2 text-sm text-emerald-100">
            Our travel advisors are happy to guide you and help choose the right
            package.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 transition hover:bg-amber-300"
            >
              <Phone className="h-4 w-4" />
              Contact Our Team
            </Link>
            <Link
              href="/packages"
              className="inline-block rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View All Packages
            </Link>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
