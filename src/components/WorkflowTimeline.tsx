"use client";

import { MousePointer, Search, Sparkles, Edit, Send } from "lucide-react";

export default function WorkflowTimeline() {
  const steps = [
    { icon: MousePointer, num: "1", title: "Install", desc: "Add our Chrome extension in one click" },
    { icon: Search, num: "2", title: "Browse", desc: "Find posts to engage with on X/Twitter" },
    { icon: Sparkles, num: "3", title: "Generate", desc: "Click to get AI-powered reply suggestions" },
    { icon: Edit, num: "4", title: "Customize", desc: "Edit and personalize to match your voice" },
    { icon: Send, num: "5", title: "Post", desc: "Share your reply and grow your presence" },
  ];

  return (
    <section id="how-it-works" className="section-padding section-gray">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
            Get started in 5 simple steps
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed">
            From installation to your first reply in under 2 minutes.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="relative inline-flex mb-6">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-white border-2 border-zinc-200 flex items-center justify-center shadow-sm">
                    <step.icon className="w-8 h-8 lg:w-10 lg:h-10 text-emerald-600" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-md">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-bold text-zinc-900 text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
