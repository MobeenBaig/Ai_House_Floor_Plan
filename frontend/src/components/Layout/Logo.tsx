"use client";

import * as React from "react";
import { Home } from "lucide-react";

type LogoProps = {
  size?: "small" | "default" | "large";
  className?: string;
  text?: string;
};

export function Logo ({ size = "default", className = "", text = "text-lg" }: LogoProps) {
  const sizeClasses: Record<string, string> = {
    small: "h-5",
    default: "h-8",
    large: "h-11",
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg blur-sm"></div>
        <div className="relative bg-background rounded-lg p-2">
          <Home className={`${sizeClasses[size]} w-auto text-transparent`} style={{ stroke: "url(#logo-gradient)" }} />
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <span className={`${text} font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent whitespace-nowrap pr-0.5`}>FloorPlanAI</span>
    </div>
  );
}
