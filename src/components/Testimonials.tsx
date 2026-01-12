"use client";

import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Finally, an AI tool that doesn't sound like AI. My replies get real engagement now.",
      name: "Sarah K.",
      role: "Startup Founder",
      rating: 5,
    },
    {
      quote: "Saves me 2+ hours daily. The context awareness is incredible — game changer.",
      name: "Mike R.",
      role: "Content Creator",
      rating: 5,
    },
    {
      quote: "My Twitter followers grew 3x in 2 months using this consistently. Highly recommend.",
      name: "Alex P.",
      role: "SaaS Marketer",
      rating: 5,
    },
  ];

  return (
    <section className="section-padding section-gray">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
            Loved by creators & founders
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed">
            See what our users are saying about Comment Assistant.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-zinc-200">
              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-zinc-700 text-lg leading-relaxed mb-8">
                &quot;{t.quote}&quot;
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600" />
                <div>
                  <p className="font-bold text-zinc-900">{t.name}</p>
                  <p className="text-sm text-zinc-500 mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
