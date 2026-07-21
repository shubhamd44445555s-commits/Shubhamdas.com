import { CheckCircle2, Clock3 } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { plans } from "@/data/site";
import { cn } from "@/lib/utils";

export function PricingCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {plans.map((plan) => (
        <article
          key={plan.name}
          className={cn(
            "surface group flex h-full flex-col p-6 sm:p-7",
            plan.popular
              ? "border-accent/45 bg-[linear-gradient(180deg,rgba(255,138,91,0.12),rgba(255,255,255,0.035))] shadow-glow"
              : "hover:-translate-y-1 hover:border-white/20"
          )}
        >
          {plan.popular ? (
            <span className="absolute right-5 top-5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-cyan">
              Most popular
            </span>
          ) : null}
          <div className="relative z-10">
            <h3 className="max-w-[13rem] font-display text-2xl font-black leading-tight text-white">
              {plan.name}
            </h3>
            <p className="mt-4 min-h-16 text-sm leading-7 text-slate-400">{plan.summary}</p>
          </div>

          <div className="relative z-10 mt-6 rounded-[1.25rem] border border-white/10 bg-black/25 p-4">
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-black leading-none text-white">
                {plan.price}
              </span>
              <span className="pb-1 text-sm text-slate-500">fixed start price</span>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <Clock3 size={15} className="text-cyan" aria-hidden="true" />
              Delivery target: {plan.delivery}
            </p>
          </div>

          <ul className="relative z-10 mt-6 grid gap-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-300">
                <CheckCircle2 className="mt-1 shrink-0 text-mint" size={16} aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <ButtonLink
            href={`/contact?plan=${encodeURIComponent(plan.name)}`}
            className="relative z-10 mt-auto w-full"
            showArrow={false}
            variant={plan.popular ? "primary" : "secondary"}
          >
            Request This Audit
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}



