"use client";

import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FreeValueSection() {
  const features = [
    "Unlimited AI-generated replies",
    "Context-aware suggestions",
    "Multiple tone options",
    "Chrome extension included",
    "No credit card required",
    "Forever free — no catch",
  ];

  return (
    <section id="pricing" className="section-padding section-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
            Pricing
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
            Completely free. No catch.
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed">
            Comment Assistant is our gift to the Twitter community. Use it forever, at no cost.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl p-10 lg:p-12 border-2 border-emerald-200 shadow-xl relative">
            {/* Badge */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white font-bold px-8 py-2.5 rounded-full uppercase tracking-wide">
              Free Forever
            </div>

            {/* Price */}
            <div className="text-center mb-10 pt-4">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-6xl lg:text-7xl font-bold text-zinc-900">$0</span>
                <span className="text-xl text-zinc-500">/month</span>
              </div>
              <p className="text-zinc-500 mt-3">No hidden fees, ever</p>
            </div>

            {/* Divider */}
            <div className="border-t border-zinc-200 mb-10" />

            {/* Features */}
            <div className="space-y-5 mb-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-zinc-700 text-lg">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="https://nodott.com/signup"
              className="w-full flex items-center justify-center gap-3 bg-emerald-600 text-white font-semibold text-lg py-5 rounded-xl hover:bg-emerald-700 transition-colors"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Upsell */}
          <p className="text-center text-zinc-500 mt-10">
            Need more power?{" "}
            <Link href="https://nodott.com" className="text-emerald-600 font-semibold hover:underline">
              Check out Nodott Pro →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
