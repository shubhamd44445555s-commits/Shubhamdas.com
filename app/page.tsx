import type { Metadata } from "next";
import {
  ArrowUpRight,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Layers3,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Target
} from "lucide-react";

import { AuditPreview } from "@/components/sections/AuditPreview";
import { FAQ } from "@/components/sections/FAQ";
import { PricingCards } from "@/components/sections/PricingCards";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/"
  }
};

const trustBullets = [
  "Structured findings",
  "Screenshots and reproduction steps",
  "Clear priorities and recommendations"
];

const frictionPoints = [
  {
    title: "The value is not clear fast enough",
    copy: "A user can understand the category and still miss the exact reason to continue.",
    icon: Eye
  },
  {
    title: "Signup creates hesitation",
    copy: "Every unclear field, account step, or permission prompt adds friction before value.",
    icon: MousePointer2
  },
  {
    title: "Important actions are hard to discover",
    copy: "Key controls can be present in the interface but hidden in the user's mental model.",
    icon: Target
  },
  {
    title: "Small bugs quietly damage trust",
    copy: "A broken state, inconsistent label, or dead end can make the whole product feel risky.",
    icon: Bug
  }
];

const processSteps = [
  "Understand the product",
  "Test the real user journey",
  "Stress-test important interactions",
  "Document and prioritize findings",
  "Deliver the report and walkthrough"
];

