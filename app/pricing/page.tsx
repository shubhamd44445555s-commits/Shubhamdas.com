import type { Metadata } from "next";
import { CreditCard, FileText, Scale } from "lucide-react";

import { PricingCards } from "@/components/sections/PricingCards";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Public pricing for First Impression, UX & Product, and Launch Readiness audits.",
  alternates: {
    canonical: "/pricing"
  }
};

export default function PricingPage() {
  return (
    <>
      <section className="section-pad pt-32 sm:pt-36">
        <div className="shell max-w-5xl">
          <Badge tone="blue">Pricing</Badge>
          <h1 className="mt-5 page-heading">
            Transparent audit pricing, confirmed before work begins.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Payment is handled through PayPal after scope and delivery date are
            confirmed by email. Version one does not use automated checkout.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <PricingCards />
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell">
          <h2 className="font-display text-3xl font-black text-white sm:text-4xl">
            Comparison table
          </h2>
          <div className="mt-6 overflow-x-auto rounded-[1.35rem] border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
            <table className="premium-table">
              <thead className="bg-white/[0.055] text-slate-200">
                <tr>
                  <th className="p-4" scope="col">Plan</th>
                  <th className="p-4" scope="col">Price</th>
                  <th className="p-4" scope="col">Delivery</th>
                  <th className="p-4" scope="col">Included</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.slug} className="border-t border-white/10 transition hover:bg-white/[0.035]">
                    <th className="p-4 text-white" scope="row">
                      {service.name}
                    </th>
                    <td className="p-4 text-slate-300">{service.price}</td>
                    <td className="p-4 text-slate-300">{service.delivery}</td>
                    <td className="p-4 text-slate-300">{service.includes.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="shell grid gap-5 lg:grid-cols-3">
          {[
            {
              icon: Scale,
              title: "Custom scope",
              copy: "Need multiple user roles, a broader platform, native mobile-app testing, or a complex workflow? Request a custom scope."
            },
            {
              icon: CreditCard,
              title: "Payment note",
              copy: "Payments are handled through PayPal after the scope and delivery date are confirmed by email."
            },
            {
              icon: FileText,
              title: "Cancellation note",
              copy: "If work has not started, cancellation terms can be discussed. Once testing has started, payment covers reserved time and work completed."
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="surface p-5 hover:-translate-y-0.5">
                <Icon className="relative z-10 text-cyan" size={22} aria-hidden="true" />
                <h2 className="relative z-10 mt-4 font-display text-xl font-bold text-white">{item.title}</h2>
                <p className="relative z-10 mt-3 text-sm leading-7 text-slate-400">{item.copy}</p>
              </article>
            );
          })}
        </div>
        <div className="shell mt-10">
          <ButtonLink href="/contact?plan=Custom%20scope">Request custom scope</ButtonLink>
        </div>
      </section>
    </>
  );
}
