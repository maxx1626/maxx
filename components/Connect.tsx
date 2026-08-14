"use client";

import React from "react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";
import { Badge } from "./ui/Badge";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  ArrowUpRight 
} from "lucide-react";

export const Connect: React.FC = () => {
  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    Github,
    Linkedin,
    Twitter,
    Instagram,
    Youtube,
    Mail,
  };

  return (
    <section id="connect" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Social Channels"
          badgeVariant="purple"
          title="Let's"
          titleGradient="Connect"
          subtitle="Follow my journey, discuss AI concepts, explore open-source repositories, or collaborate on hackathon projects."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_LINKS.map((link) => {
            const Icon = iconMap[link.icon] || Mail;

            return (
              <a
                key={link.platform}
                href={link.url}
                target={link.platform === "Email" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="group block focus:outline-none focus:ring-2 focus:ring-accent rounded-2xl"
              >
                <TiltCard
                  maxAngle={8}
                  glowColor="cyan"
                  className={`p-6 flex flex-col justify-between h-full transition-all duration-300 ${link.color}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 transition-all">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 group-hover:bg-white/10 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {link.platform}
                    </h3>
                    <span className="text-xs font-mono text-cyan-400 block mb-2">
                      {link.username}
                    </span>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {link.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center gap-1 text-[11px] font-mono text-slate-400 group-hover:text-slate-200">
                    <span>Visit profile</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                  </div>
                </TiltCard>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
