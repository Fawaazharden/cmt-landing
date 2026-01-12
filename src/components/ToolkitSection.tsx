"use client";

import { Sparkles, MessageSquare, Shield, Zap, User } from "lucide-react";

export default function ToolkitSection() {
  const features = [
    { 
      icon: Sparkles, 
      title: "Context-Aware AI", 
      desc: "Understands the full conversation and generates relevant, on-point replies" 
    },
    { 
      icon: MessageSquare, 
      title: "Tone Matching", 
      desc: "Adapts to be professional, casual, or playful based on the context" 
    },
    { 
      icon: Shield, 
      title: "Quality Filter", 
      desc: "No generic spam — only authentic, meaningful responses that add value" 
    },
    { 
      icon: Zap, 
      title: "Instant Generation", 
      desc: "Get multiple reply options in under a second, ready to customize" 
    },
    { 
      icon: User, 
      title: "You're in Control", 
      desc: "Review, edit, and approve every reply before posting — always" 
    },
  ];

  return (
    <section id="features" className="section-padding section-white">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left - Content */}
          <div>
            <p className="text-emerald-600 font-semibold text-sm tracking-wide uppercase mb-4">
              Features
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 mb-6">
              Everything you need to scale engagement
            </h2>
            <p className="text-zinc-500 text-lg mb-12 leading-relaxed">
              Comment Assistant combines powerful AI with intuitive controls to help you engage authentically at scale.
            </p>

            <div className="space-y-2">
              {features.map((feature, i) => (
                <div 
                  key={i} 
                  className="flex gap-5 p-5 rounded-xl hover:bg-zinc-50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-2">{feature.title}</h3>
                    <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="lg:sticky lg:top-32">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-3xl p-8 lg:p-10">
              <div className="bg-white rounded-2xl shadow-xl p-7 lg:p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">AI Reply Generated</p>
                    <p className="text-sm text-zinc-500 mt-0.5">3 tone options available</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { tone: "Professional & Insightful", active: true },
                    { tone: "Casual & Friendly", active: false },
                    { tone: "Short & Punchy", active: false },
                  ].map((item, i) => (
                    <div 
                      key={i} 
                      className={`p-5 rounded-xl border-2 transition-colors cursor-pointer ${
                        item.active 
                          ? 'border-emerald-500 bg-emerald-50' 
                          : 'border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      <p className={`font-semibold ${item.active ? 'text-emerald-700' : 'text-zinc-700'}`}>
                        {item.tone}
                      </p>
                      <p className="text-sm text-zinc-500 mt-1">Click to use this style</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
