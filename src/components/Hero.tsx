"use client";

import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 section-white">
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-emerald-50 text-emerald-700 text-sm font-medium px-5 py-2.5 rounded-full mb-10">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            100% Free Forever
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold text-zinc-900 leading-[1.15] mb-8">
            Write better Twitter replies
            <br />
            <span className="text-emerald-600">in seconds</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            Comment Assistant uses AI to help you craft authentic, context-aware replies on X/Twitter. Grow your presence without the burnout.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14">
            <Link
              href="https://nodott.com/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:bg-emerald-700 transition-colors"
            >
              Start Free Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center text-zinc-600 font-medium text-lg px-8 py-4 rounded-xl border-2 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 transition-colors"
            >
              See How It Works
            </Link>
          </div>

          {/* Trust Points */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-[15px] text-zinc-500">
            {["No credit card", "Unlimited replies", "Works instantly"].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <Check className="w-5 h-5 text-emerald-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Demo Preview */}
        <div className="mt-20 lg:mt-28 max-w-4xl mx-auto">
          <div className="bg-zinc-900 rounded-2xl p-5 sm:p-8 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm text-zinc-500 ml-3">Comment Assistant</span>
            </div>
            <div className="bg-zinc-800 rounded-xl p-5 sm:p-8">
              <div className="flex gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-semibold text-white">Alex Hormozi</span>
                    <span className="text-zinc-500 text-sm">@AlexHormozi</span>
                  </div>
                  <p className="text-zinc-300 text-[15px] sm:text-base leading-relaxed mb-6">
                    Volume negates luck. If you do enough work, you will eventually find what works.
                  </p>
                  <div className="bg-zinc-700/50 rounded-xl p-5 border border-zinc-600">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">AI</span>
                      </div>
                      <span className="text-emerald-400 text-sm font-medium">Suggested Reply</span>
                    </div>
                    <p className="text-white leading-relaxed">
                      This mindset is what separates builders from dreamers. Consistency compounds! 🔥
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
