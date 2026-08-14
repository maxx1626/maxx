"use client";

import React, { useState } from "react";
import { SKILLS_DATA, SKILL_STATUS_CONFIG, SkillItem } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";
import { Badge } from "./ui/Badge";
import { 
  Terminal, 
  Cpu, 
  Code2, 
  Coffee, 
  FileCode, 
  Layers, 
  BrainCircuit, 
  Activity, 
  Network, 
  Workflow, 
  BarChart3, 
  Sparkles, 
  Layout, 
  Palette, 
  Atom, 
  Globe, 
  Wind, 
  GitBranch, 
  Github, 
  AppWindow, 
  BookOpen, 
  Cloud, 
  Send, 
  Bot, 
  MessageSquareCode, 
  Sparkle, 
  TerminalSquare, 
  CheckCircle2, 
  Lightbulb, 
  Compass, 
  Flame, 
  Users, 
  Search,
  Filter
} from "lucide-react";

// Icon mapping registry
const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Terminal,
  Cpu,
  Code2,
  Coffee,
  FileCode,
  Layers,
  BrainCircuit,
  Activity,
  Network,
  Workflow,
  BarChart3,
  Sparkles,
  Layout,
  Palette,
  Atom,
  Globe,
  Wind,
  GitBranch,
  Github,
  AppWindow,
  BookOpen,
  Cloud,
  Send,
  Bot,
  MessageSquareCode,
  Sparkle,
  TerminalSquare,
  CheckCircle2,
  Lightbulb,
  Compass,
  Flame,
  Users,
  Search,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const categories = [
    "All",
    "Programming",
    "AI & ML",
    "Web Development",
    "Tools",
    "AI Tools",
    "Core Skills",
  ];

  const statuses = [
    "All",
    "Exploring",
    "Beginner",
    "Learning",
    "Comfortable",
    "Project Experience",
  ];

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const categoryMatch = selectedCategory === "All" || skill.category === selectedCategory;
    const statusMatch = selectedStatus === "All" || skill.status === selectedStatus;
    return categoryMatch && statusMatch;
  });

  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Matrix"
          badgeVariant="cyan"
          title="Skills & Learning"
          titleGradient="Proficiency"
          subtitle="An honest, growth-focused breakdown of technologies I actively code in, experiment with, and study daily."
        />

        {/* Skill Philosophy Banner */}
        <div className="max-w-4xl mx-auto mb-10 p-4 sm:p-5 rounded-2xl bg-navy-950/80 border border-white/10 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span>
              <strong className="text-white">Authentic Growth Metric:</strong> No fabricated 99% bars. Categorized by actual project & learning depth.
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(SKILL_STATUS_CONFIG).map((statusKey) => {
              const cfg = SKILL_STATUS_CONFIG[statusKey as keyof typeof SKILL_STATUS_CONFIG];
              return (
                <span
                  key={statusKey}
                  className={`px-2 py-0.5 rounded-md border text-[10px] ${cfg.bg} ${cfg.border} ${cfg.text}`}
                >
                  {cfg.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30 border border-cyan-400/40"
                  : "bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredSkills.map((skill) => {
            const IconComponent = iconMap[skill.iconName] || Terminal;
            const statusConfig = SKILL_STATUS_CONFIG[skill.status];

            return (
              <TiltCard
                key={skill.name}
                maxAngle={10}
                glowColor={skill.highlight ? "cyan" : "indigo"}
                className="p-5 flex flex-col justify-between h-full hover:border-white/30"
              >
                <div>
                  {/* Top Header with Icon & Category */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:text-white transition-all shadow-inner">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <span
                      className={`text-[10px] font-mono font-medium px-2.5 py-1 rounded-full border ${statusConfig.bg} ${statusConfig.border} ${statusConfig.text}`}
                    >
                      {skill.status}
                    </span>
                  </div>

                  {/* Skill Title & Category */}
                  <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                    {skill.name}
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    )}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400 block mb-2">
                    {skill.category}
                  </span>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Bottom Border Accent Line */}
                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Status:</span>
                  <span className={`font-semibold ${statusConfig.text}`}>
                    {statusConfig.label}
                  </span>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
