import type { Metadata } from "next";
import { Mail, ShieldCheck } from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a UX audit or product test from Shubham Das for your AI or SaaS product.",
  alternates: {
    canonical: "/contact"
  }
};

type ContactPageProps = {
  searchParams?: Promise<{
    plan?: string;
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const plan = typeof params?.plan === "string" ? params.plan : undefined;

  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <Badge tone="blue">Request Audit</Badge>
            <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] text-white sm:text-6xl">
              Send the product context. Scope comes before payment.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Share the product link, desired audit type, key flow, and timing.
              You will receive scope, delivery date, access requirements, and
              final price before any PayPal payment is requested.
            </p>
            <div className="mt-8 grid gap-4">
              <div className="surface flex gap-3 p-5">
                <ShieldCheck className="relative z-10 mt-1 shrink-0 text-mint" size={20} aria-hidden="true" />
                <p className="relative z-10 text-sm leading-7 text-slate-300">
                  Do not submit passwords, secret keys, payment data, or sensitive
                  production-admin access through this form.
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="surface flex items-center gap-3 p-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/20 focus-ring"
              >
                <Mail className="relative z-10 text-cyan" size={20} aria-hidden="true" />
                <span className="relative z-10">{siteConfig.email}</span>
              </a>
            </div>
          </div>
          <ContactForm defaultPlan={plan} />
        </div>
      </section>
    </>
  );
}
