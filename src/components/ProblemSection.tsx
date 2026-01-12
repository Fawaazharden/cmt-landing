"use client";

import { Clock, Repeat, Brain, Zap } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    { icon: Repeat, title: "Generic Replies", desc: "AI tools produce robotic, templated responses that get ignored" },
    { icon: Clock, title: "Time Consuming", desc: "Writing quality replies manually takes hours every single day" },
    { icon: Brain, title: "Writer's Block", desc: "Staring at blank boxes while engagement opportunities slip away" },
    { icon: Zap, title: "Burnout", desc: "Maintaining high-quality engagement daily is utterly exhausting" },
  ];

  return (
    <section className="section-padding section-gray">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
            The Problem
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
            Engagement shouldn&apos;t be this hard
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Building a Twitter presence requires consistent, quality engagement. But current solutions fall short.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {problems.map((item, i) => (
            <div 
              key={i} 
              className="bg-white rounded-2xl p-7 lg:p-8 border border-zinc-200 hover:border-zinc-300 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-zinc-100 flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-zinc-600" />
              </div>
              <h3 className="font-bold text-zinc-900 text-lg mb-3">{item.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
