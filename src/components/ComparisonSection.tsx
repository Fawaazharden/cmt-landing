"use client";

import { X, Check } from "lucide-react";

export default function ComparisonSection() {
  const genericItems = [
    "Templated, robotic responses",
    "No context awareness",
    "One-size-fits-all tone",
    "Obvious AI patterns",
  ];

  const ourItems = [
    "Human-like, contextual replies",
    "Understands full conversation",
    "Adapts tone automatically",
    "Undetectable, authentic output",
  ];

  return (
    <section className="section-padding section-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
            Comparison
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
            Why Comment Assistant?
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed">
            See the difference quality AI makes for your engagement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Generic AI */}
          <div className="bg-zinc-50 rounded-2xl p-8 lg:p-10 border border-zinc-200">
            <h3 className="text-xl font-bold text-zinc-400 mb-8">Generic AI Tools</h3>
            <div className="space-y-5">
              {genericItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <span className="text-zinc-500 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Comment Assistant */}
          <div className="bg-emerald-50 rounded-2xl p-8 lg:p-10 border-2 border-emerald-200 relative">
            <div className="absolute -top-4 left-8 bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
              Recommended
            </div>
            <h3 className="text-xl font-bold text-emerald-700 mb-8">Comment Assistant</h3>
            <div className="space-y-5">
              {ourItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-zinc-700 font-medium leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
