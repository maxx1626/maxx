"use client";

import React from "react";
import { VISION_PILLARS } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { GlassCard } from "./ui/GlassCard";
import { Badge } from "./ui/Badge";
import { 
  Cpu, 
  Activity, 
  Bot, 
  Terminal, 
  Workflow, 
  Sparkles,
  ArrowRight,
  Lightbulb
} from "lucide-react";

export const Vision: React.FC = () => {
  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    Cpu,
    Activity,
    Bot,
    Terminal,
    Workflow,
    Sparkles,
  };

  return (
    <section id="vision" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Aspirations & Future Roadmap"
          badgeVariant="indigo"
          title="What I Want"
          titleGradient="To Build"
          subtitle="My long-term architectural ambitions, product ideas, and technological areas I aspire to engineer as an AI student."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {VISION_PILLARS.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon] || Lightbulb;

            return (
              <GlassCard
                key={pillar.title}
                interactive
                glow={idx % 2 === 0 ? "indigo" : "cyan"}
                className="p-6 sm:p-7 flex flex-col justify-between h-full hover:border-white/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-cyan-300 shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="indigo">Future Vision</Badge>
                  </div>

                  <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                    {pillar.subtitle}
                  </span>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Target Innovations:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.08]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Future Vision Disclaimer Banner */}
        <div className="mt-12 max-w-2xl mx-auto p-4 rounded-xl bg-navy-950/70 border border-white/10 text-center text-xs font-mono text-slate-400">
          <span>* This section highlights future engineering directions and conceptual ambitions being researched during my undergraduate program.</span>
        </div>
      </div>
    </section>
  );
};
