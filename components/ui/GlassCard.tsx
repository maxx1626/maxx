"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: "none" | "cyan" | "purple" | "indigo";
  interactive?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  glow = "none",
  interactive = false,
  ...props
}) => {
  const glowStyles = {
    none: "",
    cyan: "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:border-cyan-500/30",
    purple: "hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] hover:border-purple-500/30",
    indigo: "hover:shadow-[0_0_30px_rgba(79,70,229,0.2)] hover:border-indigo-500/30",
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl bg-gradient-to-b from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/[0.12] transition-all duration-300",
        interactive && "hover:-translate-y-1 hover:border-white/25 cursor-pointer",
        glowStyles[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
