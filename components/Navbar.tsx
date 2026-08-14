"use client";

import React, { useState } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { PERSONAL_INFO, NAV_LINKS } from "@/lib/constants";
import { scrollToSection, cn } from "@/lib/utils";
import { Button } from "./ui/Button";
import { Menu, X, Terminal, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const { scrollProgress, activeSection, isScrolled } = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/[0.05] z-50">
        <div
          className="h-full bg-gradient-to-r from-primary via-accent to-aiglow transition-all duration-150 ease-out shadow-[0_0_10px_#22D3EE]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          isScrolled
            ? "py-3 bg-navy-900/80 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/20"
            : "py-5 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <button
            onClick={() => handleNavClick("#hero")}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-xl p-1"
            aria-label="Mathivanan Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 border border-white/20 backdrop-blur-md group-hover:border-cyan-400/60 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300">
              <span className="font-bold text-sm tracking-wider bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                {PERSONAL_INFO.monogram}
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-75" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400" />
            </div>

            <div className="flex flex-col text-left">
              <span className="font-bold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 -mt-1 font-mono flex items-center gap-1">
                <Terminal className="w-2.5 h-2.5 text-cyan-400" /> AI & ML Student
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] rounded-full px-3 py-1.5 backdrop-blur-lg shadow-inner">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;

              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-accent/50",
                    isActive
                      ? "text-white font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                  )}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/40 to-secondary/40 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.3)] -z-10 animate-fadeIn" />
                  )}
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="neon"
              size="sm"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              onClick={() => handleNavClick("#contact")}
            >
              Let&apos;s Connect
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-xl bg-white/[0.06] border border-white/15 text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden pt-20 pb-6 px-4 bg-navy-950/95 backdrop-blur-2xl border-b border-white/10 flex flex-col justify-between animate-fadeIn">
          <div className="flex flex-col gap-2 mt-4 overflow-y-auto">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;

              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "flex items-center justify-between p-3.5 text-left rounded-xl transition-all font-medium text-sm border",
                    isActive
                      ? "bg-primary/20 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                      : "bg-white/[0.02] border-white/[0.06] text-slate-300 hover:bg-white/[0.08] hover:text-white"
                  )}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />}
                </button>
              );
            })}
          </div>

          <div className="pt-6 border-t border-white/10">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              icon={<ArrowUpRight className="w-4 h-4" />}
              onClick={() => handleNavClick("#contact")}
            >
              Have an Idea? Let&apos;s Connect
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
