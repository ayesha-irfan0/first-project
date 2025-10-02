"use client";
import { useState } from "react";

const faqs = [
  {
    question: "If skincare is about ‘care’, why do some products cause breakouts?",
    answer:
      "Great question! Some products contain active ingredients that may not suit every skin type. Patch testing and understanding your skin needs is the key. What works for one person may not always work for another.",
  },
  {
    question: "Is expensive skincare always better than affordable options?",
    answer:
      "Not at all! Expensive doesn’t always mean effective. Many drugstore products have the same active ingredients as luxury brands. It’s all about formulation and consistency, not just the price tag.",
  },
  {
    question: "If I drink enough water, do I still need moisturizer?",
    answer:
      "Hydration from inside is great, but moisturizer locks in that hydration on your skin’s surface. Without it, your skin can still become dry and dull.",
  },
  {
    question: "Why do some people never use skincare but still have perfect skin?",
    answer:
      "Genetics play a big role! Some people are naturally blessed with good skin, but aging, sun exposure, and lifestyle eventually catch up. Consistent care always helps in the long run.",
  },
  {
    question: "Is natural always safer than chemical skincare?",
    answer:
      "Not necessarily. Natural ingredients can also cause irritation or allergies (like lemon juice or essential oils). ‘Chemical’ doesn’t mean harmful — even water is a chemical!",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="max-w-4xl mx-auto py-16 px-6">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-10">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg shadow-sm"
          >
            <button
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
              className="w-full text-left px-6 py-4 font-semibold text-gray-800 flex justify-between items-center"
            >
              {faq.question}
              <span>{openIndex === index ? "−" : "+"}</span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
