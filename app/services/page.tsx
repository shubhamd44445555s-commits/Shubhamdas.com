import type { Metadata } from "next";
import { CheckCircle2, CircleSlash2, Info, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Manual UX audits, product testing, and launch-readiness reviews for AI and SaaS startups.",
  alternates: {
    canonical: "/services"
  }
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell max-w-5xl">
          <Badge tone="green">Services</Badge>
          <h1 className="mt-5 page-heading">
            Manual product reviews with clear scope and practical deliverables.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            A bug breaks expected behavior. A UI issue creates visual or
            interaction inconsistency. A UX issue makes the product harder to
            understand or complete. A product-friction issue slows trust,
            activation, or momentum even when the software technically works.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-6">
          {services.map((service) => (
            <article key={service.slug} id={service.slug} className="surface scroll-mt-28 p-5 sm:p-7 lg:p-8">
              <div className="relative z-10 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone={service.slug === "ux-product-audit" ? "blue" : "neutral"}>
                      {service.price}
                    </Badge>
                    <span className="text-sm text-slate-500">{service.delivery}</span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-black leading-tight text-white sm:text-4xl">
                    {service.name}
                  </h2>
                  <p className="mt-4 text-soft">{service.summary}</p>
                  <div className="mt-6 rounded-[1.25rem] border border-white/10 bg-black/25 p-4">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                      Best for
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{service.bestFor}</p>
                  </div>
                  <ButtonLink href={`/contact?plan=${encodeURIComponent(service.name)}`} className="mt-6">
                    Request this audit
                  </ButtonLink>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[1.25rem] border border-white/10 bg-black/25 p-5">
                    <h3 className="font-display text-lg font-bold text-white">What is tested</h3>
                    <ul className="mt-4 grid gap-3">
                      {service.includes.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                          <CheckCircle2 className="mt-1 shrink-0 text-mint" size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[1.25rem] border border-white/10 bg-black/25 p-5">
                    <h3 className="font-display text-lg font-bold text-white">Not included</h3>
                    <ul className="mt-4 grid gap-3">
                      {service.notIncluded.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                          <CircleSlash2 className="mt-1 shrink-0 text-amber" size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                icon: Info,
                title: "Manual exploratory testing",
                copy: "This is a hands-on product review by a person, not a fully automated QA suite."
              },
              {
                icon: ShieldAlert,
                title: "Not a security audit",
                copy: "The work can flag obvious trust and access concerns, but it is not penetration testing."
              },
              {
                icon: CheckCircle2,
                title: "Prioritized delivery",
                copy: "The goal is to help founders decide what to fix first, not to create noise."
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="surface p-5 hover:-translate-y-0.5">
                  <Icon className="relative z-10 text-cyan" size={22} aria-hidden="true" />
                  <h2 className="relative z-10 mt-4 font-display text-xl font-bold text-white">{item.title}</h2>
                  <p className="relative z-10 mt-3 text-sm leading-7 text-slate-400">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <h2 className="font-display text-3xl font-black text-white sm:text-4xl">
            Plan comparison
          </h2>
          <div className="mt-6 overflow-x-auto rounded-[1.35rem] border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
            <table className="premium-table">
              <thead className="bg-white/[0.055] text-slate-200">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Plan</th>
                  <th scope="col" className="p-4 font-semibold">Price</th>
                  <th scope="col" className="p-4 font-semibold">Delivery</th>
                  <th scope="col" className="p-4 font-semibold">Best use</th>
                  <th scope="col" className="p-4 font-semibold">Output</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.slug} className="border-t border-white/10 transition hover:bg-white/[0.035]">
                    <th scope="row" className="p-4 font-semibold text-white">
                      {service.name}
                    </th>
                    <td className="p-4 text-slate-300">{service.price}</td>
                    <td className="p-4 text-slate-300">{service.delivery}</td>
                    <td className="p-4 text-slate-300">{service.bestFor}</td>
                    <td className="p-4 text-slate-300">{service.includes.slice(-2).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
