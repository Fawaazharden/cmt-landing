"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Does Comment Assistant auto-post replies?",
      a: "No. You always review and approve every reply before posting. We suggest, you decide. This keeps your account safe and ensures authenticity.",
    },
    {
      q: "Will my replies sound like AI?",
      a: "No. Our AI is specifically trained to generate human-like responses that match your tone and the conversation context. People won't be able to tell the difference.",
    },
    {
      q: "Is it really free?",
      a: "Yes, 100% free forever. Comment Assistant is a lead magnet for Nodott, our full Twitter outreach platform. There are no hidden fees or trials.",
    },
    {
      q: "What is Nodott?",
      a: "Nodott is our comprehensive Twitter outreach tool with advanced analytics, scheduling, automation features, and more. It's the premium upgrade for power users.",
    },
    {
      q: "How do I get started?",
      a: "Simply sign up and install our Chrome extension. You'll be generating high-quality replies in under 2 minutes. No technical knowledge required.",
    },
  ];

  return (
    <section id="faq" className="section-padding section-gray">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
            FAQ
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
            Frequently asked questions
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed">
            Got questions? We&apos;ve got answers.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="bg-white rounded-2xl border border-zinc-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 lg:p-7 text-left hover:bg-zinc-50 transition-colors"
              >
                <span className="font-semibold text-zinc-900 pr-6 text-lg">{faq.q}</span>
                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0">
                  {openIndex === i ? (
                    <Minus className="w-5 h-5 text-zinc-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-zinc-600" />
                  )}
                </div>
              </button>
              {openIndex === i && (
                <div className="px-6 lg:px-7 pb-6 lg:pb-7">
                  <p className="text-zinc-600 text-lg leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
