"use client";

import type { ReactNode } from "react";

interface TerminalWindowProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export default function TerminalWindow({ children, title = "bash — 80x24", className = "" }: TerminalWindowProps) {
  return (
    <div className={`bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden shadow-2xl ${className}`}>
      <div className="bg-surface-container-highest px-md py-sm flex items-center justify-between border-b border-outline-variant">
        <div className="flex gap-xs">
          <div className="w-3 h-3 rounded-full bg-error/60" />
          <div className="w-3 h-3 rounded-full bg-secondary/60" />
          <div className="w-3 h-3 rounded-full bg-primary/60" />
        </div>
        <div className="font-code-sm text-code-sm text-on-surface-variant opacity-60">{title}</div>
        <div className="w-12" />
      </div>
      <div className="p-lg font-code-sm text-code-sm">
        {children}
      </div>
    </div>
  );
}
