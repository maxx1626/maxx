"use client";

import React from "react";
import { CURRENTLY_EXPLORING } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";
import { Badge } from "./ui/Badge";
import { 
  BrainCircuit, 
  Network, 
  Sparkles, 
  Layers, 
  BarChart3, 
  GitPullRequest,
  CheckCircle2
} from "lucide-react";

export const Exploring: React.FC = () => {
  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    BrainCircuit,
    Network,
    Sparkles,
    Layers,
    BarChart3,
    GitPullRequest,
  };

  return (
    <section id="exploring" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Frontier Interests"
          badgeVariant="cyan"
          title="Currently"
          titleGradient="Exploring"
          subtitle="Areas of artificial intelligence, machine learning, and software engineering I am actively studying and experimenting with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CURRENTLY_EXPLORING.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;

            return (
              <TiltCard
                key={item.title}
                maxAngle={8}
                glowColor={idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "purple" : "indigo"}
                className="p-6 sm:p-7 flex flex-col justify-between h-full hover:border-white/25"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.03] border border-white/15 flex items-center justify-center text-cyan-300 shadow-inner group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="cyan" dot>Active Study</Badge>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 block mb-1">
                    {item.subtitle}
                  </span>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Topics Tag List */}
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Core Study Topics:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.08]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
