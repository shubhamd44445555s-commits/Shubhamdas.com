import type { Metadata } from "next";
import { ArrowUpRight, FlaskConical } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { caseStudies } from "@/data/site";
import { slugify } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Independent audit demonstrations that show Shubham Das's method without inventing paid client work.",
  alternates: {
    canonical: "/case-studies"
  }
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell max-w-5xl">
          <Badge tone="amber">Independent Audit Demonstrations</Badge>
          <h1 className="mt-5 page-heading">
            Demonstrations of the audit method, without fake client claims.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            There is no existing paid portfolio presented here. These examples are
            clearly labeled demonstrations created to show how findings and
            recommendations are structured.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article key={study.title} id={slugify(study.title)} className="surface flex h-full flex-col p-6 hover:-translate-y-1">
              <div className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-cyan">
                <FlaskConical size={20} aria-hidden="true" />
              </div>
              <p className="relative z-10 mt-5 font-mono text-xs uppercase tracking-[0.16em] text-slate-500">
                {study.subtitle}
              </p>
              <h2 className="relative z-10 mt-2 font-display text-2xl font-black leading-tight text-white">{study.title}</h2>
              <p className="relative z-10 mt-4 text-sm leading-7 text-slate-400">
                Independent demonstration created to show the audit method. Not
                presented as paid client work.
              </p>
              <div className="relative z-10 mt-5 grid gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">Context</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{study.context}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">
                    Main friction discovered
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{study.friction}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">
                    Example recommendation
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{study.recommendation}</p>
                </div>
              </div>
              <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                {study.categories.map((category) => (
                  <span key={category} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
                    {category}
                  </span>
                ))}
              </div>
              <a href="/sample-audit" className="relative z-10 mt-auto inline-flex pt-6 text-sm font-semibold text-cyan transition hover:text-white focus-ring">
                View sample findings <ArrowUpRight className="ml-1" size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <ButtonLink href="/contact">Request a scoped audit</ButtonLink>
        </div>
      </section>
    </>
  );
}
