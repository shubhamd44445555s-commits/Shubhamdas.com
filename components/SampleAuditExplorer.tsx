"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { sampleFindings } from "@/data/site";
import { cn } from "@/lib/utils";
import type { FindingPriority } from "@/types/site";

const priorities = ["All", "High", "Medium", "Low"] as const;
const categories = ["All", ...Array.from(new Set(sampleFindings.map((finding) => finding.category)))] as const;

function toneForPriority(priority: FindingPriority) {
  if (priority === "High") return "rose";
  if (priority === "Medium") return "amber";
  return "blue";
}

export function SampleAuditExplorer() {
  const [priority, setPriority] = useState<(typeof priorities)[number]>("All");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const findings = useMemo(
    () =>
      sampleFindings.filter((finding) => {
        const matchesPriority = priority === "All" || finding.priority === priority;
        const matchesCategory = category === "All" || finding.category === category;
        return matchesPriority && matchesCategory;
      }),
    [category, priority]
  );

  return (
    <div>
      <div className="surface grid gap-5 p-4 md:grid-cols-2 md:p-5">
        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            Priority
          </p>
          <div className="flex flex-wrap gap-2">
            {priorities.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPriority(item)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-bold transition duration-300 focus-ring",
                  priority === item
                    ? "border-cyan/40 bg-cyan/15 text-white shadow-[0_0_24px_rgba(125,211,252,0.12)]"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-bold transition duration-300 focus-ring",
                  category === item
                    ? "border-accent/40 bg-accent/15 text-white shadow-[0_0_24px_rgba(255,138,91,0.12)]"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5">
        {findings.map((finding) => (
          <article key={finding.id} className="surface p-5 transition hover:-translate-y-0.5 sm:p-6">
            <div className="relative z-10 flex flex-wrap items-center gap-3">
              <Badge tone={toneForPriority(finding.priority)}>{finding.priority}</Badge>
              <span className="font-mono text-xs text-slate-500">{finding.id}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                {finding.category}
              </span>
            </div>
            <h3 className="relative z-10 mt-4 font-display text-2xl font-black leading-tight text-white">
              {finding.title}
            </h3>
            <div className="relative z-10 mt-5 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[1.25rem] border border-white/10 bg-black/25 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  Affected screen
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-200">{finding.screen}</p>
                <div className="mt-4 h-36 rounded-[1rem] border border-white/10 bg-[linear-gradient(135deg,rgba(125,211,252,0.14),rgba(255,138,91,0.08)),repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_24px)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="h-5 w-24 rounded bg-white/15" />
                  <div className="mt-5 h-8 rounded-lg border border-rose/50 bg-rose/10" />
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="h-8 rounded-lg bg-white/10" />
                    <div className="h-8 rounded-lg bg-white/10" />
                  </div>
                </div>
              </div>
              <div className="grid gap-4 text-sm leading-7 text-slate-400">
                <p>
                  <span className="font-semibold text-slate-200">Observation:</span>{" "}
                  {finding.observation}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">User impact:</span>{" "}
                  {finding.impact}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">Evidence:</span>{" "}
                  {finding.evidence}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">Recommendation:</span>{" "}
                  {finding.recommendation}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