export default function HomePage() {
  return (
    <>
      <section className="px-0 pb-14 pt-20 sm:pt-24 lg:pt-24">
        <div className="hero-stage mx-auto w-full max-w-[1480px] px-5 py-16 sm:px-8 lg:px-10 xl:px-14 xl:py-12">
          <div className="hero-ambient absolute left-[14%] top-[18%] h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 grid gap-11 xl:grid-cols-[minmax(0,570px)_minmax(0,1fr)] xl:items-start xl:gap-14 2xl:grid-cols-[minmax(0,610px)_minmax(0,1fr)]">
            <Reveal className="relative z-20">
              <div className="max-w-3xl lg:max-w-none">
                <Badge tone="blue">Independent product testing for AI and SaaS teams</Badge>
                <p className="mt-7 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
                  UX Audits / Product Testing / Bug Reports
                </p>
                <h1 className="hero-display mt-5 max-w-5xl font-display font-black text-white xl:max-w-[620px]">
                  Find the friction before your users do.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl xl:max-w-[520px] xl:text-lg">
                  I review AI and SaaS products from a real first-time user
                  perspective, uncovering onboarding friction, interface
                  inconsistencies, confusing flows, and functional bugs. Every
                  finding becomes a clear, prioritized report.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact">Request an Audit</ButtonLink>
                  <ButtonLink href="/sample-audit" variant="secondary">
                    View Sample Report
                  </ButtonLink>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-3 xl:grid-cols-1 xl:max-w-md">
                  {trustBullets.map((bullet) => (
                    <div key={bullet} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="text-mint" size={16} aria-hidden="true" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="relative z-10">
              <AuditPreview />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <Reveal>
              <div>
                <Badge tone="neutral">Founder friction</Badge>
                <h2 className="mt-5 max-w-xl section-heading">
                  Your product can work technically and still lose users.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-soft text-lg">
                The audit focuses on the gap between a working product and a
                product that feels clear, trustworthy, and easy to use from the
                first session.
              </p>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {frictionPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <Reveal key={point.title} delay={index * 0.05}>
                  <article className="surface group h-full p-5 hover:-translate-y-1">
                    <div className="relative z-10 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-cyan transition group-hover:border-cyan/30 group-hover:bg-cyan/10">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <h3 className="relative z-10 mt-5 font-display text-xl font-bold text-white">
                      {point.title}
                    </h3>
                    <p className="relative z-10 mt-3 text-sm leading-7 text-slate-400">{point.copy}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge tone="green">Services</Badge>
              <h2 className="mt-5 max-w-2xl section-heading">
                Choose the depth of review your product needs.
              </h2>
            </div>
            <ButtonLink href="/services" variant="secondary">
              Full service details
            </ButtonLink>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.06}>
                <article className="surface group flex h-full flex-col p-6 hover:-translate-y-1">
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-black leading-tight text-white">{service.name}</h3>
                    <span className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 font-display text-lg font-black text-white">
                      {service.price}
                    </span>
                  </div>
                  <p className="relative z-10 mt-4 text-sm leading-7 text-slate-400">{service.summary}</p>
                  <ul className="relative z-10 mt-5 grid gap-2">
                    {service.includes.slice(0, 5).map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-mint" size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/services#${service.slug}`}
                    className="relative z-10 mt-auto inline-flex pt-6 text-sm font-semibold text-cyan transition hover:text-white focus-ring"
                  >
                    See scope <ArrowUpRight className="ml-1" size={16} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div>
              <Badge tone="rose">Finding anatomy</Badge>
              <h2 className="mt-5 section-heading">
                Every issue is turned into a decision-ready note.
              </h2>
              <p className="mt-5 text-soft text-lg">
                The report is not a long opinion dump. Each finding explains what
                happened, why it matters, where it was observed, and what can be
                improved next.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="surface p-5 sm:p-6">
              <div className="relative z-10 flex flex-wrap items-center gap-3">
                <Badge tone="rose">High priority</Badge>
                <span className="font-mono text-xs text-slate-500">UX-001</span>
              </div>
              <h3 className="relative z-10 mt-5 font-display text-2xl font-black leading-tight text-white">
                Primary onboarding action is difficult to distinguish from secondary actions.
              </h3>
              <div className="relative z-10 mt-6 grid gap-4">
                {[
                  ["Impact", "New users may hesitate or abandon the setup flow."],
                  [
                    "Evidence",
                    "Tested on a 390px mobile viewport during first-time onboarding."
                  ],
                  [
                    "Recommendation",
                    "Increase hierarchy through stronger contrast, clearer labeling, and reduced competition from secondary actions."
                  ]
                ].map(([label, copy]) => (
                  <div key={label} className="rounded-[1.1rem] border border-white/10 bg-black/25 p-4">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                      {label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{copy}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="mb-10 max-w-2xl">
            <Badge tone="blue">Process</Badge>
            <h2 className="mt-5 section-heading">
              A simple workflow from product link to prioritized report.
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step} delay={index * 0.05}>
                <div className="surface group h-full p-5 hover:-translate-y-1">
                  <span className="relative z-10 font-mono text-sm text-cyan">0{index + 1}</span>
                  <h3 className="relative z-10 mt-4 font-display text-lg font-bold leading-snug text-white">{step}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal>
            <div>
              <Badge tone="amber">Demonstration audit</Badge>
              <h2 className="mt-5 section-heading">
                Explore a realistic sample report before you request one.
              </h2>
              <p className="mt-5 text-soft text-lg">
                FlowPilot is a fictional AI workflow product used to show the
                testing and reporting process. It is not presented as paid client
                work.
              </p>
              <div className="mt-7">
                <ButtonLink href="/sample-audit">Explore the Sample Audit</ButtonLink>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="surface p-5">
              {[
                ["Executive summary", "7.4 / 10 overall score"],
                ["Testing environment", "Chrome, Edge, desktop and mobile web"],
                ["Critical findings", "3 high, 7 medium, 8 low"],
                ["Recommendations", "Launch fixes, two-week improvements, refinements"]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 py-4 last:border-b-0"
                >
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className="text-right text-sm font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <div>
              <Badge tone="green">Why Shubham</Badge>
              <h2 className="mt-5 section-heading">
                Direct, manual review from the person doing the work.
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Real first-time user perspective",
              "Clear reports without unnecessary jargon",
              "Severity and business-impact prioritization",
              "Practical suggestions founders can act on",
              "Direct communication through the audit",
              "Honest scope before payment"
            ].map((item, index) => (
              <Reveal key={item} delay={index * 0.04}>
                <div className="surface flex gap-3 p-5 hover:-translate-y-0.5">
                  <ShieldCheck className="relative z-10 mt-1 shrink-0 text-mint" size={18} aria-hidden="true" />
                  <span className="relative z-10 text-sm leading-7 text-slate-300">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="mb-10 max-w-2xl">
            <Badge tone="blue">Pricing</Badge>
            <h2 className="mt-5 section-heading">
              Transparent public pricing, with scope confirmed before payment.
            </h2>
            <p className="mt-5 text-soft">
              Payments are handled manually through PayPal after scope, delivery
              date, and access requirements are confirmed by email.
            </p>
          </div>
          <PricingCards />
          <p className="mt-6 text-sm leading-7 text-slate-500">
            Complex products or broader scopes may require a custom quote. Scope
            and price are always confirmed before work begins.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="mb-10 max-w-2xl">
            <Badge tone="neutral">FAQ</Badge>
            <h2 className="mt-5 section-heading">
              Clear answers before you share product access.
            </h2>
          </div>
          <FAQ />
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-6 lg:px-8">
        <div className="shell relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[linear-gradient(135deg,rgba(125,211,252,0.14),rgba(255,138,91,0.1),rgba(255,209,102,0.08))] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.11),0_28px_90px_rgba(0,0,0,0.36)] sm:p-10 lg:p-12">
          <div className="hero-ambient absolute right-8 top-4 h-60 w-60 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <Badge tone="blue">Request an audit</Badge>
            <h2 className="mt-5 font-display text-4xl font-black leading-tight text-white sm:text-6xl">
              Your users will find the problems eventually. Find them first.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Send your product link and tell me what you want tested. You will
              receive clear scope and next steps before any payment is requested.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Request an Audit</ButtonLink>
              <ButtonLink href="mailto:contact@shubhamdas.com" variant="secondary">
                Email Shubham
              </ButtonLink>
            </div>
          </div>
          <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-3">
            {[Layers3, ClipboardCheck, Sparkles].map((Icon, index) => (
              <div
                key={index}
                className="grid h-20 place-items-center rounded-2xl border border-white/10 bg-black/20 text-cyan shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <Icon size={24} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}




