"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-zinc-900">
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to grow your Twitter presence?
          </h2>
          <p className="text-xl text-zinc-400 mb-10 max-w-xl mx-auto leading-relaxed">
            Join thousands of creators using Comment Assistant to build authentic connections on Twitter.
          </p>
          <Link
            href="https://nodott.com/signup"
            className="inline-flex items-center gap-3 bg-emerald-500 text-white font-semibold text-lg px-10 py-5 rounded-xl hover:bg-emerald-600 transition-colors"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-zinc-500 mt-8">
            No credit card required • Free forever
          </p>
        </div>
      </div>
    </section>
  );
}
