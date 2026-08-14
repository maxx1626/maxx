"use client";

import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { Modal } from "./ui/Modal";
import { HeroVisual } from "./HeroVisual";
import { 
  ArrowRight, 
  FileDown, 
  Sparkles, 
  Mail, 
  GraduationCap, 
  MapPin, 
  CheckCircle2, 
  ExternalLink,
  Code,
  Brain
} from "lucide-react";

export const Hero: React.FC = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const titles = PERSONAL_INFO.heroTypingTitles;

  // Typing effect loop
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText === currentTitle) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex, titles]);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Status Pill */}
            <div className="mb-4">
              <Badge variant="cyan" dot>
                {PERSONAL_INFO.statusTag}
              </Badge>
            </div>

            {/* Introduction Label */}
            <p className="text-xs sm:text-sm font-mono tracking-widest text-cyan-400 uppercase font-semibold mb-2">
              HELLO, I&apos;M
            </p>

            {/* Main Name Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
              {PERSONAL_INFO.name}
            </h1>

            {/* Subheading & Dynamic Typing Effect */}
            <div className="mt-2 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 flex flex-wrap items-center gap-2 min-h-[44px]">
              <span>Exploring as a</span>
              <span className="font-mono text-cyan-300 border-b-2 border-cyan-400 pb-0.5 inline-block">
                {displayText}
                <span className="animate-pulse text-cyan-400 font-normal">|</span>
              </span>
            </div>

            {/* Official Academic Bio */}
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl bg-white/[0.02] p-4 rounded-xl border border-white/[0.06] backdrop-blur-sm shadow-sm">
              &ldquo;{PERSONAL_INFO.bio}&rdquo;
            </p>

            {/* Quick Context Highlights */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                <span>SRM University Ramapuram (1st Year)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Chennai, India</span>
              </div>
            </div>

            {/* Hero Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                glow
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => scrollToSection("projects")}
              >
                Explore My Projects
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={<FileDown className="w-4 h-4" />}
                onClick={() => setIsResumeModalOpen(true)}
              >
                Download Resume
              </Button>

              <Button
                variant="ghost"
                size="lg"
                icon={<Mail className="w-4 h-4" />}
                onClick={() => scrollToSection("contact")}
              >
                Let&apos;s Connect
              </Button>
            </div>
          </div>

          {/* Right Column: Interactive AI Workspace Visual */}
          <div className="lg:col-span-5 w-full flex justify-center z-10 mt-6 lg:mt-0">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Resume Viewer / Profile Modal */}
      <Modal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        title="Mathivanan — Academic & Tech Profile"
        subtitle="1st Year B.Tech AI & ML Engineering Student • SRM University Ramapuram"
        maxWidth="lg"
      >
        <div className="space-y-4 text-sm text-slate-300">
          <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <h4 className="text-white font-semibold flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Personal Positioning
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              First-year engineering student dedicated to building strong mathematical, algorithmic, and software fundamentals while actively experimenting with Artificial Intelligence and Machine Learning systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <span className="text-slate-400 block mb-1">Degree & Major</span>
              <span className="text-white font-medium">B.Tech Artificial Intelligence & Machine Learning</span>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <span className="text-slate-400 block mb-1">University</span>
              <span className="text-white font-medium">SRM University, Ramapuram (Chennai)</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-navy-950/60 border border-white/10 space-y-2">
            <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Current Foundation Focus</h5>
            <ul className="text-xs space-y-1.5 text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Programming in Python, C, C++ & Data Structures
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Mathematics for AI (Linear Algebra, Calculus & Discrete Math)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Hands-on ML Prototyping with Pandas, NumPy & Scikit-Learn
              </li>
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              icon={<FileDown className="w-4 h-4" />}
              onClick={() => {
                alert("Resume document downloaded. Contact Mathivanan directly for updated academic transcripts.");
                setIsResumeModalOpen(false);
              }}
            >
              Save PDF Summary
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="w-full"
              icon={<ExternalLink className="w-4 h-4" />}
              onClick={() => {
                setIsResumeModalOpen(false);
                scrollToSection("contact");
              }}
            >
              Reach Out Directly
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
};
