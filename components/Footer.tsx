"use client";

import React from "react";
import { PERSONAL_INFO, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import { ArrowUp, Terminal, Heart, Sparkles } from "lucide-react";

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-navy-950/90 backdrop-blur-xl pt-16 pb-12 overflow-hidden">
      {/* Ambient Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent text-white font-mono font-bold text-sm shadow-md">
                {PERSONAL_INFO.monogram}
              </div>
              <span className="font-bold text-lg text-white">
                {PERSONAL_INFO.name}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 font-mono">
              {PERSONAL_INFO.title}
            </p>
            <p className="text-xs text-slate-500 font-mono">
              {PERSONAL_INFO.university} • {PERSONAL_INFO.location}
            </p>
            <p className="text-xs text-slate-400 italic pt-1">
              &ldquo;{PERSONAL_INFO.brandStatement}&rdquo;
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold block">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {NAV_LINKS.slice(0, 8).map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href.replace("#", ""))}
                  className="text-left text-slate-400 hover:text-cyan-300 transition-colors py-1 focus:outline-none"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Socials & Back to Top Column */}
          <div className="md:col-span-3 space-y-4 flex flex-col items-start md:items-end">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold block">
              Social Links
            </span>
            <div className="flex flex-wrap gap-2 justify-start md:justify-end">
              {SOCIAL_LINKS.slice(0, 4).map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-300 hover:text-white hover:border-cyan-400/40 hover:bg-white/[0.08] transition-all"
                >
                  {item.platform}
                </a>
              ))}
            </div>

            <button
              onClick={handleScrollToTop}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-mono text-cyan-300 hover:bg-white/10 hover:border-cyan-400/40 transition-all shadow-md group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <p>© 2026 Mathivanan. Built with curiosity, code, and AI.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <span>SRM University Ramapuram</span>
            <span>•</span>
            <span className="text-cyan-400">1st Year AI/ML Portfolio</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
