"use client";

import React from "react";
import { useTilt } from "@/hooks/useTilt";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxAngle?: number;
  glowColor?: "cyan" | "purple" | "indigo";
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className,
  maxAngle = 8,
  glowColor = "indigo",
  ...props
}) => {
  const { ref, tilt, handleMouseMove, handleMouseLeave, style } = useTilt(maxAngle);

  const glowGradients = {
    cyan: "radial-gradient(circle at var(--shine-x) var(--shine-y), rgba(6, 182, 212, 0.15), transparent 70%)",
    purple: "radial-gradient(circle at var(--shine-x) var(--shine-y), rgba(124, 58, 237, 0.15), transparent 70%)",
    indigo: "radial-gradient(circle at var(--shine-x) var(--shine-y), rgba(79, 70, 229, 0.15), transparent 70%)",
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        ["--shine-x" as string]: `${tilt.shineX}%`,
        ["--shine-y" as string]: `${tilt.shineY}%`,
      }}
      className={cn(
        "relative rounded-2xl bg-navy-900/60 backdrop-blur-xl border border-white/[0.1] transition-all duration-200 overflow-hidden group",
        className
      )}
      {...props}
    >
      {/* Dynamic light reflection following cursor */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: glowGradients[glowColor],
        }}
      />
      {children}
    </div>
  );
};
