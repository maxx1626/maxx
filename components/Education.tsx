"use client";

import React from "react";
import { EDUCATION_INFO } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { GlassCard } from "./ui/GlassCard";
import { Badge } from "./ui/Badge";
import { 
  GraduationCap, 
  MapPin, 
  Calendar, 
  BookOpen, 
  CheckCircle2, 
  Sparkles, 
  Award,
  Layers
} from "lucide-react";

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Academic Background"
          badgeVariant="indigo"
          title="Education &"
          titleGradient="Foundation"
          subtitle="Formal academic training in Artificial Intelligence & Machine Learning at SRM University, Ramapuram."
        />

        <div className="max-w-4xl mx-auto">
          {/* Main Education Glass Card */}
          <GlassCard glow="indigo" className="p-6 sm:p-10 relative overflow-hidden">
            {/* Ambient corner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0 shadow-lg shadow-indigo-500/10">
                  <GraduationCap className="w-8 h-8 text-cyan-300" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Badge variant="cyan" dot>
                      Currently Enrolled
                    </Badge>
                    <Badge variant="indigo">{EDUCATION_INFO.year}</Badge>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {EDUCATION_INFO.degree}
                  </h3>
                  <p className="text-lg text-indigo-300 font-medium mt-1">
                    {EDUCATION_INFO.institution}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {EDUCATION_INFO.campus}, {EDUCATION_INFO.city}, {EDUCATION_INFO.state}, {EDUCATION_INFO.country}
                  </p>
                </div>
              </div>

              <div className="flex md:flex-col items-end justify-between md:justify-start gap-2 shrink-0">
                <div className="text-right">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Duration</span>
                  <span className="text-sm font-semibold text-white font-mono">2025 – 2029</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Current Status</span>
                  <span className="text-xs font-semibold text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                    1st Year Student
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Focus & Coursework */}
            <div className="pt-8 space-y-6">
              <div>
                <h4 className="text-sm font-mono text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Core Academic Focus & Coursework
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {EDUCATION_INFO.academicFocus}
                </p>
              </div>

              {/* Coursework Highlight Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDUCATION_INFO.curriculumHighlights.map((course, idx) => (
                  <div
                    key={course}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-white/15 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-slate-200">
                      {course}
                    </span>
                  </div>
                ))}
              </div>

              {/* Academic Timeline Progress Meter */}
              <div className="p-4 rounded-xl bg-navy-950/60 border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> 4-Year Engineering Journey Progress
                  </span>
                  <span className="text-cyan-300">Year 1 of 4 (Foundation Phase)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary via-accent to-aiglow w-[25%] rounded-full shadow-[0_0_10px_#22D3EE]" />
                </div>
                <div className="grid grid-cols-4 text-[10px] sm:text-xs font-mono text-center pt-1 text-slate-400">
                  <span className="text-cyan-300 font-semibold">Yr 1: Foundations</span>
                  <span>Yr 2: Core ML</span>
                  <span>Yr 3: Advanced AI</span>
                  <span>Yr 4: Capstone</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
