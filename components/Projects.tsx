"use client";

import React, { useState } from "react";
import { PROJECTS_DATA, ProjectItem } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { 
  Github, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  Terminal, 
  ArrowUpRight, 
  CheckCircle2, 
  Code 
} from "lucide-react";
import { scrollToSection } from "@/lib/utils";

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filters = ["All", "AI & Machine Learning", "Software & Tools", "Experiments"];

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "AI & Machine Learning") {
      return proj.category.includes("AI") || proj.category.includes("Machine Learning");
    }
    if (activeFilter === "Software & Tools") {
      return proj.category.includes("Software") || proj.category.includes("Web");
    }
    if (activeFilter === "Experiments") {
      return proj.type === "experiment" || proj.type === "exploration";
    }
    return true;
  });

  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Portfolio Work"
          badgeVariant="indigo"
          title="Things I'm"
          titleGradient="Building"
          subtitle="&ldquo;Small experiments today can become meaningful solutions tomorrow.&rdquo; Authentic student projects and exploratory code."
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30 border border-cyan-400/40"
                  : "bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08] border border-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filteredProjects.map((project) => (
            <TiltCard
              key={project.id}
              maxAngle={6}
              glowColor="indigo"
              className="p-6 sm:p-8 flex flex-col justify-between h-full hover:border-cyan-500/40 transition-all"
            >
              <div>
                {/* Project Header */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl sm:text-3xl font-black font-mono bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                      {project.number}
                    </span>
                    <Badge variant="cyan">{project.category}</Badge>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {project.statusBadge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Feature Bullet Points */}
                <div className="mb-6 space-y-2 p-4 rounded-xl bg-navy-950/60 border border-white/[0.07]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 block mb-1">
                    Key Highlights
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Badges & Action Buttons */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.05] text-slate-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      icon={<Github className="w-3.5 h-3.5" />}
                      iconPosition="left"
                    >
                      GitHub Repo
                    </Button>
                  </a>

                  {project.liveUrl?.startsWith("#") ? (
                    <Button
                      variant="neon"
                      size="sm"
                      className="flex-1"
                      icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                      onClick={() => scrollToSection(project.liveUrl!.replace("#", ""))}
                    >
                      Interactive Demo
                    </Button>
                  ) : (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button
                        variant="neon"
                        size="sm"
                        className="w-full"
                        icon={<ExternalLink className="w-3.5 h-3.5" />}
                      >
                        Project Details
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
