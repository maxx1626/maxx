"use client";

import React from "react";
import { PERSONAL_INFO } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { GlassCard } from "./ui/GlassCard";
import { Badge } from "./ui/Badge";
import { 
  Sparkles, 
  Brain, 
  Code2, 
  Rocket, 
  GraduationCap, 
  MapPin, 
  Cpu, 
  Compass, 
  Flame, 
  CheckCircle 
} from "lucide-react";

export const About: React.FC = () => {
  const pillars = [
    {
      icon: Brain,
      title: "AI & ML Explorer",
      desc: "Investigating how neural networks, mathematical optimization, and machine learning models solve complex computational challenges.",
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    },
    {
      icon: Code2,
      title: "Hands-on Builder",
      desc: "Transforming abstract theoretical concepts into functional code through Python scripts, CLI tools, and modern web applications.",
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
    },
    {
      icon: Flame,
      title: "Continuous Learner",
      desc: "Committing daily time to coding practice, algorithm challenges, and exploring modern tools in the evolving artificial intelligence landscape.",
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    },
    {
      icon: Compass,
      title: "Problem Solver",
      desc: "Approaching real-world problems with structured logic, computational thinking, and an eagerness to collaborate on meaningful ideas.",
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Me"
          badgeVariant="purple"
          title="A Student. A Builder."
          titleGradient="An AI Explorer."
          subtitle="A first-year engineering student on a mission to understand the foundations of computation and create intelligent tools."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Personal Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <GlassCard className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-cyan-400 text-sm font-mono font-medium">
                <Sparkles className="w-4 h-4" />
                <span>The Story & Perspective</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Learning today to build tomorrow&apos;s intelligent systems.
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Hello! I&apos;m <strong className="text-white">Mathivanan</strong>, a first-year student pursuing my <strong className="text-cyan-300">B.Tech in Artificial Intelligence & Machine Learning Engineering</strong> at <strong className="text-indigo-300">SRM University, Ramapuram, Chennai</strong>.
              </p>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                My passion began with a genuine curiosity for how computer software can learn from data, reason through complex scenarios, and automate meaningful tasks. Rather than waiting for later college years, I actively dive into hands-on programming, exploratory data analysis, and modern software development every day.
              </p>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                I believe that becoming a great engineer starts with mastering fundamental principles—discrete mathematics, data structures, algorithms, and clean software architecture. As I progress through my academic journey, I am combining rigorous theoretical coursework with practical code experiments.
              </p>

              {/* Identity Badges */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                <Badge variant="cyan">SRM University Ramapuram</Badge>
                <Badge variant="indigo">Chennai, India</Badge>
                <Badge variant="purple">1st Year Engineering</Badge>
                <Badge variant="emerald">Python & AI Explorer</Badge>
              </div>
            </GlassCard>

            {/* Quote Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/20 via-secondary/15 to-accent/20 border border-white/10 backdrop-blur-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
                <Rocket className="w-6 h-6 text-cyan-300" />
              </div>
              <div>
                <p className="text-white text-sm sm:text-base font-semibold">
                  &ldquo;{PERSONAL_INFO.brandStatement}&rdquo;
                </p>
                <span className="text-xs text-slate-400 font-mono mt-1 block">
                  — Mathivanan&apos;s Core Guiding Philosophy
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Pillar Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <GlassCard
                  key={item.title}
                  interactive
                  className="p-5 flex flex-col justify-center space-y-2 hover:border-white/20"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white">{item.title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-1">
                    {item.desc}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
