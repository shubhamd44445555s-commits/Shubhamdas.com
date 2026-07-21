import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Shubham Das, an independent UX auditor and product tester for AI and SaaS startups.",
  alternates: {
    canonical: "/about"
  }
};

const principles = [
  "Clarity before cleverness",
  "Evidence before opinion",
  "Priorities before long lists",
  "Practical improvements before vague criticism",
  "Honest scope before unrealistic promises"
];

export default function AboutPage() {
  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_0.78fr] lg:items-center">
          <div>
            <Badge tone="green">About</Badge>
            <h1 className="mt-5 page-heading">
              I help founders see product friction clearly.
            </h1>
            <div className="mt-6 grid gap-5 text-lg leading-8 text-slate-300">
              <p>
                I am Shubham Das, an independent UX auditor and product tester
                focused on AI and SaaS startups. I help founders identify
                usability problems, user friction, interface inconsistencies, and
                functional bugs through structured manual testing and actionable
                reports.
              </p>
              <p>
                I evaluate products from the perspective of a real first-time
                user because a product can be technically functional and still
                feel confusing, difficult, or untrustworthy. My work covers first
                impressions, onboarding, navigation, mobile usability, interface
                consistency, core product flows, and practical edge cases.
              </p>
              <p>
                My goal is simple: turn observations into clear priorities
                founders can act on. Every finding should explain what happened,
                why it matters, and what can be improved.
              </p>
            </div>
          </div>
          <aside className="surface p-4 sm:p-5">
            <div className="relative z-10 text-center">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[1.35rem] border border-white/15 bg-white shadow-glow">
                <Image
                  src={siteConfig.profileImage}
                  alt="Portrait of Shubham Das"
                  fill
                  className="object-cover object-[50%_12%]"
                  sizes="(min-width: 1024px) 320px, 80vw"
                  priority
                />
              </div>
              <h2 className="mt-6 font-display text-2xl font-black text-white">Shubham Das</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Independent UX auditor and product tester for AI and SaaS
                startups.
              </p>
              <div className="mt-6 rounded-[1.2rem] border border-white/10 bg-black/25 p-4 text-left">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                  Primary focus
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  First-use clarity, onboarding friction, core flows, mobile UX,
                  interface consistency, and functional bug reporting.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge tone="blue">Product quality</Badge>
            <h2 className="mt-5 section-heading">
              How I think about useful audits.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle) => (
              <div key={principle} className="surface flex gap-3 p-5 hover:-translate-y-0.5">
                <CheckCircle2 className="relative z-10 mt-1 shrink-0 text-mint" size={18} aria-hidden="true" />
                <span className="relative z-10 text-sm leading-7 text-slate-300">{principle}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="shell mt-10">
          <ButtonLink href="/contact">Request an audit</ButtonLink>
        </div>
      </section>
    </>
  );
}
