import { useState } from "react";

const faqs = [
  { q: "How does the solar fan hat work?", a: "The hat has a built-in solar panel on top that absorbs sunlight and powers a small fan. The fan pulls in air and directs it downward across your face and neck, providing continuous cooling as long as the sun is shining." },
  { q: "Does it work on cloudy days?", a: "Yes! The hat also has a rechargeable battery that stores solar energy. On cloudy days or after sunset, the battery powers the fan for 4-8 hours depending on the speed setting." },
  { q: "Is it waterproof?", a: "The hat is water-resistant and can handle light rain or splashes. However, it is not fully submersible, so avoid submerging the solar panel and fan unit in water." },
  { q: "How do I clean it?", a: "The fabric hat can be hand-washed with mild soap and water. Remove the fan and solar panel unit before washing, and let the hat air dry completely before reattaching." },
  { q: "What sizes are available?", a: "The hat features an adjustable strap or drawstring for a custom fit. It is designed as a one-size-fits-most design suitable for both men and women." },
  { q: "How long does the battery last?", a: "On a full charge, the battery provides 4-8 hours of continuous fan use depending on the speed setting. The solar panel continuously charges the battery while in sunlight." },
  { q: "Can I wear it for fishing?", a: "Absolutely! It is especially popular among fishermen because the wide brim provides sun protection while the solar fan keeps you cool during long days on the water." },
  { q: "Is it a good gift?", a: "Yes! It makes an excellent gift for outdoor enthusiasts, gardeners, construction workers, hikers, and anyone who spends time in hot weather." },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-3xl">
      {faqs.map((faq, i) => (
        <div key={i} className="border-b border-surface-elevated">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between px-4 py-5 text-left text-base font-semibold transition-colors hover:bg-surface-elevated/50"
            aria-expanded={openIndex === i}
          >
            <span>{faq.q}</span>
            <span className={`ml-4 text-lg transition-transform ${openIndex === i ? "rotate-180" : ""}`}>{openIndex === i ? "\u2212" : "+"}</span>
          </button>
          {openIndex === i && (
            <div className="px-4 pb-5 text-text-muted">{faq.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
