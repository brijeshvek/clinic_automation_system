"use client";

import { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
}

export function GradientText({ children, className = "" }: GradientTextProps) {
  return (
    <span
      className={`animate-gradient-text bg-gradient-to-r from-[#1A6BFF] via-[#0EA5E9] to-[#0D9488] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}
