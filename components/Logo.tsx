import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
      aria-label="Shubham Das home"
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full border border-accent/25 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),rgba(255,138,91,0.14))] shadow-[0_0_0_1px_rgba(255,138,91,0.1),0_14px_36px_rgba(255,138,91,0.17)] transition duration-500 group-hover:rotate-45 group-hover:border-cyan/40">
        <span className="absolute inset-2 rounded-full border border-accent/45" aria-hidden="true" />
        <span className="bg-accent-gradient bg-clip-text font-display text-sm font-black text-transparent">
          SD
        </span>
      </span>
      {!compact ? (
        <span className="leading-tight">
          <span className="block font-display text-sm font-bold text-white">
            Shubham Das
          </span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            UX Audit
          </span>
        </span>
      ) : null}
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-full border border-accent/25 bg-accent/10 shadow-[0_14px_36px_rgba(255,138,91,0.16)]",
        className
      )}
      aria-hidden="true"
    >
      <span className="bg-accent-gradient bg-clip-text font-display font-black text-transparent">
        SD
      </span>
    </span>
  );
}

