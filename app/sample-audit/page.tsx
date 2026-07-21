import type { Metadata } from "next";
import { Download, ListChecks, MonitorSmartphone, ShieldCheck } from "lucide-react";

import { SampleAuditExplorer } from "@/components/SampleAuditExplorer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Sample Audit",
  description:
    "A fictional FlowPilot sample audit showing Shubham Das's reporting structure, findings, bug report format, and recommendations.",
  alternates: {
    canonical: "/sample-audit"
  }
};

const scoreBreakdown = [
  ["First impression", "8.1"],
  ["Navigation", "7.6"],
  ["Onboarding", "6.5"],
  ["Core flow", "7.3"],
  ["Mobile usability", "6.9"],
  ["Interface consistency", "7.8"],
  ["Accessibility", "6.7"]
];

const strengths = [
  "Clear core value proposition",
  "Fast perceived performance",
  "Good visual consistency",
  "Helpful empty-state examples"
];

const actionPlan = [
  {
    title: "Fix before launch",
    items: [
      "Clarify onboarding progress",
      "Make the primary workflow action visually dominant",
      "Add retry and recovery for failed generation"
    ]
  },
  {
    title: "Improve within two weeks",
    items: [
      "Expose workflow library on mobile",
      "Rewrite empty-state copy around the next best action",
      "Review mobile spacing around dense controls"
    ]
  },
  {
    title: "Longer-term refinement",
    items: [
      "Create a consistent action-label system",
      "Add stronger accessibility checks to release QA",
      "Review export/share behavior after users create three or more workflows"
    ]
  }
];

export default function SampleAuditPage() {
  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell max-w-5xl">
          <Badge tone="amber">Demonstration Audit</Badge>
          <h1 className="mt-5 page-heading">
            FlowPilot UX & Product Audit.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Created to show the structure and quality of the deliverable. It is
            not presented as paid client work.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/api/sample-audit-pdf"
              className="group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full border border-accent/70 bg-[linear-gradient(135deg,#7DD3FC_0%,#FF8A5B_52%,#FFD166_100%)] px-5 py-3 text-sm font-bold text-[#170B08] shadow-[0_18px_48px_rgba(255,138,91,0.24)] transition hover:-translate-y-0.5 focus-ring"
            >
              <span className="absolute inset-y-0 -left-12 w-10 rotate-12 bg-white/40 blur-md transition duration-700 group-hover:left-[120%]" aria-hidden="true" />
              <Download className="relative z-10" size={16} aria-hidden="true" />
              <span className="relative z-10">Download PDF sample</span>
            </a>
            <ButtonLink href="/contact?plan=UX%20%26%20Product%20Audit" variant="secondary">
              Request this audit
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="surface p-5 sm:p-6">
            <div className="relative z-10 flex items-center gap-3">
              <MonitorSmartphone className="text-cyan" size={22} aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">Executive summary</h2>
            </div>
            <dl className="relative z-10 mt-6 grid gap-4 text-sm">
              {[
                ["Product", "FlowPilot"],
                ["Audit type", "UX & Product Audit"],
                ["Platforms", "Desktop web and mobile web"],
                ["Browsers", "Chrome and Edge"],
                ["Primary flow", "Signup -> onboarding -> create first workflow -> export/share"],
                ["Overall score", "7.4 / 10"],
                ["Findings", "3 high, 7 medium, 8 low"]
              ].map(([term, value]) => (
                <div key={term} className="grid gap-1 border-b border-white/10 pb-3 last:border-b-0">
                  <dt className="text-slate-500">{term}</dt>
                  <dd className="font-medium text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
          <article className="surface p-5 sm:p-6">
            <div className="relative z-10 flex items-center gap-3">
              <ListChecks className="text-mint" size={22} aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">Score breakdown</h2>
            </div>
            <div className="relative z-10 mt-6 grid gap-3">
              {scoreBreakdown.map(([label, score]) => (
                <div key={label} className="grid grid-cols-[1fr_auto] items-center gap-4">
                  <div>
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-slate-300">{label}</span>
                      <span className="font-mono text-cyan">{score}</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-accent-gradient"
                        style={{ width: `${Number(score) * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Badge tone="green">Strengths</Badge>
            <h2 className="mt-5 font-display text-3xl font-black text-white sm:text-4xl">
              What already works.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {strengths.map((strength) => (
              <div key={strength} className="surface flex gap-3 p-5 hover:-translate-y-0.5">
                <ShieldCheck className="relative z-10 mt-1 shrink-0 text-mint" size={18} aria-hidden="true" />
                <span className="relative z-10 text-sm leading-7 text-slate-300">{strength}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <div className="mb-8 max-w-3xl">
            <Badge tone="rose">Findings</Badge>
            <h2 className="mt-5 section-heading">
              Filter findings by priority and category.
            </h2>
          </div>
          <SampleAuditExplorer />
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="surface p-5 sm:p-6">
            <div className="relative z-10">
              <Badge tone="rose">Bug report example</Badge>
              <h2 className="mt-5 font-display text-3xl font-black leading-tight text-white">
                Duplicate projects can be created during processing.
              </h2>
              <dl className="mt-6 grid gap-4 text-sm">
                {[
                  ["Bug ID", "BUG-014"],
                  ["Severity", "Medium"],
                  ["Environment", "Chrome desktop, stable network"],
                  ["Preconditions", "User is logged in and has completed onboarding"],
                  [
                    "Steps",
                    "Open Create Workflow, enter valid prompt, click Create Workflow repeatedly while loading"
                  ],
                  ["Expected behavior", "Only one project is created and the button is disabled while processing"],
                  ["Actual behavior", "Two or more duplicate workflow projects can appear"],
                  ["Reproduction rate", "3 / 5 attempts"],
                  ["Suggested fix direction", "Disable the action during request processing and enforce idempotency server-side"]
                ].map(([term, value]) => (
                  <div key={term} className="border-b border-white/10 pb-3 last:border-b-0">
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500">
                      {term}
                    </dt>
                    <dd className="mt-2 leading-7 text-slate-300">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
          <article className="surface p-5 sm:p-6">
            <div className="relative z-10">
              <Badge tone="blue">Action plan</Badge>
              <h2 className="mt-5 font-display text-3xl font-black leading-tight text-white">
                Recommendations grouped by urgency.
              </h2>
              <div className="mt-6 grid gap-4">
                {actionPlan.map((group) => (
                  <div key={group.title} className="rounded-[1.25rem] border border-white/10 bg-black/25 p-4">
                    <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
                    <ul className="mt-3 grid gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="text-sm leading-7 text-slate-400">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

