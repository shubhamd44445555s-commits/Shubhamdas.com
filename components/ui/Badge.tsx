import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  tone?: "blue" | "green" | "amber" | "rose" | "neutral";
  className?: string;
};

const tones = {
  blue: "border-cyan/30 bg-cyan/10 text-cyan",
  green: "border-mint/30 bg-mint/10 text-mint",
  amber: "border-amber/30 bg-amber/10 text-amber-50",
  rose: "border-rose/30 bg-rose/10 text-rose-50",
  neutral: "border-white/10 bg-white/[0.05] text-slate-200"
};

const dots = {
  blue: "bg-cyan",
  green: "bg-mint",
  amber: "bg-amber",
  rose: "bg-rose",
  neutral: "bg-white/60"
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl",
        tones[tone],
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full shadow-[0_0_12px_currentColor]", dots[tone])} />
      {children}
    </span>
  );
}
