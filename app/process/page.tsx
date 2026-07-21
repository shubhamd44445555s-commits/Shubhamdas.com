import type { Metadata } from "next";
import { CreditCard, FileCheck2, KeyRound, Mail, Repeat2, SearchCheck, Send } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How a Shubham Das product audit moves from inquiry to scope, payment, testing, delivery, and retest.",
  alternates: {
    canonical: "/process"
  }
};

const steps = [
  {
    icon: Mail,
    title: "Inquiry",
    copy: "Send your name, work email, product URL, stage, desired service, key flows, deadline, and context."
  },
  {
    icon: FileCheck2,
    title: "Scope confirmation",
    copy: "You receive scope, deliverables, test environment, delivery date, price, and access requirements by email."
  },
  {
    icon: CreditCard,
    title: "Payment",
    copy: "Small audits are paid upfront through PayPal. Larger or custom scopes confirm terms before work starts."
  },
  {
    icon: KeyRound,
    title: "Secure product access",
    copy: "Use a free account, temporary test account, or scoped invitation. Do not submit sensitive credentials in the public form."
  },
  {
    icon: SearchCheck,
    title: "Testing",
    copy: "First impression, onboarding, main user journey, mobile and desktop behavior, edge cases, and validation."
  },
  {
    icon: Send,
    title: "Delivery",
    copy: "Delivery by email using a private shared folder: PDF report, screenshots, bug videos when needed, and walkthrough for the top plan."
  },
  {
    icon: Repeat2,
    title: "Follow-up and retest",
    copy: "Implementation questions and retesting are handled according to the selected plan or confirmed custom scope."
  }
];

export default function ProcessPage() {
  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell max-w-5xl">
          <Badge tone="blue">Process</Badge>
          <h1 className="mt-5 page-heading">
            A clear audit workflow before any payment is requested.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            The process is designed to keep scope, access, delivery, and payment
            expectations explicit from the start.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <div className="relative grid gap-5 lg:grid-cols-2">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="surface p-5 sm:p-6 hover:-translate-y-0.5">
                  <div className="relative z-10 flex items-start gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-cyan">
                      <Icon size={21} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                        Step {index + 1}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold text-white">
                        {step.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{step.copy}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-[1.35rem] border border-mint/25 bg-[linear-gradient(135deg,rgba(94,234,212,0.12),rgba(125,211,252,0.05))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <h2 className="font-display text-xl font-bold text-white">
              Access and credentials rule
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-50">
              Use a temporary test account or invitation wherever possible. Never
              request a founder&apos;s personal password or unnecessary production-admin
              access.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="/contact">Start with an inquiry</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

