import { Plus } from "lucide-react";

import { faqs } from "@/data/site";

export function FAQ() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {faqs.map((faq) => (
        <details key={faq.question} className="group surface p-5 transition hover:-translate-y-0.5">
          <summary className="cursor-pointer list-none font-display text-base font-bold text-white focus-ring">
            <span className="flex w-full items-start justify-between gap-4">
              <span className="leading-6">{faq.question}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-cyan transition duration-300 group-open:rotate-45 group-hover:border-cyan/30">
                <Plus size={16} aria-hidden="true" />
              </span>
            </span>
          </summary>
          <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-slate-400">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
