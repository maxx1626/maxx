"use client";

import React from "react";
import { ACHIEVEMENTS_DATA } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { GlassCard } from "./ui/GlassCard";
import { Badge } from "./ui/Badge";
import { 
  GraduationCap, 
  Code, 
  Trophy, 
  Compass, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  Terminal 
} from "lucide-react";

export const Achievements: React.FC = () => {
  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    GraduationCap,
    Code,
    Trophy,
    Compass,
  };

  return (
    <section id="achievements" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Milestones & Activities"
          badgeVariant="purple"
          title="Currently Building My"
          titleGradient="Foundation"
          subtitle="Honest milestones from academic coursework, algorithmic problem-solving practice, and university tech communities."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;

            return (
              <GlassCard
                key={item.title}
                interactive
                glow={idx % 2 === 0 ? "cyan" : "purple"}
                className="p-6 flex flex-col justify-between h-full hover:border-white/25"
              >
                <div>
                  {/* Icon & Category Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 flex items-center justify-center text-cyan-300 shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="indigo">{item.category}</Badge>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Activity Level:</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {item.status}
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Foundation Philosophy Callout */}
        <div className="mt-12 max-w-3xl mx-auto p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl text-center space-y-2">
          <p className="text-xs sm:text-sm text-slate-300">
            <strong className="text-white">Engineering Commitment:</strong> As a 1st-year AI & ML student, my focus is dedicated to mastering foundational mathematics, data structures, and fundamental algorithms through consistent daily coding.
          </p>
        </div>
      </div>
    </section>
  );
};
