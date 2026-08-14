"use client";

import React from "react";
import { LEARNING_JOURNEY } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { GlassCard } from "./ui/GlassCard";
import { Badge } from "./ui/Badge";
import { 
  Sparkles, 
  Compass, 
  BookOpen, 
  Hammer, 
  Search, 
  TrendingUp, 
  Check 
} from "lucide-react";

export const LearningJourney: React.FC = () => {
  const stepIcons = [Compass, BookOpen, Hammer, Search, TrendingUp];

  return (
    <section id="journey" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Evolution Roadmap"
          badgeVariant="cyan"
          title="My Learning"
          titleGradient="Journey"
          subtitle="A structured 5-stage evolutionary path from discovering computational logic to exploring frontier artificial intelligence."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute top-8 bottom-8 left-6 sm:left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-primary via-accent to-secondary opacity-40 hidden sm:block" />

          {/* Timeline Milestones */}
          <div className="space-y-12 sm:space-y-16">
            {LEARNING_JOURNEY.map((milestone, index) => {
              const Icon = stepIcons[index] || Sparkles;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={milestone.step}
                  className={`relative flex flex-col sm:flex-row items-center gap-8 ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Step Milestone Content Card */}
                  <div className="w-full sm:w-[calc(50%-2rem)]">
                    <GlassCard
                      interactive
                      glow={isEven ? "cyan" : "purple"}
                      className="p-6 sm:p-7 relative overflow-hidden"
                    >
                      {/* Step Indicator Header */}
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-black font-mono bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                            {milestone.step}
                          </span>
                          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                            Phase
                          </span>
                        </div>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-cyan-300">
                          {milestone.title}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                        {milestone.subtitle}
                      </h3>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                        {milestone.description}
                      </p>

                      {/* Milestone Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.08]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>

                  {/* Center Node Circle */}
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-2xl bg-navy-900 border-2 border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.5)] shrink-0 group">
                    <Icon className="w-5 h-5 text-cyan-300 group-hover:scale-110 transition-transform" />
                  </div>

                  {/* Empty counterpart spacer for alternating desktop layout */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
